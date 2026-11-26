import { loadEnv, type Plugin } from 'vite';
import * as fs from 'fs';
import * as path from 'path';
import * as nodemailer from 'nodemailer';
import { buildAdminNotificationEmail, buildVisitorConfirmationEmail, type InquiryEmailData } from '../services/emailTemplates.ts';
import { verifyTurnstileToken } from '../../server/turnstile.mjs';

export function emailDevPlugin(): Plugin {
  return {
    name: 'molua-email-dev-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (req.method === 'POST' && (url === '/api/send-email' || url === '/api/send-email.php')) {
          try {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
              chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
            }
            const bodyStr = Buffer.concat(chunks).toString('utf-8');
            let data: InquiryEmailData & { turnstileToken?: string };

            try {
              data = JSON.parse(bodyStr);
            } catch {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Cuerpo de solicitud JSON inválido.' }));
              return;
            }

            const { name, email, subject, message, turnstileToken } = data;

            if (!name || !email || !message) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Faltan campos obligatorios: nombre, correo o mensaje.' }));
              return;
            }

            const adminHtml = buildAdminNotificationEmail(data);
            const visitorHtml = buildVisitorConfirmationEmail(data);

            const env = loadEnv(server.config.mode, process.cwd(), '');
            const turnstileSecret = (process.env.TURNSTILE_SECRET_KEY || env.TURNSTILE_SECRET_KEY || '').trim();
            const turnstileCheck = await verifyTurnstileToken({
              secretKey: turnstileSecret,
              token: turnstileToken,
            });
            if (!turnstileCheck.ok) {
              res.statusCode = 'status' in turnstileCheck ? turnstileCheck.status : 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: false,
                  error: 'error' in turnstileCheck ? turnstileCheck.error : 'Verificación de seguridad fallida.',
                })
              );
              return;
            }

            const smtpHost = process.env.SMTP_HOST || env.SMTP_HOST || 'smtp.gmail.com';
            const smtpPort = Number(process.env.SMTP_PORT || env.SMTP_PORT) || 465;
            const smtpUser = (process.env.SMTP_USER || env.SMTP_USER || '').trim();
            const smtpPass = (process.env.SMTP_PASS || env.SMTP_PASS || '').replace(/^["']|["']$/g, '').replace(/\s+/g, '');
            const notificationEmail = (process.env.NOTIFICATION_EMAIL || env.NOTIFICATION_EMAIL || 'aceitemolua@gmail.com').trim();

            const previewDir = path.resolve(process.cwd(), '.vite/emails');
            if (!fs.existsSync(previewDir)) {
              fs.mkdirSync(previewDir, { recursive: true });
            }

            const timestamp = Date.now();
            fs.writeFileSync(path.join(previewDir, `inquiry-${timestamp}-admin.html`), adminHtml, 'utf-8');
            fs.writeFileSync(path.join(previewDir, `inquiry-${timestamp}-visitor.html`), visitorHtml, 'utf-8');

            if (smtpHost && smtpUser && smtpPass) {
              const transporter = nodemailer.createTransport({
                host: smtpHost,
                port: smtpPort,
                secure: smtpPort === 465,
                auth: {
                  user: smtpUser,
                  pass: smtpPass,
                },
              });

              await transporter.sendMail({
                from: `"Olivícola Moluá Web" <${smtpUser}>`,
                to: notificationEmail,
                replyTo: `"${name}" <${email}>`,
                subject: `[Web Moluá] ${subject || 'Nueva Consulta'} - ${name}`,
                html: adminHtml,
              });

              await transporter.sendMail({
                from: `"Olivícola Moluá" <${smtpUser}>`,
                to: email,
                replyTo: notificationEmail,
                subject: `Hemos recibido tu consulta • Olivícola Moluá Lunlunta`,
                html: visitorHtml,
              });

              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                message: '¡Tu consulta ha sido enviada exitosamente! Recibirás una confirmación por correo.',
              }));
              return;
            } else {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({
                success: true,
                simulated: true,
                message: 'Consulta registrada correctamente. (Modo desarrollo: previsualización guardada en .vite/emails).',
              }));
              return;
            }
          } catch (err: unknown) {
            const errorMsg = err instanceof Error ? err.message : String(err);
            console.error('[EmailService Error]', errorMsg);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ success: false, error: `Error en el servicio de correo: ${errorMsg}` }));
            return;
          }
        }
        next();
      });
    },
  };
}
