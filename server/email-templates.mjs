/**
 * Plantillas HTML compartidas para los correos de consulta de Olivícola Moluá.
 * Módulo ESM puro compatible directamente con Node.js y Vite/TypeScript.
 */

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Genera la plantilla HTML premium para el correo que recibe la administración de Moluá.
 */
export function buildAdminNotificationEmail(data) {
  const safePhoneRaw = data.phone || '';
  const cleanPhone = safePhoneRaw.replace(/[^0-9]/g, '');
  const waLink = `https://wa.me/${cleanPhone}?text=Hola%20${encodeURIComponent(data.name)}%2C%20nos%20comunicamos%20de%20Oliv%C3%ADcola%20Molu%C3%A1%20respecto%20a%20tu%20consulta%3A`;
  const formattedDate =
    data.createdAt || new Date().toLocaleString('es-AR', { timeZone: 'America/Argentina/Mendoza' });

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nueva Consulta • Olivícola Moluá</title>
</head>
<body style="margin:0; padding:24px; font-family:'Helvetica Neue', Arial, sans-serif; background-color:#F5F3EF; color:#1C1E1A; line-height:1.6;">
  <div style="max-width:640px; margin:0 auto; background-color:#FFFFFF; border-radius:20px; border:1px solid #D8D2C6; overflow:hidden; box-shadow:0 8px 30px rgba(20,23,18,0.06);">
    
    <!-- Encabezado de Terruño Moluá -->
    <div style="background-color:#141712; padding:36px 36px 30px; text-align:left; border-bottom:3px solid #C5A059;">
      <div style="display:inline-block; padding:4px 12px; border-radius:999px; background-color:rgba(197,160,89,0.18); border:1px solid rgba(197,160,89,0.4); color:#C5A059; font-size:11px; font-family:monospace; font-weight:bold; letter-spacing:1.5px; text-transform:uppercase; margin-bottom:14px;">
        SELLO IG MENDOZA • FINCA LUNLUNTA
      </div>
      <h1 style="margin:0; font-size:26px; font-family:Georgia, serif; font-weight:normal; color:#F8F7F3; letter-spacing:-0.5px;">
        Nueva Consulta Web Recibida
      </h1>
      <p style="margin:6px 0 0; font-size:13px; font-family:monospace; color:#9B907B;">
        [ FECHA: ${escapeHtml(formattedDate)} (HORA MENDOZA) ]
      </p>
    </div>

    <!-- Contenido Principal -->
    <div style="padding:32px 36px;">
      
      <!-- Ficha de Datos del Visitante -->
      <h2 style="font-size:14px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1.5px; color:#9B907B; margin:0 0 16px; border-bottom:1px solid #EFECE6; padding-bottom:8px;">
        [ DATOS DEL CONTACTO ]
      </h2>

      <table style="width:100%; border-collapse:collapse; margin-bottom:28px; font-size:15px;">
        <tr>
          <td style="padding:10px 0; color:#706E66; width:35%; font-family:monospace; font-size:13px; text-transform:uppercase;">Visitante:</td>
          <td style="padding:10px 0; font-weight:bold; color:#1C1E1A; font-size:16px;">${escapeHtml(data.name)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Correo:</td>
          <td style="padding:10px 0;">
            <a href="mailto:${escapeHtml(data.email)}" style="color:#525B44; text-decoration:none; font-weight:bold;">${escapeHtml(data.email)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Teléfono / WhatsApp:</td>
          <td style="padding:10px 0; font-weight:bold; color:#1C1E1A;">
            <a href="${waLink}" style="color:#047857; text-decoration:none; font-weight:bold;">${escapeHtml(safePhoneRaw)}</a>
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#706E66; font-family:monospace; font-size:13px; text-transform:uppercase;">Tipo de Consulta:</td>
          <td style="padding:10px 0;">
            <span style="display:inline-block; padding:4px 10px; background-color:#EFECE6; color:#1C1E1A; border-radius:6px; font-size:13px; font-weight:bold;">
              ${escapeHtml(data.subject)}
            </span>
          </td>
        </tr>
      </table>

      <!-- Mensaje o Consulta -->
      <h2 style="font-size:14px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1.5px; color:#9B907B; margin:0 0 12px; border-bottom:1px solid #EFECE6; padding-bottom:8px;">
        [ MENSAJE DEL VISITANTE ]
      </h2>

      <div style="background-color:#F8F7F3; border-left:4px solid #9B907B; padding:18px 22px; border-radius:10px; margin-bottom:30px;">
        <p style="margin:0; font-size:15px; color:#2E2F2B; font-style:italic; line-height:1.7; white-space:pre-wrap;">
          «${escapeHtml(data.message)}»
        </p>
      </div>

      <!-- Botones de Acción Rápida -->
      <div style="text-align:center; padding:10px 0 16px;">
        <a href="${waLink}" target="_blank" style="display:inline-block; margin:6px 8px; padding:13px 26px; background-color:#059669; color:#FFFFFF; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px; box-shadow:0 4px 12px rgba(5,150,105,0.25);">
          💬 Responder por WhatsApp
        </a>
        <a href="mailto:${escapeHtml(data.email)}?subject=Re:%20${encodeURIComponent(data.subject)}%20-%20Oliv%C3%ADcola%20Molu%C3%A1" style="display:inline-block; margin:6px 8px; padding:13px 26px; background-color:#141712; color:#F8F7F3; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px;">
          ✉️ Responder por Correo
        </a>
      </div>

    </div>

    <!-- Pie de Correo -->
    <div style="background-color:#EFECE6; padding:22px 36px; text-align:center; font-size:12px; font-family:monospace; color:#706E66; border-top:1px solid #D8D2C6;">
      <p style="margin:0 0 4px; font-weight:bold; color:#1C1E1A;">
        OLIVÍCOLA MOLUÁ • LUNLUNTA, MAIPÚ, MENDOZA
      </p>
      <p style="margin:0; font-size:11px;">
        Coordenadas: 33°01'S 68°49'W • La Falda 188 • Aceite de Oliva Virgen Extra
      </p>
    </div>

  </div>
</body>
</html>`;
}

/**
 * Genera la plantilla HTML de bienvenida y confirmación que se envía al visitante.
 */
export function buildVisitorConfirmationEmail(data) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hemos recibido tu consulta • Olivícola Moluá</title>
</head>
<body style="margin:0; padding:24px; font-family:'Helvetica Neue', Arial, sans-serif; background-color:#F5F3EF; color:#1C1E1A; line-height:1.6;">
  <div style="max-width:640px; margin:0 auto; background-color:#FFFFFF; border-radius:20px; border:1px solid #D8D2C6; overflow:hidden; box-shadow:0 8px 30px rgba(20,23,18,0.06);">
    
    <!-- Encabezado Editorial -->
    <div style="background-color:#141712; padding:36px 36px 30px; text-align:center; border-bottom:3px solid #C5A059;">
      <div style="color:#C5A059; font-size:12px; font-family:monospace; font-weight:bold; letter-spacing:2px; text-transform:uppercase; margin-bottom:10px;">
        OLIVÍCOLA MOLUÁ • LUNLUNTA, MENDOZA
      </div>
      <h1 style="margin:0; font-size:28px; font-family:Georgia, serif; font-weight:normal; color:#F8F7F3; letter-spacing:-0.5px;">
        Gracias por contactarte con nosotros.
      </h1>
      <p style="margin:8px 0 0; font-size:14px; color:#CBC7BE; font-light;">
        La calidad viva del terruño en cada gota.
      </p>
    </div>

    <!-- Contenido -->
    <div style="padding:32px 36px;">
      <p style="font-size:16px; color:#1C1E1A; margin-top:0;">
        Hola <strong>${escapeHtml(data.name)}</strong>,
      </p>
      
      <p style="font-size:15px; color:#4A4740; line-height:1.7;">
        Recibimos con mucho agrado tu consulta sobre <strong>«${escapeHtml(data.subject)}»</strong>. Nuestro equipo de finca (Vanina y Pablo) revisará tu mensaje y se pondrá en contacto contigo a la brevedad posible.
      </p>

      <!-- Resumen del mensaje -->
      <div style="background-color:#F8F7F3; border-left:4px solid #C5A059; padding:18px 22px; border-radius:10px; margin:24px 0;">
        <span style="display:block; font-family:monospace; font-size:11px; text-transform:uppercase; letter-spacing:1px; color:#9B907B; margin-bottom:6px; font-weight:bold;">
          COPIA DE TU CONSULTA ENVIADA:
        </span>
        <p style="margin:0; font-size:14px; color:#2E2F2B; font-style:italic; line-height:1.6;">
          «${escapeHtml(data.message)}»
        </p>
      </div>

      <!-- Información sobre Finca y Degustaciones -->
      <div style="background-color:#EFECE6; padding:20px 24px; border-radius:12px; margin-bottom:28px;">
        <h3 style="margin:0 0 8px; font-size:15px; font-family:Georgia, serif; color:#1C1E1A;">
          🌿 Finca & Almazara en Lunlunta
        </h3>
        <p style="margin:0 0 12px; font-size:13px; color:#595751; line-height:1.5;">
          Elaboramos partidas limitadas de Aceite de Oliva Virgen Extra de alta gama (Corte Único con sello IG Mendoza, Arauco y Nevadillo) y ofrecemos degustaciones guiadas personalizadas con reserva previa.
        </p>
        <p style="margin:0; font-size:13px; color:#1C1E1A; font-family:monospace;">
          📍 La Falda 188, Lunlunta, Maipú, Mendoza (a 25 min de la Ciudad).
        </p>
      </div>

      <!-- CTA WhatsApp -->
      <div style="text-align:center; padding:8px 0 16px;">
        <p style="margin:0 0 12px; font-size:13px; color:#706E66;">
          ¿Necesitás coordinar una visita hoy o una respuesta urgente?
        </p>
        <a href="https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20envi%C3%A9%20una%20consulta%20por%20la%20web%20a%20nombre%20de%20${encodeURIComponent(data.name)}" target="_blank" style="display:inline-block; padding:13px 28px; background-color:#059669; color:#FFFFFF; text-decoration:none; border-radius:999px; font-size:13px; font-family:monospace; font-weight:bold; text-transform:uppercase; letter-spacing:1px; box-shadow:0 4px 12px rgba(5,150,105,0.25);">
          💬 Chatear por WhatsApp Directo
        </a>
      </div>

    </div>

    <!-- Pie -->
    <div style="background-color:#EFECE6; padding:22px 36px; text-align:center; font-size:12px; font-family:monospace; color:#706E66; border-top:1px solid #D8D2C6;">
      <p style="margin:0 0 4px; font-weight:bold; color:#1C1E1A;">
        OLIVÍCOLA MOLUÁ • DESDE 2009
      </p>
      <p style="margin:0; font-size:11px;">
        www.aceitemolua.com.ar • info@aceitemolua.com.ar • Mendoza, Argentina
      </p>
    </div>

  </div>
</body>
</html>`;
}
