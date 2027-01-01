#!/usr/bin/env python3
"""Incremental deploy script from dist/ to Plesk via FTPS/FTP (or rsync over SSH)."""

from __future__ import annotations

import argparse
import ftplib
import hashlib
import json
import os
import posixpath
import shutil
import ssl
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT_DIR / "dist"
ENV_FILE = ROOT_DIR / ".env"
MANIFEST_FILE = ROOT_DIR / ".deploy-manifest.json"

# Files that should never be uploaded or deleted on the server.
PROTECTED_PATHS = {
    "api/config.php",
    ".well-known",
    "cgi-bin",
    "plesk-stat",
    "error_docs",
}

# Small critical files always uploaded when no manifest entry confirms parity.
ALWAYS_UPLOAD_WITHOUT_MANIFEST = {
    ".htaccess",
    "index.html",
    "robots.txt",
    "sitemap.xml",
    "api/send-email.php",
}


class ReusedFTP_TLS(ftplib.FTP_TLS):
    """Explicit FTPS client that reuses the control TLS session on data sockets."""

    def ntransfercmd(self, cmd: str, rest: int | None = None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p:
            conn = self.context.wrap_socket(
                conn,
                server_hostname=self.host,
                session=self.sock.session,
            )
        return conn, size


def load_dotenv(path: Path) -> None:
    """Populate os.environ from a .env file without overriding existing vars."""
    if not path.is_file():
        return
    for raw_line in path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in {"'", '"'}:
            value = value[1:-1]
        os.environ.setdefault(key, value)


def parse_bool(value: str | None, default: bool = False) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            digest.update(chunk)
    return digest.hexdigest()


def is_protected(rel_path: str) -> bool:
    norm = rel_path.strip("/")
    return any(
        norm == protected or norm.startswith(f"{protected}/")
        for protected in PROTECTED_PATHS
    )


def collect_local_files(dist_dir: Path) -> dict[str, tuple[Path, int, str]]:
    files: dict[str, tuple[Path, int, str]] = {}
    for file_path in sorted(dist_dir.rglob("*")):
        if not file_path.is_file():
            continue
        rel = file_path.relative_to(dist_dir).as_posix()
        if is_protected(rel):
            continue
        files[rel] = (file_path, file_path.stat().st_size, sha256_file(file_path))
    return files


def load_manifest(path: Path) -> dict[str, str]:
    if not path.is_file():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except (json.JSONDecodeError, OSError):
        return {}


def save_manifest(path: Path, manifest: dict[str, str]) -> None:
    path.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def connect_ftp(
    protocol: str,
    host: str,
    port: int,
    user: str,
    password: str,
    insecure: bool,
    passive: bool,
) -> ftplib.FTP:
    if protocol == "ftps":
        ctx = ssl.create_default_context()
        if insecure:
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE
        client: ftplib.FTP = ReusedFTP_TLS(context=ctx, timeout=30)
        client.connect(host, port)
        client.login(user, password)
        client.prot_p()
    elif protocol == "ftp":
        client = ftplib.FTP(timeout=30)
        client.connect(host, port)
        client.login(user, password)
    else:
        raise ValueError(f"Protocolo FTP no soportado: {protocol}")
    client.set_pasv(passive)
    return client


def list_remote_tree(
    ftp: ftplib.FTP,
    base_dir: str,
) -> tuple[dict[str, int], set[str]]:
    """Return remote file sizes keyed by relative path and existing directories."""
    remote_files: dict[str, int] = {}
    remote_dirs: set[str] = set()

    def walk(rel_dir: str) -> None:
        target = base_dir if not rel_dir else posixpath.join(base_dir, rel_dir)
        try:
            entries = list(ftp.mlsd(target))
        except ftplib.error_perm:
            return
        for name, facts in entries:
            if name in {".", ".."}:
                continue
            rel = name if not rel_dir else f"{rel_dir}/{name}"
            if is_protected(rel):
                continue
            entry_type = facts.get("type", "").lower()
            if entry_type == "dir":
                remote_dirs.add(rel)
                walk(rel)
            elif entry_type == "file":
                try:
                    remote_files[rel] = int(facts.get("size", -1))
                except ValueError:
                    remote_files[rel] = -1

    walk("")
    return remote_files, remote_dirs


def ensure_remote_dir(
    ftp: ftplib.FTP,
    base_dir: str,
    rel_dir: str,
    known_dirs: set[str],
    dry_run: bool,
) -> None:
    if not rel_dir or rel_dir in known_dirs:
        return
    parts = rel_dir.split("/")
    current_rel = ""
    for part in parts:
        current_rel = part if not current_rel else f"{current_rel}/{part}"
        if current_rel in known_dirs:
            continue
        target = posixpath.join(base_dir, current_rel)
        if not dry_run:
            try:
                ftp.mkd(target)
            except ftplib.error_perm:
                pass
        known_dirs.add(current_rel)


def should_upload(
    rel: str,
    local_size: int,
    local_hash: str,
    remote_files: dict[str, int],
    manifest: dict[str, str],
    force: bool,
) -> bool:
    if force:
        return True
    remote_size = remote_files.get(rel)
    if remote_size is None or remote_size != local_size:
        return True
    prev_hash = manifest.get(rel)
    if prev_hash is not None:
        return prev_hash != local_hash
    return rel in ALWAYS_UPLOAD_WITHOUT_MANIFEST


def deploy_ftp(args: argparse.Namespace, protocol: str) -> int:
    host = os.environ.get("DEPLOY_HOST", "").strip()
    port = int(os.environ.get("DEPLOY_PORT", "21") or "21")
    user = os.environ.get("DEPLOY_USER", "").strip()
    password = os.environ.get("DEPLOY_PASS", "")
    remote_dir = os.environ.get("DEPLOY_REMOTE_DIR", "/httpdocs").strip() or "/httpdocs"
    insecure = parse_bool(os.environ.get("DEPLOY_FTP_INSECURE"), default=False)
    passive = parse_bool(os.environ.get("DEPLOY_FTP_PASSIVE"), default=True)

    missing = [
        name
        for name, val in [
            ("DEPLOY_HOST", host),
            ("DEPLOY_USER", user),
            ("DEPLOY_PASS", password),
        ]
        if not val
    ]
    if missing:
        print(
            f"Error: faltan variables en .env o entorno: {', '.join(missing)}",
            file=sys.stderr,
        )
        return 1

    local_files = collect_local_files(DIST_DIR)
    if not local_files:
        print("Error: dist/ está vacío. Ejecutá `pnpm run build` primero.", file=sys.stderr)
        return 1

    manifest = load_manifest(MANIFEST_FILE)
    print(f"Conectando por {protocol.upper()} a {host}:{port} -> {remote_dir} ...")

    try:
        ftp = connect_ftp(protocol, host, port, user, password, insecure, passive)
    except ssl.SSLError as exc:
        print(f"Error TLS conectando a {host}: {exc}", file=sys.stderr)
        print(
            "Tip: si el certificado del servidor no coincide con DEPLOY_HOST, "
            "probá usar el host del panel o agregá DEPLOY_FTP_INSECURE=true en .env.",
            file=sys.stderr,
        )
        return 1
    except OSError as exc:
        print(f"Error de red conectando a {host}:{port}: {exc}", file=sys.stderr)
        return 1

    try:
        try:
            ftp.cwd(remote_dir)
        except ftplib.error_perm as exc:
            root_entries = []
            try:
                root_entries = ftp.nlst()
            except ftplib.error_perm:
                pass
            print(
                f"Error: no se pudo acceder a DEPLOY_REMOTE_DIR='{remote_dir}' ({exc}).",
                file=sys.stderr,
            )
            if root_entries:
                print(
                    f"Carpetas visibles en el inicio FTP: {', '.join(root_entries)}",
                    file=sys.stderr,
                )
            return 1

        remote_base = ftp.pwd()
        remote_files, remote_dirs = list_remote_tree(ftp, remote_base)

        to_upload: list[tuple[str, Path, int, str]] = []
        skipped = 0
        for rel, (path, size, file_hash) in local_files.items():
            if should_upload(rel, size, file_hash, remote_files, manifest, args.force):
                to_upload.append((rel, path, size, file_hash))
            else:
                skipped += 1

        to_delete: list[str] = []
        for remote_rel in sorted(remote_files):
            if remote_rel in local_files or is_protected(remote_rel):
                continue
            if remote_rel.startswith("assets/") or args.delete:
                to_delete.append(remote_rel)

        total_bytes = sum(item[2] for item in to_upload)
        mode_label = "[DRY-RUN] " if args.dry_run else ""
        print(
            f"{mode_label}Archivos: {len(to_upload)} a subir "
            f"({total_bytes / 1024:.1f} KB), {skipped} sin cambios, "
            f"{len(to_delete)} obsoletos a eliminar."
        )

        for idx, (rel, path, _size, file_hash) in enumerate(to_upload, start=1):
            rel_dir = posixpath.dirname(rel)
            ensure_remote_dir(ftp, remote_base, rel_dir, remote_dirs, args.dry_run)
            target = posixpath.join(remote_base, rel)
            print(f"{mode_label}[{idx}/{len(to_upload)}] Subiendo {rel}")
            if not args.dry_run:
                with path.open("rb") as fh:
                    ftp.storbinary(f"STOR {target}", fh)
                manifest[rel] = file_hash

        for rel in to_delete:
            target = posixpath.join(remote_base, rel)
            print(f"{mode_label}Eliminando obsoleto {rel}")
            if not args.dry_run:
                try:
                    ftp.delete(target)
                except ftplib.error_perm as exc:
                    print(f"Aviso: no se pudo eliminar {rel}: {exc}", file=sys.stderr)
                manifest.pop(rel, None)

        if not args.dry_run:
            # Keep manifest synced with current local files.
            updated_manifest = {
                rel: local_files[rel][2] for rel in local_files if rel in manifest
            }
            save_manifest(MANIFEST_FILE, updated_manifest)
            print("Despliegue completado.")
    finally:
        try:
            ftp.quit()
        except Exception:
            pass

    return 0


def deploy_rsync(args: argparse.Namespace) -> int:
    if not shutil.which("rsync"):
        print("Error: rsync no está instalado en el sistema.", file=sys.stderr)
        return 1

    host = os.environ.get("DEPLOY_HOST", "").strip()
    user = os.environ.get("DEPLOY_USER", "").strip()
    port = os.environ.get("DEPLOY_PORT", "22").strip() or "22"
    remote_dir = os.environ.get("DEPLOY_REMOTE_DIR", "/httpdocs").strip() or "/httpdocs"

    if not host or not user:
        print("Error: faltan DEPLOY_HOST o DEPLOY_USER en .env.", file=sys.stderr)
        return 1

    cmd = [
        "rsync",
        "-avz",
        "--progress",
        "--exclude=api/config.php",
        "--filter=P api/config.php",
        "--filter=P .well-known/",
        "--filter=P cgi-bin/",
        "--filter=P plesk-stat/",
        "--filter=P error_docs/",
        "-e",
        f"ssh -p {port}",
    ]
    if args.delete:
        cmd.append("--delete")
    if args.dry_run:
        cmd.append("--dry-run")
    cmd.extend([f"{DIST_DIR}/", f"{user}@{host}:{remote_dir.rstrip('/')}/"])

    print("Ejecutando:", " ".join(cmd))
    return subprocess.call(cmd)


def main() -> int:
    parser = argparse.ArgumentParser(description="Despliega dist/ hacia Plesk.")
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Muestra qué se subiría/eliminaría sin modificar el servidor.",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Fuerza la subida de todos los archivos aunque no hayan cambiado.",
    )
    parser.add_argument(
        "--delete",
        action="store_true",
        help="Elimina archivos remotos que no existan en dist/ (protegiendo api/config.php).",
    )
    args = parser.parse_args()

    load_dotenv(ENV_FILE)
    if not DIST_DIR.is_dir():
        print("Error: no existe dist/. Ejecutá `pnpm run build` primero.", file=sys.stderr)
        return 1

    protocol = os.environ.get("DEPLOY_PROTOCOL", "ftps").strip().lower()
    if protocol in {"ftps", "ftp"}:
        return deploy_ftp(args, protocol)
    if protocol == "rsync":
        return deploy_rsync(args)

    print(
        f"Error: DEPLOY_PROTOCOL='{protocol}' no válido (usá ftps, ftp o rsync).",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
