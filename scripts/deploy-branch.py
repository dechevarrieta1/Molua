#!/usr/bin/env python3
"""Publish the compiled dist/ directory to a dedicated Git deploy branch for Plesk."""

from __future__ import annotations

import argparse
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DIST_DIR = ROOT_DIR / "dist"
PROTECTED_FILES = ["api/config.php"]


def run_git(
    args: list[str],
    *,
    env: dict[str, str] | None = None,
    check: bool = True,
) -> subprocess.CompletedProcess[str]:
    merged_env = os.environ.copy()
    if env:
        merged_env.update(env)
    return subprocess.run(
        ["git", *args],
        cwd=ROOT_DIR,
        env=merged_env,
        text=True,
        capture_output=True,
        check=check,
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Publica el contenido compilado de dist/ en la rama Git de despliegue."
    )
    parser.add_argument("--remote", default="origin", help="Remoto Git (default: origin)")
    parser.add_argument("--branch", default="deploy", help="Rama destino (default: deploy)")
    parser.add_argument("--dry-run", action="store_true", help="Prepara el commit sin hacer push.")
    args = parser.parse_args()

    if not (DIST_DIR / "index.html").is_file():
        print("Error: falta dist/index.html. Ejecutá `pnpm run build` primero.", file=sys.stderr)
        return 1

    run_git(["fetch", args.remote, args.branch], check=False)
    parent_ref = f"{args.remote}/{args.branch}"
    parent_check = run_git(["rev-parse", "--verify", parent_ref], check=False)
    parent_sha = parent_check.stdout.strip() if parent_check.returncode == 0 else None

    source_sha = run_git(["rev-parse", "--short", "HEAD"]).stdout.strip()

    with tempfile.TemporaryDirectory() as tmp_dir:
        index_path = Path(tmp_dir) / "deploy.index"
        git_env = {"GIT_INDEX_FILE": str(index_path)}

        run_git(["--work-tree", str(DIST_DIR), "add", "-A", "-f"], env=git_env)
        for protected in PROTECTED_FILES:
            run_git(["rm", "--cached", "--ignore-unmatch", "--", protected], env=git_env, check=False)

        tree_sha = run_git(["write-tree"], env=git_env).stdout.strip()

        if parent_sha:
            parent_tree = run_git(["rev-parse", f"{parent_sha}^{{tree}}"]).stdout.strip()
            if tree_sha == parent_tree:
                print(f"Sin cambios en dist/ respecto a {parent_ref}.")
                return 0

        commit_cmd = ["commit-tree", tree_sha]
        if parent_sha:
            commit_cmd.extend(["-p", parent_sha])
        commit_cmd.extend(["-m", f"deploy: build desde {source_sha}"])
        commit_sha = run_git(commit_cmd).stdout.strip()

    if args.dry_run:
        print(f"[DRY-RUN] Tree {tree_sha[:10]} -> commit {commit_sha[:10]} para {args.remote}/{args.branch}")
        return 0

    run_git(["update-ref", f"refs/heads/{args.branch}", commit_sha])
    push_res = run_git(["push", args.remote, f"{args.branch}:{args.branch}"], check=False)
    if push_res.returncode != 0:
        print(push_res.stderr, file=sys.stderr)
        return push_res.returncode

    print(f"Publicado dist/ en {args.remote}/{args.branch} ({commit_sha[:10]}).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
