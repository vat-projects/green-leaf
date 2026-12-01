// Language helpers that are safe for client components (no dictionaries here, see lib/translate.ts).
// Languages of the old site (TranslatePress): English at /, German at /de/, Italian at /it/.
export const LOCALES = ['en', 'de', 'it'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Labels and flags as in the TranslatePress switcher of the old site (English names in every language).
export const LOCALE_INFO: Record<Locale, { label: string; flag: string; htmlLang: string; ogLocale: string }> = {
  en: { label: 'English', flag: '/images/gl/flags/gb.png', htmlLang: 'en-US', ogLocale: 'en_US' },
  de: { label: 'German', flag: '/images/gl/flags/de.svg', htmlLang: 'de-DE', ogLocale: 'de_DE' },
  it: { label: 'Italian', flag: '/images/gl/flags/it.svg', htmlLang: 'it-IT', ogLocale: 'it_IT' },
};

export const isLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

// TranslatePress translated the slugs of these pages; the app folders use the English ones.
export const SLUGS: Record<string, Partial<Record<Locale, string>>> = {
  '/strategic-sourcing/': { de: '/strategische-beschaffung/', it: '/sourcing-strategico/' },
  '/terms-and-conditions/': { de: '/allgemeine-geschaftsbedingungen/', it: '/termini-e-condizioni/' },
  '/privacy-policy/': { de: '/datenschutzrichtlinie/', it: '/politica-sulla-privacy/' },
  '/cookie-policy/': { de: '/cookie-richtlinie/', it: '/politica-sui-cookie/' },
};

/** "/strategic-sourcing/" -> "/de/strategische-beschaffung/" for German; English stays unprefixed. Keeps a #hash. */
export function localePath(lang: Locale, path: string): string {
  const [base, hash] = path.split('#');
  const slug = SLUGS[base]?.[lang] ?? base;
  const url = lang === DEFAULT_LOCALE ? slug : `/${lang}${slug}`;
  return hash ? `${url}#${hash}` : url;
}

/** Strip the language prefix, map translated slugs back to English and normalise the trailing slash. */
export function unlocalizedPath(pathname: string): string {
  const m = pathname.match(/^\/(en|de|it)(\/.*)?$/);
  let path = m ? m[2] || '/' : pathname;
  if (!path.endsWith('/')) path = `${path}/`;
  for (const [en, translated] of Object.entries(SLUGS)) {
    if (Object.values(translated).includes(path)) return en;
  }
  return path;
}
