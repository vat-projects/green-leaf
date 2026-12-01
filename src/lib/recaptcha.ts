import 'server-only';

// Server-side check of a reCAPTCHA v3 token (the old site used reCAPTCHA v3 through Contact Form 7).
// Enabled only when RECAPTCHA_SECRET_KEY is set; without it the forms rely on the honeypot alone.
const MIN_SCORE = 0.5; // Contact Form 7 default threshold

export const recaptchaEnabled = () => Boolean(process.env.RECAPTCHA_SECRET_KEY?.trim() && process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim());

export async function verifyRecaptcha(token: string, action: string, ip?: string): Promise<boolean> {
  if (!recaptchaEnabled()) return true;
  if (!token) return false;

  const body = new URLSearchParams({ secret: process.env.RECAPTCHA_SECRET_KEY!.trim(), response: token });
  if (ip) body.set('remoteip', ip);

  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', { method: 'POST', body, signal: AbortSignal.timeout(10000) });
    const data = (await res.json()) as { success?: boolean; score?: number; action?: string; 'error-codes'?: string[] };
    if (!data.success) {
      console.warn('[forms] reCAPTCHA rejected the token:', data['error-codes']?.join(', '));
      return false;
    }
    return (data.score ?? 0) >= MIN_SCORE && (!data.action || data.action === action);
  } catch (error) {
    // Google unreachable: let the message through rather than lose it (the honeypot still applies)
    console.error('[forms] reCAPTCHA check failed:', error instanceof Error ? error.message : error);
    return true;
  }
}
