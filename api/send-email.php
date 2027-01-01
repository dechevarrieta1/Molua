<?php
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$config = [
    'transport' => getenv('MAIL_TRANSPORT') ?: 'smtp',
    'smtp_host' => getenv('SMTP_HOST') ?: 'smtp.gmail.com',
    'smtp_port' => intval(getenv('SMTP_PORT') ?: 465),
    'smtp_secure' => getenv('SMTP_SECURE') ?: 'ssl',
    'smtp_user' => getenv('SMTP_USER') ?: '',
    'smtp_pass' => getenv('SMTP_PASS') ?: '',
    'notification_email' => getenv('NOTIFICATION_EMAIL') ?: 'aceitemolua@gmail.com',
    'from_name' => 'Olivícola Moluá',
    'turnstile_secret_key' => getenv('TURNSTILE_SECRET_KEY') ?: '',
    'allowed_origins' => array_filter(array_map('trim', explode(',', getenv('ALLOWED_ORIGINS') ?: ''))),
    'rate_limit_max' => intval(getenv('RATE_LIMIT_MAX') ?: 5),
    'rate_limit_window_seconds' => intval(getenv('RATE_LIMIT_WINDOW_SECONDS') ?: 900),
];

define('MOLUA_MAILER_INIT', true);
$configFile = __DIR__ . '/config.php';
if (file_exists($configFile)) {
    $localConfig = require $configFile;
    if (is_array($localConfig)) {
        $config = array_merge($config, $localConfig);
    }
}

$config['smtp_user'] = trim((string) ($config['smtp_user'] ?? ''));
$config['smtp_pass'] = str_replace(' ', '', trim((string) ($config['smtp_pass'] ?? '')));
$config['notification_email'] = trim((string) ($config['notification_email'] ?? ''));
$config['turnstile_secret_key'] = trim((string) ($config['turnstile_secret_key'] ?? ''));

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $allowedOrigins = is_array($config['allowed_origins']) ? $config['allowed_origins'] : [];
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $sameHostOrigin = $host !== '' && (
        strcasecmp($origin, 'https://' . $host) === 0 ||
        strcasecmp($origin, 'http://' . $host) === 0
    );

    if ($sameHostOrigin || in_array($origin, $allowedOrigins, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type, Accept');
    } else {
        http_response_code(403);
        echo json_encode(['success' => false, 'error' => 'Origen no autorizado.']);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Método no permitido.']);
    exit;
}

function getClientIp(): string
{
    $forwardedFor = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '';
    if ($forwardedFor !== '') {
        $parts = explode(',', $forwardedFor);
        $candidate = trim($parts[0]);
        if (filter_var($candidate, FILTER_VALIDATE_IP)) {
            return $candidate;
        }
    }
    $remoteAddr = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    return filter_var($remoteAddr, FILTER_VALIDATE_IP) ? $remoteAddr : 'unknown';
}

function checkRateLimit(string $ip, int $maxRequests, int $windowSeconds): array
{
    if ($maxRequests <= 0 || $windowSeconds <= 0) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    $dir = rtrim(sys_get_temp_dir(), '/\\') . '/molua_rate_limit';
    if (!is_dir($dir)) {
        @mkdir($dir, 0700, true);
    }
    if (!is_dir($dir) || !is_writable($dir)) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    $file = $dir . '/' . hash('sha256', $ip) . '.json';
    $now = time();
    $fh = @fopen($file, 'c+');
    if (!$fh) {
        return ['allowed' => true, 'retry_after' => 0];
    }

    $allowed = true;
    $retryAfter = 0;

    if (flock($fh, LOCK_EX)) {
        $contents = stream_get_contents($fh);
        $record = $contents ? json_decode($contents, true) : null;

        if (!is_array($record) || !isset($record['reset_at']) || $now >= intval($record['reset_at'])) {
            $record = ['count' => 1, 'reset_at' => $now + $windowSeconds];
        } elseif (intval($record['count'] ?? 0) >= $maxRequests) {
            $allowed = false;
            $retryAfter = max(1, intval($record['reset_at']) - $now);
        } else {
            $record['count'] = intval($record['count']) + 1;
        }

        if ($allowed) {
            ftruncate($fh, 0);
            rewind($fh);
            fwrite($fh, json_encode($record));
        }

        flock($fh, LOCK_UN);
    }

    fclose($fh);
    return ['allowed' => $allowed, 'retry_after' => $retryAfter];
}

function sanitizeHeaderText($value): string
{
    if (!is_string($value)) {
        return '';
    }
    $clean = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value);
    $clean = preg_replace('/\s{2,}/u', ' ', $clean ?? '');
    return trim((string) $clean);
}

