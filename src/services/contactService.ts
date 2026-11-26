export interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  turnstileToken?: string;
}

export const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY || '').trim();

export interface ContactResponse {
  success: boolean;
  message?: string;
  error?: string;
  simulated?: boolean;
}

export async function sendContactInquiry(payload: ContactPayload): Promise<ContactResponse> {
  const endpoints = ['/api/send-email', '/api/send-email.php'];

  let lastError: string = 'No se pudo establecer conexión con el servidor de correo.';

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const data: ContactResponse = await response.json();
        if (response.ok && data.success) {
          return data;
        } else if (data.error) {
          throw new Error(data.error);
        }
      }

      if (response.status === 404) {
        continue;
      }

      throw new Error(`Error en el servidor de correo (Código HTTP ${response.status}).`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        lastError = err.message;
      }
    }
  }

  throw new Error(lastError);
}
