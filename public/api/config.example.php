<?php
// Protección contra acceso directo
defined('MOLUA_MAILER_INIT') or die('Acceso denegado.');

// Configuración de Servidor de Correo SMTP de Google / Gmail para Olivícola Moluá
// Para activar en producción Plesk: renombrar este archivo a config.php y colocar las credenciales.

return [
    // Servidor SMTP de Gmail (gratuito)
    'smtp_host' => 'smtp.gmail.com',
    'smtp_port' => 465, // 465 para SSL (recomendado) o 587 para TLS
    'smtp_secure' => 'ssl', // 'ssl' o 'tls'

    // Tu cuenta de correo de Gmail o Google Workspace
    'smtp_user' => 'aceitemolua@gmail.com',

    // Contraseña de Aplicación de 16 caracteres de Google (App Password)
    // Se obtiene en: https://myaccount.google.com/apppasswords
    // (Requiere tener activada la verificación en 2 pasos)
    'smtp_pass' => 'xxxx xxxx xxxx xxxx',

    // Correo institucional que recibe las consultas de la web
    'notification_email' => 'aceitemolua@gmail.com',
    
    // Nombre del remitente
    'from_name' => 'Olivícola Moluá - Finca Lunlunta'
];
