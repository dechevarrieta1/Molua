<?php
/**
 * Endpoint de Envío de Correos mediante SMTP de Gmail / Google
 * Olivícola Moluá - aceitemolua.com.ar
 * Totalmente compatible con Apache/Nginx + PHP en Plesk sin dependencias externas.
 */

// Headers CORS y JSON
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método no permitido. Use POST.']);
    exit;
}

// 1. Cargar Configuración (desde config.php o variables de entorno)
$config = [
    'smtp_host' => getenv('SMTP_HOST') ?: 'smtp.gmail.com',
    'smtp_port' => intval(getenv('SMTP_PORT') ?: 465),
    'smtp_secure' => getenv('SMTP_SECURE') ?: 'ssl',
    'smtp_user' => getenv('SMTP_USER') ?: 'aceitemolua@gmail.com',
    'smtp_pass' => getenv('SMTP_PASS') ?: '',
    'notification_email' => getenv('NOTIFICATION_EMAIL') ?: 'aceitemolua@gmail.com',
    'from_name' => 'Olivícola Moluá'
];

define('MOLUA_MAILER_INIT', true);
$configFile = __DIR__ . '/config.php';
if (file_exists($configFile)) {
    $localConfig = require $configFile;
    if (is_array($localConfig)) {
        $config = array_merge($config, $localConfig);
    }
}

// Limpiar espacios en contraseña de app de Google (Google suele mostrarlas con espacios)
$config['smtp_pass'] = str_replace(' ', '', trim($config['smtp_pass']));

// 2. Leer Payload
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (!$data) {
    $data = $_POST;
}

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$subject = trim($data['subject'] ?? 'Consulta desde aceitemolua.com.ar');
$message = trim($data['message'] ?? '');

// 3. Validar Campos
if (empty($name) || empty($email) || empty($message)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'Faltan campos obligatorios (nombre, correo o mensaje).'
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => 'El correo electrónico proporcionado no es válido.'
    ]);
    exit;
}

