/**
 * Microservicio Seguro de Envío de Correos - Olivícola Moluá
 * Usa Nodemailer con SMTP de Gmail (Google), diseñado para correr detrás de Nginx con PM2.
 * Ejecutar con: node server/mailer-service.mjs (o pm2 start ecosystem.config.cjs --env production)
 */

import fs from 'fs';
import http from 'http';
import path from 'path';
import nodemailer from 'nodemailer';
import { buildAdminNotificationEmail, buildVisitorConfirmationEmail } from './email-templates.mjs';
import { verifyTurnstileToken } from './turnstile.mjs';

function loadDotEnv() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const cleanLine = line.startsWith('export ') ? line.slice(7).trim() : line;
    const eqIndex = cleanLine.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = cleanLine.slice(0, eqIndex).trim();
    let value = cleanLine.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadDotEnv();

const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT) || 3001;
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT) || 465;
const SMTP_USER = (process.env.SMTP_USER || '').trim();
const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/^["']|["']$/g, '').replace(/\s+/g, '');
const NOTIFICATION_EMAIL = (process.env.NOTIFICATION_EMAIL || 'aceitemolua@gmail.com').trim();
const TURNSTILE_SECRET_KEY = (process.env.TURNSTILE_SECRET_KEY || '').trim();
const TRUST_PROXY = process.env.TRUST_PROXY !== 'false';

const MAX_BODY_BYTES = 32 * 1024;
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000;
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX) || 5;
const MAX_RATE_KEYS = 10000;

const defaultOrigins =
  process.env.NODE_ENV === 'production'
    ? ['https://aceitemolua.com.ar', 'https://www.aceitemolua.com.ar']
    : [
        'https://aceitemolua.com.ar',
        'https://www.aceitemolua.com.ar',
        'http://localhost:5173',
        'http://127.0.0.1:5173',
      ];

const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || defaultOrigins.join(','))
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
);

const rateLimitStore = new Map();

const cleanupTimer = setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimitStore.entries()) {
    if (now >= record.resetAt) {
      rateLimitStore.delete(ip);
    }
  }
}, 5 * 60 * 1000);
cleanupTimer.unref();

function getClientIp(req) {
  if (TRUST_PROXY) {
    const realIp = req.headers['x-real-ip'];
    if (typeof realIp === 'string' && realIp.trim()) {
      return realIp.trim();
    }
    const forwardedFor = req.headers['x-forwarded-for'];
    if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
      return forwardedFor.split(',')[0].trim();
    }
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);

  if (!existing || now >= existing.resetAt) {
    if (rateLimitStore.size >= MAX_RATE_KEYS) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey !== undefined) rateLimitStore.delete(oldestKey);
    }
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= RATE_LIMIT_MAX) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function sanitizeHeaderText(value) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    out += code < 0x20 || code === 0x7f ? ' ' : value[i];
  }
  return out.replace(/ {2,}/g, ' ').trim();
}

function sanitizeMessageText(value) {
  if (typeof value !== 'string') return '';
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    const keepWhitespace = code === 0x09 || code === 0x0a || code === 0x0d;
    if ((code >= 0x20 && code !== 0x7f) || keepWhitespace) {
      out += value[i];
    }
  }
  return out.trim();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validatePayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Formato de solicitud inválido.' };
  }

  const name = sanitizeHeaderText(raw.name);
  const email = sanitizeHeaderText(raw.email);
  const phone = sanitizeHeaderText(raw.phone);
  const subject = sanitizeHeaderText(raw.subject) || 'Consulta desde aceitemolua.com.ar';
  const message = sanitizeMessageText(raw.message);

  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: 'El nombre debe tener entre 2 y 120 caracteres.' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return { ok: false, error: 'El correo electrónico proporcionado no es válido.' };
  }
  if (phone.length > 40) {
    return { ok: false, error: 'El teléfono excede la longitud máxima permitida.' };
  }
  if (subject.length > 160) {
    return { ok: false, error: 'El asunto excede la longitud máxima permitida.' };
  }
  if (message.length < 3 || message.length > 4000) {
    return { ok: false, error: 'El mensaje debe tener entre 3 y 4000 caracteres.' };
  }

  return { ok: true, data: { name, email, phone, subject, message } };
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const contentLength = Number(req.headers['content-length'] || 0);
    if (contentLength > MAX_BODY_BYTES) {
      req.pause();
      reject(Object.assign(new Error('Payload demasiado grande'), { statusCode: 413 }));
      return;
    }

    const chunks = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk) => {
      if (settled) return;
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        req.pause();
        reject(Object.assign(new Error('Payload demasiado grande'), { statusCode: 413 }));
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const text = Buffer.concat(chunks).toString('utf-8');
        resolve(JSON.parse(text));
      } catch {
        reject(Object.assign(new Error('Cuerpo JSON inválido'), { statusCode: 400 }));
      }
    });

    req.on('error', (err) => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

function sendJson(res, statusCode, body, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(body));
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true;

  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
    return true;
  }

  return false;
}

