# Guía de Publicación y Despliegue — Olivícola Moluá

**Dominio:** `aceitemolua.com.ar`  
**Panel de Hosting:** Plesk (`discovery.dnsar.com:8443`)  
**Paquete Autocontenido Listo para Producción:** `molua-production-ready.zip` (6.7 MB)

---

## Opción 1: Despliegue mediante el Administrador de Archivos de Plesk (Recomendado — 2 minutos)

1. **Ingresar al Panel Plesk:**
   - URL: `https://discovery.dnsar.com:8443/`
   - Ingresar con el usuario `aceitemolua` y la contraseña confidencial correspondiente.

2. **Hacer Backup del Sitio Anterior:**
   - Ir a **Sitios web y dominios** > `aceitemolua.com.ar`.
   - Entrar en **Administrador de archivos** (File Manager).
   - Localizar el directorio raíz público (habitualmente `httpdocs/` o `public_html/`).
   - Crear una carpeta `_backup_historico/` y mover el contenido previo allí (o comprimir `httpdocs` a un `.zip` de resguardo).

3. **Subir y Extraer el Nuevo Sitio:**
   - Dentro de `httpdocs/`, hacer clic en **Cargar archivo** (Upload).
   - Subir el archivo `molua-production-ready.zip`.
   - Seleccionar el archivo subido y presionar **Extraer archivos** (Extract files).
   - Confirmar que los archivos queden directamente en la raíz de `httpdocs/` (debe verse `index.html`, `.htaccess`, las carpetas `assets/`, `brand/`, `docs/`, `images/`, etc.).
   - Eliminar el archivo `molua-production-ready.zip` del servidor para ahorrar espacio.

4. **Verificación Inmediata:**
   - Ingresar a [https://aceitemolua.com.ar](https://aceitemolua.com.ar).
   - Comprobar que el certificado SSL (Let's Encrypt) esté activo.
   - Probar la navegación, las notas de cata y la descarga de fichas técnicas en PDF.

---

## Opción 2: Despliegue mediante FTP / SFTP

1. Conectarse vía cliente FTP (FileZilla, Cyberduck, etc.) con el host `discovery.dnsar.com` y las credenciales de `aceitemolua`.
2. Navegar a la carpeta `httpdocs/`.
3. Subir el contenido de la carpeta local [dist/](file:///home/deibon/deibon/Molua/dist) directamente a `httpdocs/`.
4. Asegurarse de que el archivo `.htaccess` esté visible y subido (en FileZilla activar *Servidor > Forzar mostrar archivos ocultos*).

---

## Configuración del Envío de Correos (SMTP de Google / Gmail Gratuito)

El sistema incluye envío real de correos electrónicos con plantillas HTML de alta gama (con paleta terroir y sello IG Mendoza) mediante la API SMTP de Google.

### ¿Cómo configurarlo en Plesk en 1 minuto?

1. **Obtener la Contraseña de Aplicación de Google:**
   - Ingresar a la cuenta de Google/Gmail emisora en: [https://myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords).
   - *(Requiere tener activada la Verificación en 2 pasos en la cuenta de Google).*
   - Crear una nueva contraseña de aplicación (nombre: `Web Molua`).
   - Google te mostrará un código de 16 caracteres (ejemplo: `abcd efgh ijkl mnop`).

2. **Configurar el archivo en Plesk:**
   - En el Administrador de archivos de Plesk, dentro de `httpdocs/api/`, verás el archivo `config.example.php`.
   - Renombrarlo o copiarlo a `config.php`.
   - Editarlo y colocar tu correo y la contraseña de 16 caracteres:
     ```php
     return [
         'smtp_host' => 'smtp.gmail.com',
         'smtp_port' => 465,
         'smtp_secure' => 'ssl',
         'smtp_user' => 'tu-correo@gmail.com',
         'smtp_pass' => 'abcdefghijklmnop',
         'notification_email' => 'info@aceitemolua.com.ar',
         'from_name' => 'Olivícola Moluá - Finca Lunlunta'
     ];
     ```
   - Guardar los cambios. ¡Listo! Cada consulta web enviará automáticamente:
     1. **Alerta a la Administración:** Con ficha del visitante, mensaje y botones para responder en un clic por WhatsApp o correo.
     2. **Confirmación al Visitante:** Con agradecimiento institucional, ubicación en Lunlunta y resumen de su consulta.

---

## Características Técnicas Incluidas en el Build:
- **Envío de Correos con Google SMTP:** Endpoint nativo en `/api/send-email.php` con plantillas HTML responsivas y compatible con Nodemailer en Node.js y Sockets SSL en PHP.
- **Redirección HTTPS y Caché de Alto Rendimiento:** `.htaccess` preconfigurado con reglas de compresión Gzip/Deflate y caché de 1 año para activos estáticos e imágenes WebP.
- **Descargas Técnicas Activas:** Fichas técnicas oficiales en `/docs/` para Corte Único, 100% Arauco, 100% Nevadillo, Bag in Box 3L, Albahaca, Limón y Finas Hierbas.
- **Conversión Directa a WhatsApp:** Enlaces optimizados hacia el número oficial `+54 9 261 681-1168` con mensajes predefinidos por cada producto y experiencia de turismo.
- **SEO & Microdatos:** JSON-LD schema institucional, Open Graph para redes sociales, sitemap.xml y robots.txt indexables.

