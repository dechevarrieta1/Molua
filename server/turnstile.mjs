/**
 * Verificación server-side de tokens de Cloudflare Turnstile.
 */

const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Valida un token de Turnstile contra la API siteverify de Cloudflare.
 */
export async function verifyTurnstileToken({ secretKey, token, remoteIp }) {
  const cleanSecret = typeof secretKey === 'string' ? secretKey.trim() : '';
  if (!cleanSecret) {
    return { ok: true, skipped: true };
  }

  const cleanToken = typeof token === 'string' ? token.trim() : '';
  if (!cleanToken || cleanToken.length > 4096) {
    return {
      ok: false,
      status: 400,
      error: 'Completá la verificación de seguridad antes de enviar el formulario.',
    };
  }

  try {
    const params = new URLSearchParams({
      secret: cleanSecret,
      response: cleanToken,
    });

    if (remoteIp && remoteIp !== 'unknown') {
      params.set('remoteip', remoteIp);
    }

    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error('[Turnstile] HTTP error al validar:', response.status);
      return {
        ok: false,
        status: 502,
        error: 'No se pudo validar la verificación de seguridad. Intentá nuevamente.',
      };
    }

    const result = await response.json();
    if (!result || result.success !== true) {
      console.warn('[Turnstile] Verificación rechazada:', result?.['error-codes'] || 'unknown');
      return {
        ok: false,
        status: 403,
        error: 'La verificación de seguridad expiró o no es válida. Intentá nuevamente.',
      };
    }

    return { ok: true, skipped: false };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[Turnstile] Error de red al validar:', msg);
    return {
      ok: false,
      status: 502,
      error: 'No se pudo conectar con el servicio de verificación. Intentá nuevamente.',
    };
  }
}