function sanitizeMessageText($value): string
{
    if (!is_string($value)) {
        return '';
    }
    $clean = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $value);
    return trim((string) $clean);
}

function verifyTurnstileToken(string $secretKey, string $token, string $remoteIp): array
{
    if ($secretKey === '') {
        return ['ok' => true];
    }

    $cleanToken = trim($token);
    if ($cleanToken === '' || strlen($cleanToken) > 4096) {
        return [
            'ok' => false,
            'status' => 400,
            'error' => 'Completá la verificación de seguridad antes de enviar el formulario.',
        ];
    }

    $payload = ['secret' => $secretKey, 'response' => $cleanToken];
    if ($remoteIp !== 'unknown') {
        $payload['remoteip'] = $remoteIp;
    }

    $body = http_build_query($payload);
    $url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    $rawResult = false;
    $statusCode = 0;

    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => 8,
            CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
        ]);
        $rawResult = curl_exec($ch);
        $statusCode = intval(curl_getinfo($ch, CURLINFO_HTTP_CODE));
        curl_close($ch);
    } else {
        $ctx = stream_context_create([
            'http' => [
                'method' => 'POST',
                'header' => "Content-Type: application/x-www-form-urlencoded\r\n",
                'content' => $body,
                'timeout' => 8,
            ],
        ]);
        $rawResult = @file_get_contents($url, false, $ctx);
        if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
            $statusCode = intval($m[1]);
        }
    }

    if ($rawResult === false || ($statusCode > 0 && $statusCode >= 400)) {
        return [
            'ok' => false,
            'status' => 502,
            'error' => 'No se pudo validar la verificación de seguridad. Intentá nuevamente.',
        ];
    }

    $result = json_decode((string) $rawResult, true);
    if (!is_array($result) || empty($result['success'])) {
        return [
            'ok' => false,
            'status' => 403,
            'error' => 'La verificación de seguridad expiró o no es válida. Intentá nuevamente.',
        ];
    }

    return ['ok' => true];
}

$clientIp = getClientIp();
$rate = checkRateLimit($clientIp, intval($config['rate_limit_max']), intval($config['rate_limit_window_seconds']));
if (!$rate['allowed']) {
    header('Retry-After: ' . $rate['retry_after']);
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => 'Demasiadas consultas en poco tiempo. Por favor intentá nuevamente en unos minutos.',
    ]);
    exit;
}

$maxBodyBytes = 32 * 1024;
$contentLength = intval($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > $maxBodyBytes) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'La solicitud supera el tamaño máximo permitido.']);
    exit;
}

$rawInput = file_get_contents('php://input', false, null, 0, $maxBodyBytes + 1);
if ($rawInput !== false && strlen($rawInput) > $maxBodyBytes) {
    http_response_code(413);
    echo json_encode(['success' => false, 'error' => 'La solicitud supera el tamaño máximo permitido.']);
    exit;
}

$data = null;
if ($rawInput !== false && trim($rawInput) !== '') {
    $data = json_decode($rawInput, true);
    if (!is_array($data)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Cuerpo de solicitud JSON inválido.']);
        exit;
    }
} elseif (!empty($_POST)) {
    $data = $_POST;
} else {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Solicitud vacía.']);
    exit;
}

$name = sanitizeHeaderText($data['name'] ?? '');
$email = sanitizeHeaderText($data['email'] ?? '');
$phone = sanitizeHeaderText($data['phone'] ?? '');
$subject = sanitizeHeaderText($data['subject'] ?? '') ?: 'Consulta desde aceitemolua.com.ar';
$message = sanitizeMessageText($data['message'] ?? '');
$turnstileToken = is_string($data['turnstileToken'] ?? null) ? $data['turnstileToken'] : '';

$nameLen = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
$msgLen = function_exists('mb_strlen') ? mb_strlen($message, 'UTF-8') : strlen($message);

if ($nameLen < 2 || $nameLen > 120) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'El nombre debe tener entre 2 y 120 caracteres.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'El correo electrónico proporcionado no es válido.']);
    exit;
}

if (strlen($phone) > 40) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'El teléfono excede la longitud máxima permitida.']);
    exit;
}

if (strlen($subject) > 160) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'El asunto excede la longitud máxima permitida.']);
    exit;
}

if ($msgLen < 3 || $msgLen > 4000) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'El mensaje debe tener entre 3 y 4000 caracteres.']);
    exit;
}

