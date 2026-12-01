'use client';

// reCAPTCHA v3 in the browser: the script is loaded once (with the "protected by reCAPTCHA" badge,
// as on the old site) and a token is requested on submit. No site key -> no reCAPTCHA.
export const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() ?? '';

type Grecaptcha = { ready: (cb: () => void) => void; execute: (key: string, opts: { action: string }) => Promise<string> };
declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

let loading: Promise<Grecaptcha | null> | null = null;

export function loadRecaptcha(): Promise<Grecaptcha | null> {
  if (!SITE_KEY) return Promise.resolve(null);
  loading ??= new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`;
    script.async = true;
    script.onload = () => window.grecaptcha?.ready(() => resolve(window.grecaptcha ?? null));
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });
  return loading;
}

/** Token for one submit; empty string if reCAPTCHA is off or could not load. */
export async function recaptchaToken(action: string): Promise<string> {
  const g = await loadRecaptcha();
  if (!g) return '';
  try {
    return await g.execute(SITE_KEY, { action });
  } catch {
    return '';
  }
}