// 4. Si aún no hay credenciales SMTP configuradas, registrar localmente y responder amigablemente
if (empty($config['smtp_user']) || empty($config['smtp_pass'])) {
    $logDir = __DIR__ . '/../../scratch/emails';
    if (!is_dir($logDir)) {
        @mkdir($logDir, 0755, true);
    }
    $logFile = $logDir . '/inquiry-' . time() . '.json';
    @file_put_contents($logFile, json_encode([
        'timestamp' => date('c'),
        'data' => compact('name', 'email', 'phone', 'subject', 'message'),
        'notice' => 'Configure las credenciales en config.php para despacho real vía Gmail SMTP.'
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    echo json_encode([
        'success' => true,
        'simulated' => true,
        'message' => 'Consulta registrada correctamente (Modo simulación: configure config.php en Plesk con su contraseña de aplicación de Gmail).'
    ]);
    exit;
}

// 5. Construcción de Plantillas HTML
$cleanPhone = preg_replace('/[^0-9]/', '', $phone);
$waLink = "https://wa.me/{$cleanPhone}?text=" . rawurlencode("Hola {$name}, te escribimos de Olivícola Moluá en respuesta a tu consulta:");
$formattedDate = date('d/m/Y H:i') . ' hs (Mendoza)';

$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safePhone = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$safeSubject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

// Plantilla Admin
$adminHtml = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Nueva Consulta • Olivícola Moluá</title>
</head>
<body style="margin:0; padding:24px; font-family:'Helvetica Neue', Arial, sans-serif; background-color:#F5F3EF; color:#1C1E1A; line-height:1.6;">
  <div style="max-width:640px; margin:0 auto; background-color:#FFFFFF; border-radius:20px; border:1px solid #D8D2C6; overflow:hidden; box-shadow:0 8px 30px rgba(20,23,18,0.06);">
    <div style="background-color:#141712; padding:36px 36px 30px; text-align:left; border-bottom:3px solid #C5A059;">
      <div style="display:inline-block; padding:4px 12px; border-radius:999px; background-color:rgba(197,160,89,0.18); border:1px solid rgba(197,160,89,0.4); color:#C5A059; font-size:11px; font-family:monospace; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:14px;">
        SELLO IG MENDOZA • FINCA LUNLUNTA
      </div>
      <h1 style="margin:0; font-size:26px; font-family:Georgia, serif; font-weight:normal; color:#F8F7F3; letter-spacing:-0.5px;">
        Nueva Consulta Web Recibida
      </h1>
      <p style="margin:6px 0 0; font-size:13px; font-family:monospace; color:#9B907B;">
        [ FECHA: {$formattedDate} ]
      </p>
    </div>
    <div style="padding:32px 36px;">
      <h2 style="font-size:14px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1.5px; color:#9B907B; margin:0 0 16px; border-bottom:1px solid #EFECE6; padding-bottom:8px;">
        [ DATOS DEL CONTACTO ]
      </h2>
      <table style="width:100%; border-collapse:collapse; margin-bottom:28px; font-size:15px;">
        <tr>
          <td style="padding:10px 0; color:#706E66; width:35%; font-family:monospace; font-size:13px; text-transform:uppercase;">Visitante:</td>
          <td style="padding:10px 0; font-weight:bold; color:#1C1E1A; font-size:16px;">{$safeName}</td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Correo:</td>
          <td style="padding:10px 0;"><a href="mailto:{$safeEmail}" style="color:#525B44; text-decoration:none; font-weight:bold;">{$safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Teléfono / WhatsApp:</td>
          <td style="padding:10px 0;"><a href="{$waLink}" style="color:#047857; text-decoration:none; font-weight:bold;">{$safePhone}</a></td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Tipo de Consulta:</td>
          <td style="padding:10px 0;"><span style="display:inline-block; padding:4px 10px; background-color:#EFECE6; color:#1C1E1A; border-radius:6px; font-size:13px; font-weight:bold;">{$safeSubject}</span></td>
        </tr>
      </table>
      <h2 style="font-size:14px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1.5px; color:#9B907B; margin:0 0 12px; border-bottom:1px solid #EFECE6; padding-bottom:8px;">
        [ MENSAJE DEL VISITANTE ]
      </h2>
      <div style="background-color:#F8F7F3; border-left:4px solid #9B907B; padding:18px 22px; border-radius:10px; margin-bottom:30px;">
        <p style="margin:0; font-size:15px; color:#2E2F2B; font-style:italic; line-height:1.7;">«{$safeMessage}»</p>
      </div>
      <div style="text-align:center; padding:10px 0 16px;">
        <a href="{$waLink}" target="_blank" style="display:inline-block; margin:6px 8px; padding:13px 26px; background-color:#059669; color:#FFFFFF; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          💬 Responder por WhatsApp
        </a>
        <a href="mailto:{$safeEmail}?subject=Re:%20{$safeSubject}%20-%20Oliv%C3%ADcola%20Molu%C3%A1" style="display:inline-block; margin:6px 8px; padding:13px 26px; background-color:#141712; color:#F8F7F3; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          ✉️ Responder por Correo
        </a>
      </div>
    </div>
    <div style="background-color:#EFECE6; padding:22px 36px; text-align:center; font-size:12px; font-family:monospace; color:#706E66; border-top:1px solid #D8D2C6;">
      <p style="margin:0 0 4px; font-weight:bold; color:#1C1E1A;">OLIVÍCOLA MOLUÁ • LUNLUNTA, MAIPÚ, MENDOZA</p>
      <p style="margin:0; font-size:11px;">Coordenadas: 33°01'S 68°49'W • La Falda 188 • Aceite de Oliva Virgen Extra</p>
    </div>
  </div>
</body>
</html>
HTML;

// Plantilla Confirmación Visitante
$visitorHtml = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Hemos recibido tu consulta • Olivícola Moluá</title>
</head>
<body style="margin:0; padding:24px; font-family:'Helvetica Neue', Arial, sans-serif; background-color:#F5F3EF; color:#1C1E1A; line-height:1.6;">
  <div style="max-width:640px; margin:0 auto; background-color:#FFFFFF; border-radius:20px; border:1px solid #D8D2C6; overflow:hidden; box-shadow:0 8px 30px rgba(20,23,18,0.06);">
    <div style="background-color:#141712; padding:36px 36px 30px; text-align:center; border-bottom:3px solid #C5A059;">
      <div style="color:#C5A059; font-size:12px; font-family:monospace; font-weight:bold; letter-spacing:2px; text-transform:uppercase; margin-bottom:10px;">
        OLIVÍCOLA MOLUÁ • LUNLUNTA, MENDOZA
      </div>
      <h1 style="margin:0; font-size:28px; font-family:Georgia, serif; font-weight:normal; color:#F8F7F3; letter-spacing:-0.5px;">
        Gracias por contactarte con nosotros.
      </h1>
      <p style="margin:8px 0 0; font-size:14px; color:#CBC7BE;">
        La pureza viva del terruño en cada gota.
      </p>
    </div>
    <div style="padding:32px 36px;">
      <p style="font-size:16px; color:#1C1E1A; margin-top:0;">Hola <strong>{$safeName}</strong>,</p>
      <p style="font-size:15px; color:#4A4740; line-height:1.7;">
        Recibimos con mucho agrado tu consulta sobre <strong>«{$safeSubject}»</strong>. Nuestro equipo de finca (Vanina y Pablo) se pondrá en contacto contigo a la brevedad.
      </p>
      <div style="background-color:#F8F7F3; border-left:4px solid #C5A059; padding:18px 22px; border-radius:10px; margin:24px 0;">
        <span style="display:block; font-family:monospace; font-size:11px; text-transform:uppercase; letter-spacing:1px; color:#9B907B; margin-bottom:6px; font-weight:bold;">
          COPIA DE TU CONSULTA:
        </span>
        <p style="margin:0; font-size:14px; color:#2E2F2B; font-style:italic; line-height:1.6;">«{$safeMessage}»</p>
      </div>
      <div style="background-color:#EFECE6; padding:20px 24px; border-radius:12px; margin-bottom:28px;">
        <h3 style="margin:0 0 8px; font-size:15px; font-family:Georgia, serif; color:#1C1E1A;">🌿 Finca & Almazara en Lunlunta</h3>
        <p style="margin:0 0 10px; font-size:13px; color:#595751; line-height:1.5;">
          Elaboramos partidas limitadas con sello IG Mendoza y ofrecemos degustaciones guiadas personalizadas con reserva previa.
        </p>
        <p style="margin:0; font-size:13px; color:#1C1E1A; font-family:monospace;">
          📍 La Falda 188, Lunlunta, Maipú, Mendoza (a 25 min de la Ciudad).
        </p>
      </div>
      <div style="text-align:center; padding:8px 0 16px;">
        <p style="margin:0 0 12px; font-size:13px; color:#706E66;">¿Necesitás coordinar una visita hoy o una respuesta inmediata?</p>
        <a href="https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20envi%C3%A9%20una%20consulta%20por%20la%20web%20a%20nombre%20de%20{$safeName}" target="_blank" style="display:inline-block; padding:13px 28px; background-color:#059669; color:#FFFFFF; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          💬 Chatear por WhatsApp Directo
        </a>
      </div>
    </div>
    <div style="background-color:#EFECE6; padding:22px 36px; text-align:center; font-size:12px; font-family:monospace; color:#706E66; border-top:1px solid #D8D2C6;">
      <p style="margin:0 0 4px; font-weight:bold; color:#1C1E1A;">OLIVÍCOLA MOLUÁ • DESDE 2009</p>
      <p style="margin:0; font-size:11px;">www.aceitemolua.com.ar • info@aceitemolua.com.ar • Mendoza, Argentina</p>
    </div>
  </div>
</body>
</html>
HTML;

// 6. Despacho Directo mediante Sockets SSL a Google SMTP (Zero Dependencias)
function sendSmtpMail($config, $to, $toName, $subject, $htmlBody, $replyTo = null, $replyToName = null) {
    $host = $config['smtp_host'];
    $port = $config['smtp_port'];
    $username = $config['smtp_user'];
    $password = $config['smtp_pass'];
    $fromName = $config['from_name'];

    $protocol = ($config['smtp_secure'] === 'ssl' || $port === 465) ? 'ssl://' : '';
    $socket = @fsockopen($protocol . $host, $port, $errno, $errstr, 20);

    if (!$socket) {
        throw new Exception("No se pudo conectar al servidor SMTP {$host}:{$port} - Error: {$errstr} ({$errno})");
    }

    $read = function($expectedCode) use ($socket) {
        $response = '';
        while ($str = fgets($socket, 515)) {
            $response .= $str;
            if (substr($str, 3, 1) === ' ') break;
        }
        $code = substr($response, 0, 3);
        if ($expectedCode && $code !== $expectedCode) {
            throw new Exception("Respuesta SMTP inesperada: {$response}");
        }
        return $response;
    };

    $write = function($cmd) use ($socket) {
        fputs($socket, $cmd . "\r\n");
    };

    $read('220');
    $write('EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'aceitemolua.com.ar'));
    $read('250');

    // Iniciar Autenticación
    $write('AUTH LOGIN');
    $read('334');
    $write(base64_encode($username));
    $read('334');
    $write(base64_encode($password));
    $read('235');

    // Transacción de Correo
    $write("MAIL FROM: <{$username}>");
    $read('250');
    $write("RCPT TO: <{$to}>");
    $read('250');
    $write('DATA');
    $read('354');

    // Construir Encabezados MIME UTF-8
    $headers = [];
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = 'Content-Type: text/html; charset=UTF-8';
    $headers[] = 'Content-Transfer-Encoding: base64';
    $headers[] = "From: =?UTF-8?B?" . base64_encode($fromName) . "?= <{$username}>";
    $headers[] = "To: =?UTF-8?B?" . base64_encode($toName) . "?= <{$to}>";
    if ($replyTo) {
        $rName = $replyToName ?: $replyTo;
        $headers[] = "Reply-To: =?UTF-8?B?" . base64_encode($rName) . "?= <{$replyTo}>";
    }
    $headers[] = "Subject: =?UTF-8?B?" . base64_encode($subject) . "?=";
    $headers[] = 'Date: ' . date('r');
    $headers[] = 'X-Mailer: Olivicola Molua Mailer 1.0';

    $payload = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody)) . "\r\n.";
    $write($payload);
    $read('250');

    $write('QUIT');
    fclose($socket);

    return true;
}

try {
    // 1. Enviar correo de notificación a la administración
    $adminSubject = "[Web Moluá] {$subject} - {$name}";
    sendSmtpMail($config, $config['notification_email'], 'Administración Moluá', $adminSubject, $adminHtml, $email, $name);

    // 2. Enviar confirmación al visitante
    $visitorSubject = "Hemos recibido tu consulta • Olivícola Moluá Lunlunta";
    sendSmtpMail($config, $email, $name, $visitorSubject, $visitorHtml, $config['notification_email'], 'Olivícola Moluá');

    echo json_encode([
        'success' => true,
        'message' => '¡Tu consulta ha sido enviada exitosamente! Recibirás una confirmación por correo.'
    ]);
} catch (Exception $e) {
    http_response_code(500);
    // Registrar error detallado en los logs internos del servidor (sin exponer al cliente)
    error_log('[Moluá Mailer Error] ' . $e->getMessage());
    echo json_encode([
        'success' => false,
        'error' => 'No se pudo enviar el correo en este momento. Por favor contáctanos directamente vía WhatsApp.'
    ]);
}
