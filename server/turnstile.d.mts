export interface VerifyTurnstileParams {
  secretKey?: string;
  token?: unknown;
  remoteIp?: string;
}

export type VerifyTurnstileResult =
  | { ok: true; skipped: boolean }
  | { ok: false; status: number; error: string };

export function verifyTurnstileToken(params: VerifyTurnstileParams): Promise<VerifyTurnstileResult>;