$turnstileCheck = verifyTurnstileToken($config['turnstile_secret_key'], $turnstileToken, $clientIp);
if (!$turnstileCheck['ok']) {
    http_response_code($turnstileCheck['status']);
    echo json_encode(['success' => false, 'error' => $turnstileCheck['error']]);
    exit;
}

$useNativeMail = strtolower((string) ($config['transport'] ?? 'smtp')) === 'mail';
if (!$useNativeMail && ($config['smtp_user'] === '' || $config['smtp_pass'] === '' || $config['smtp_pass'] === 'xxxxxxxxxxxxxxxx')) {
    http_response_code(503);
    error_log('[Molua Mailer] Falta configurar smtp_user o smtp_pass en api/config.php');
    echo json_encode([
        'success' => false,
        'error' => 'El servicio de correo no está configurado. Por favor contáctanos vía WhatsApp.',
    ]);
    exit;
}

$cleanPhone = preg_replace('/[^0-9]/', '', $phone);
$waLink = "https://wa.me/{$cleanPhone}?text=" . rawurlencode("Hola {$name}, te escribimos de Olivícola Moluá en respuesta a tu consulta:");
$tz = new DateTimeZone('America/Argentina/Mendoza');
$formattedDate = (new DateTimeImmutable('now', $tz))->format('d/m/Y H:i') . ' hs (Mendoza)';

$safeName = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES, 'UTF-8');
$safePhone = htmlspecialchars($phone, ENT_QUOTES, 'UTF-8');
$safeSubject = htmlspecialchars($subject, ENT_QUOTES, 'UTF-8');
$safeMessage = nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8'));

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
          Responder por WhatsApp
        </a>
        <a href="mailto:{$safeEmail}?subject=Re:%20{$safeSubject}%20-%20Oliv%C3%ADcola%20Molu%C3%A1" style="display:inline-block; margin:6px 8px; padding:13px 26px; background-color:#141712; color:#F8F7F3; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          Responder por Correo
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
        La calidad viva del terruño en cada gota.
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
        <h3 style="margin:0 0 8px; font-size:15px; font-family:Georgia, serif; color:#1C1E1A;">Finca & Almazara en Lunlunta</h3>
        <p style="margin:0 0 10px; font-size:13px; color:#595751; line-height:1.5;">
          Elaboramos partidas limitadas con sello IG Mendoza y ofrecemos degustaciones guiadas personalizadas con reserva previa.
        </p>
        <p style="margin:0; font-size:13px; color:#1C1E1A; font-family:monospace;">
          La Falda 188, Lunlunta, Maipú, Mendoza (a 25 min de la Ciudad).
        </p>
      </div>
      <div style="text-align:center; padding:8px 0 16px;">
        <p style="margin:0 0 12px; font-size:13px; color:#706E66;">¿Necesitás coordinar una visita hoy o una respuesta inmediata?</p>
        <a href="https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20envi%C3%A9%20una%20consulta%20por%20la%20web%20a%20nombre%20de%20{$safeName}" target="_blank" style="display:inline-block; padding:13px 28px; background-color:#059669; color:#FFFFFF; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          Chatear por WhatsApp Directo
        </a>
      </div>
    </div>
    <div style="background-color:#EFECE6; padding:22px 36px; text-align:center; font-size:12px; font-family:monospace; color:#706E66; border-top:1px solid #D8D2C6;">
      <p style="margin:0 0 4px; font-weight:bold; color:#1C1E1A;">OLIVÍCOLA MOLUÁ • DESDE 2009</p>
      <p style="margin:0; font-size:11px;">www.aceitemolua.com.ar • aceitemolua@gmail.com • Mendoza, Argentina</p>
    </div>
  </div>
</body>
</html>
HTML;

function buildMimeHeaders(string $fromEmail, string $fromName, string $toEmail, string $toName, string $subject, ?string $replyTo = null, ?string $replyToName = null): array
{
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'From: =?UTF-8?B?' . base64_encode($fromName) . '?= <' . $fromEmail . '>',
        'To: =?UTF-8?B?' . base64_encode($toName) . '?= <' . $toEmail . '>',
    ];

    if ($replyTo) {
        $rName = $replyToName ?: $replyTo;
        $headers[] = 'Reply-To: =?UTF-8?B?' . base64_encode($rName) . '?= <' . $replyTo . '>';
    }

    $headers[] = 'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=';
    $headers[] = 'Date: ' . date('r');

    return $headers;
}

