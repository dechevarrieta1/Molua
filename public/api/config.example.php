<?php
defined('MOLUA_MAILER_INIT') or die('Acceso denegado.');

return [
    // 'smtp' (conexión SMTP directa) o 'mail' (función mail() del hosting)
    'transport' => 'smtp',

    'smtp_host' => 'smtp.example.com',
    'smtp_port' => 465,
    'smtp_secure' => 'ssl', // 'ssl' o 'tls'
    'smtp_user' => 'correo@example.com',
    'smtp_pass' => '',

    'notification_email' => 'correo@example.com',
    'from_name' => 'Olivícola Moluá - Finca Lunlunta',

    'turnstile_secret_key' => '',
    'allowed_origins' => [
        'https://example.com',
    ],

    'rate_limit_max' => 5,
    'rate_limit_window_seconds' => 900,
];
