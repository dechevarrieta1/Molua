# Olivícola Moluá — Sitio Web

Aplicación web institucional desarrollada con React, TypeScript, Vite y Tailwind CSS, acompañada por un endpoint PHP sin dependencias para el envío de consultas desde un hosting tradicional.

## Requisitos

- Node.js 20+ y `pnpm`
- Hosting web con Apache (`mod_rewrite`) y PHP 8+ para producción

## Desarrollo local

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Compilación y despliegue en hosting

1. Si se utiliza Cloudflare Turnstile, definir `VITE_TURNSTILE_SITE_KEY` en `.env` antes de compilar.
2. Generar el build de producción:

```bash
pnpm run build
```

3. Subir el contenido completo de la carpeta `dist/` a la raíz pública del hosting (`public_html/` o `httpdocs/`), verificando que también se suba el archivo oculto `.htaccess`.
   Si el hosting usa la extensión **Git** de Plesk (sin compilación en el servidor), conectá Plesk a la rama `deploy` y ejecutá:

```bash
pnpm run deploy      # Compila dist/ y lo publica en la rama origin/deploy (sin api/config.php)
pnpm run deploy:dry  # Previsualiza el commit de despliegue sin hacer push
```

   Para despliegue directo por FTPS/FTP o `rsync` configurando las variables `DEPLOY_*` en `.env` (ver `.env.example`), está disponible `pnpm run deploy:ftp`.
4. En el servidor, dentro de `api/`, copiar `config.example.php` a `config.php` y completar los datos SMTP:

```php
'smtp_host' => 'smtp.example.com',
'smtp_port' => 465,
'smtp_secure' => 'ssl',
'smtp_user' => 'correo@example.com',
'smtp_pass' => '',
'notification_email' => 'correo@example.com',
```

Si el proveedor de hosting bloquea conexiones SMTP salientes (puertos `465`/`587`), cambiar `'transport' => 'mail'` en `api/config.php` para despachar mediante `mail()` nativo de PHP o usar el servidor SMTP local del hosting.

## Verificación

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
```
