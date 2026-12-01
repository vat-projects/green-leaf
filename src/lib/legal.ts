import 'server-only';

import fs from 'node:fs';
import path from 'node:path';

import type { Locale } from './i18n';
import { translateHtml } from './translate';

export type LegalSlug = 'terms-and-conditions' | 'privacy-policy' | 'cookie-policy';

/**
 * Text of a legal page: HTML copied from the old site (src/content/legal/<slug>.html, trusted).
 * TranslatePress translated every text node on its own, so each text node is looked up in the
 * dictionary; tags and whitespace around the text stay as they are.
 */
export function legalHtml(slug: LegalSlug, lang: Locale): string {
  const html = fs.readFileSync(path.join(process.cwd(), 'src/content/legal', `${slug}.html`), 'utf8');
  return translateHtml(lang, html);
}