function sendNativeMail(array $config, string $to, string $toName, string $subject, string $htmlBody, ?string $replyTo = null, ?string $replyToName = null): void
{
    $fromEmail = $config['smtp_user'] ?: $config['notification_email'];
    $headers = [
        'MIME-Version: 1.0',
        'Content-Type: text/html; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        'From: =?UTF-8?B?' . base64_encode($config['from_name']) . '?= <' . $fromEmail . '>',
    ];
    if ($replyTo) {
        $rName = $replyToName ?: $replyTo;
        $headers[] = 'Reply-To: =?UTF-8?B?' . base64_encode($rName) . '?= <' . $replyTo . '>';
    }

    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $body = chunk_split(base64_encode($htmlBody));

    if (!@mail($to, $encodedSubject, $body, implode("\r\n", $headers))) {
        throw new RuntimeException('La función mail() del servidor rechazó el envío.');
    }
}

function sendSmtpMail(array $config, string $to, string $toName, string $subject, string $htmlBody, ?string $replyTo = null, ?string $replyToName = null): void
{
    $host = $config['smtp_host'];
    $port = intval($config['smtp_port']);
    $username = $config['smtp_user'];
    $password = $config['smtp_pass'];
    $fromName = $config['from_name'];
    $secure = strtolower((string) ($config['smtp_secure'] ?? 'ssl'));

    $useImplicitSsl = ($secure === 'ssl' || $port === 465);
    $remote = ($useImplicitSsl ? 'ssl://' : '') . $host;
    $socket = @stream_socket_client($remote . ':' . $port, $errno, $errstr, 15);

    if (!$socket) {
        throw new RuntimeException("No se pudo conectar al servidor SMTP {$host}:{$port} ({$errstr}, {$errno})");
    }

    stream_set_timeout($socket, 15);

    $read = function (string $expectedCode) use ($socket): string {
        $response = '';
        while (($str = fgets($socket, 515)) !== false) {
            $response .= $str;
            if (strlen($str) >= 4 && $str[3] === ' ') {
                break;
            }
        }
        $code = substr($response, 0, 3);
        if ($expectedCode !== '' && $code !== $expectedCode) {
            throw new RuntimeException("Respuesta SMTP inesperada ({$expectedCode}): {$response}");
        }
        return $response;
    };

    $write = function (string $cmd) use ($socket): void {
        fwrite($socket, $cmd . "\r\n");
    };

    try {
        $serverName = preg_replace('/[^a-zA-Z0-9.-]/', '', $_SERVER['SERVER_NAME'] ?? '') ?: 'localhost';

        $read('220');
        $write('EHLO ' . $serverName);
        $read('250');

        if (!$useImplicitSsl && $secure === 'tls') {
            $write('STARTTLS');
            $read('220');
            if (!@stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new RuntimeException('No se pudo negociar STARTTLS con el servidor SMTP.');
            }
            $write('EHLO ' . $serverName);
            $read('250');
        }

        $write('AUTH LOGIN');
        $read('334');
        $write(base64_encode($username));
        $read('334');
        $write(base64_encode($password));
        $read('235');

        $write("MAIL FROM: <{$username}>");
        $read('250');
        $write("RCPT TO: <{$to}>");
        $read('250');
        $write('DATA');
        $read('354');

        $headers = buildMimeHeaders($username, $fromName, $to, $toName, $subject, $replyTo, $replyToName);
        $payload = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($htmlBody)) . "\r\n.";
        $write($payload);
        $read('250');

        $write('QUIT');
    } finally {
        fclose($socket);
    }
}

function dispatchMail(array $config, string $to, string $toName, string $subject, string $htmlBody, ?string $replyTo = null, ?string $replyToName = null): void
{
    if (strtolower((string) ($config['transport'] ?? 'smtp')) === 'mail') {
        sendNativeMail($config, $to, $toName, $subject, $htmlBody, $replyTo, $replyToName);
        return;
    }

    sendSmtpMail($config, $to, $toName, $subject, $htmlBody, $replyTo, $replyToName);
}

try {
    $adminSubject = "[Web Moluá] {$subject} - {$name}";
    dispatchMail($config, $config['notification_email'], 'Administración Moluá', $adminSubject, $adminHtml, $email, $name);

    $visitorSubject = 'Hemos recibido tu consulta • Olivícola Moluá Lunlunta';
    dispatchMail($config, $email, $name, $visitorSubject, $visitorHtml, $config['notification_email'], 'Olivícola Moluá');

    echo json_encode([
        'success' => true,
        'message' => '¡Tu consulta ha sido enviada exitosamente! Recibirás una confirmación por correo.',
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    error_log('[Molua Mailer Error] ' . $e->getMessage());
    echo json_encode([
        'success' => false,
        'error' => 'No se pudo enviar el correo en este momento. Por favor contáctanos directamente vía WhatsApp.',
    ]);
}
