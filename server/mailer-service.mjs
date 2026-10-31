/**
 * Microservicio Autónomo de Envío de Correos - Olivícola Moluá
 * Usa Nodemailer con SMTP de Gmail (Google)
 * Ejecutar con: node server/mailer-service.mjs
 */

import http from 'http';
import nodemailer from 'nodemailer';
import { buildAdminNotificationEmail, buildVisitorConfirmationEmail } from '../src/services/emailTemplates.js';

const PORT = process.env.PORT || 3001;
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT) || 465;
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = (process.env.SMTP_PASS || '').replace(/^["']|["']$/g, '').trim();
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'info@aceitemolua.com.ar';

const server = http.createServer(async (req, res) => {
  // Configuración de CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.method === 'POST' && (req.url === '/api/send-email' || req.url === '/')) {
    try {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      const data = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
      const { name, email, phone, subject, message } = data;

      if (!name || !email || !message) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Faltan campos requeridos: nombre, correo o mensaje.' }));
        return;
      }

      const adminHtml = buildAdminNotificationEmail(data);
      const visitorHtml = buildVisitorConfirmationEmail(data);

      if (!SMTP_USER || !SMTP_PASS) {
        console.log('[MailerService] Modo simulación (sin credenciales SMTP en entorno):', { name, email, subject });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          simulated: true,
          message: 'Consulta registrada (Modo simulación: defina SMTP_USER y SMTP_PASS para despacho real).'
        }));
        return;
      }

      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: SMTP_PORT,
        secure: SMTP_PORT === 465,
        auth: {
          user: SMTP_USER,
          pass: SMTP_PASS,
        },
      });

      // 1. Notificación a administración
      await transporter.sendMail({
        from: `"Olivícola Moluá Web" <${SMTP_USER}>`,
        to: NOTIFICATION_EMAIL,
        replyTo: `"${name}" <${email}>`,
        subject: `[Web Moluá] ${subject || 'Nueva Consulta'} - ${name}`,
        html: adminHtml,
      });

      // 2. Confirmación al visitante
      await transporter.sendMail({
        from: `"Olivícola Moluá" <${SMTP_USER}>`,
        to: email,
        replyTo: NOTIFICATION_EMAIL,
        subject: `Hemos recibido tu consulta • Olivícola Moluá Lunlunta`,
        html: visitorHtml,
      });

      console.log(`[MailerService] Correos enviados con éxito a ${NOTIFICATION_EMAIL} y ${email}`);

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        success: true,
        message: '¡Tu consulta ha sido enviada exitosamente! Recibirás una confirmación por correo.'
      }));
    } catch (err) {
      console.error('[MailerService Error]', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: 'No se pudo enviar el correo en este momento. Por favor contáctanos vía WhatsApp.' }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

server.listen(PORT, () => {
  console.log(`[MailerService Moluá] Escuchando en el puerto ${PORT}...`);
});
