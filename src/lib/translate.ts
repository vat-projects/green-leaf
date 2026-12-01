import de from '@/content/i18n/de.json';
import it from '@/content/i18n/it.json';
import type { Locale } from './i18n';

// Translations from the TranslatePress dictionaries of the old site, keyed by the English text.
// Strings that were never translated there stay English, exactly like on the old site.
// Server only: client components get just the strings they need through LangProvider (UI_STRINGS).
// The TranslatePress keys are the raw strings of the old pages: HTML entities (&#039;, &#8211;), line
// breaks from <br>, double spaces, typographic quotes and even a Cyrillic "с" in "traffiс".
// Keys and lookups are compared in a normalised form; translations only get their entities decoded.
const decode = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, '\u00a0');

function normalize(text: string): string {
  return decode(text)
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, '-')
    .replace(/…/g, '...')
    .replace(/с/g, 'c') // Cyrillic es
    .replace(/\s+/g, ' ')
    .trim();
}

// Exact keys first: some strings differ only by a line break and have different translations
// (e.g. the card title "What to choose: a website or \na landing page?" vs. the popup heading).
type Dictionary = { exact: Map<string, string>; normalized: Map<string, string> };

const dictionary = (entries: Record<string, string>): Dictionary => ({
  exact: new Map(Object.entries(entries).map(([k, v]) => [k.trim(), decode(v)])),
  normalized: new Map(Object.entries(entries).map(([k, v]) => [normalize(k), decode(v)])),
});

const DICTIONARIES: Record<Exclude<Locale, 'en'>, Dictionary> = { de: dictionary(de), it: dictionary(it) };

export function t(lang: Locale, text: string): string {
  if (lang === 'en') return text;
  const dict = DICTIONARIES[lang];
  return dict.exact.get(text.trim()) ?? dict.normalized.get(normalize(text)) ?? text;
}

/** Translator bound to one language: `const tr = translator(lang); tr('Home')`. */
export const translator = (lang: Locale) => (text: string) => t(lang, text);

/**
 * HTML copied from the old site (trusted) in one language: TranslatePress translated every text node
 * on its own, so each text node is looked up in the dictionary; tags and surrounding whitespace stay.
 */
export function translateHtml(lang: Locale, html: string): string {
  if (lang === 'en') return html;
  return html.replace(/>([^<]+)</g, (match, text: string) => {
    if (!text.trim()) return match;
    const lead = text.match(/^\s*/)?.[0] ?? '';
    const trail = text.match(/\s*$/)?.[0] ?? '';
    return `>${lead}${t(lang, text.trim())}${trail}<`;
  });
}

// Strings used by client components (header, cookie banner, forms, popups).
const UI_STRINGS = [
  'Home',
  'Strategic Sourcing',
  'Services',
  'FAQ',
  'Toolkit',
  'Contacts',
  'Cookie settings',
  "Cookies help us improve our website. By clicking 'Accept,' you agree to our use of cookies for functionality, analytics, and personalized content. Learn more in our",
  'Cookie Policy',
  'Decline',
  'Accept',
  'Name',
  'Email',
  'Corporate website (if applicable)',
  'Company name (if applicable)',
  'Website (if applicable)',
  'Short business description and Jurisdiction (if applicable)',
  'Send a message',
  'Submit',
  'Thank you for your message. It has been sent.',
  'One or more fields have an error. Please check and try again.',
  'There was an error trying to send your message. Please try again later.',
  'Please fill out this field.',
  'Please enter an email address.',
];

export function uiMessages(lang: Locale): Record<string, string> {
  return Object.fromEntries(UI_STRINGS.map((s) => [s, t(lang, s)]));
}