const server = http.createServer(async (req, res) => {
  const reqPath = (req.url || '/').split('?')[0];

  if (req.method === 'GET' && reqPath === '/health') {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (!applyCors(req, res)) {
    sendJson(res, 403, { success: false, error: 'Origen no autorizado.' });
    return;
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'no-store',
    });
    res.end();
    return;
  }

  if (req.method === 'POST' && (reqPath === '/api/send-email' || reqPath === '/')) {
    const contentType = req.headers['content-type'] || '';
    if (!contentType.toLowerCase().includes('application/json')) {
      sendJson(res, 415, { success: false, error: 'Content-Type debe ser application/json.' });
      return;
    }

    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      sendJson(
        res,
        429,
        {
          success: false,
          error: 'Demasiadas consultas en poco tiempo. Por favor intentá nuevamente en unos minutos.',
        },
        { 'Retry-After': String(rate.retryAfterSec) }
      );
      return;
    }

    let rawBody;
    try {
      rawBody = await readJsonBody(req);
    } catch (err) {
      const status = err && typeof err === 'object' && 'statusCode' in err ? err.statusCode : 400;
      const msg =
        status === 413
          ? 'La solicitud supera el tamaño máximo permitido.'
          : 'Cuerpo de solicitud JSON inválido.';
      sendJson(
        res,
        status,
        { success: false, error: msg },
        status === 413 ? { Connection: 'close' } : {}
      );
      if (status === 413) {
        res.on('finish', () => req.destroy());
      }
      return;
    }

    const validation = validatePayload(rawBody);
    if (!validation.ok) {
      sendJson(res, 400, { success: false, error: validation.error });
      return;
    }

    const turnstileCheck = await verifyTurnstileToken({
      secretKey: TURNSTILE_SECRET_KEY,
      token: rawBody?.turnstileToken,
      remoteIp: clientIp,
    });
    if (!turnstileCheck.ok) {
      sendJson(res, turnstileCheck.status, { success: false, error: turnstileCheck.error });
      return;
    }

    const data = validation.data;

    try {
      if (!SMTP_USER || !SMTP_PASS) {
        console.warn('[MailerService] Modo simulación: faltan SMTP_USER o SMTP_PASS en entorno.');
        sendJson(res, 200, {
          success: true,
          simulated: true,
          message: 'Consulta registrada (Modo simulación: defina SMTP_USER y SMTP_PASS para despacho real).',
        });
        return;
      }

      const adminHtml = buildAdminNotificationEmail(data);
      const visitorHtml = buildVisitorConfirmationEmail(data);

      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: SMTP_PORT === 465,
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });

      // 1. Notificación a administración
      await transporter.sendMail({
        from: `"Olivícola Moluá Web" <${SMTP_USER}>`,
        to: NOTIFICATION_EMAIL,
        replyTo: `"${data.name.replace(/"/g, '')}" <${data.email}>`,
        subject: `[Web Moluá] ${data.subject} - ${data.name}`,
        html: adminHtml,
      });

      // 2. Confirmación al visitante
      await transporter.sendMail({
        from: `"Olivícola Moluá" <${SMTP_USER}>`,
        to: data.email,
        replyTo: NOTIFICATION_EMAIL,
        subject: 'Hemos recibido tu consulta • Olivícola Moluá Lunlunta',
        html: visitorHtml,
      });

      console.log(`[MailerService] Correos enviados con éxito (consulta: ${data.subject})`);

      sendJson(res, 200, {
        success: true,
        message: '¡Tu consulta ha sido enviada exitosamente! Recibirás una confirmación por correo.',
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      console.error('[MailerService Error]', errorMsg);
      sendJson(res, 500, {
        success: false,
        error: 'No se pudo enviar el correo en este momento. Por favor contáctanos vía WhatsApp.',
      });
    }
    return;
  }

  sendJson(res, 404, { success: false, error: 'Ruta no encontrada.' });
});

server.listen(PORT, HOST, () => {
  console.log(`[MailerService Moluá] Escuchando en http://${HOST}:${PORT}`);
});

function shutdown(signal) {
  console.log(`[MailerService Moluá] Recibido ${signal}, cerrando servidor...`);
  clearInterval(cleanupTimer);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
