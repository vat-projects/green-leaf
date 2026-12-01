import type { Metadata } from 'next';

import { LOCALES, LOCALE_INFO, localePath, type Locale } from './i18n';

// Titles and descriptions of the old site (Yoast SEO). TranslatePress left them in English
// on /de/ and /it/ too, so every language uses the same text; only the URLs and og:locale differ.
type Entry = { title: string; description?: string; type?: 'website' | 'article'; image?: string };

const SEO: Record<string, Entry> = {
  '/': {
    title: 'Green Leaf | Seamless KYC & Beyond',
    description: "Green Leaf is a connecting chain between the client's business and specialists who will find the best solution for you! Contact us today!",
    type: 'website',
  },
  '/strategic-sourcing/': {
    title: 'Strategic Sourcing | Clarity Solutions',
    description: "Green Leaf is a connecting chain between the client's business and specialists who will find the best solution for you! Contact us today!",
  },
  '/getaquote/': { title: 'Get started | Clarity Solutions' },
  '/terms-and-conditions/': { title: 'Terms & Conditions - Green Leaf | Business software' },
  '/privacy-policy/': { title: 'Privacy Policy - Green Leaf | Business software' },
  '/cookie-policy/': { title: 'Cookie Policy - Green Leaf | Business software' },
};

const DEFAULT_IMAGE = { url: '/images/gl/og.png', width: 1024, height: 512 };

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://green-leaf.dev').replace(/\/$/, '');

/** Metadata of one page in one language, with hreflang links to the other two. */
export function pageMetadata(lang: Locale, path: string): Metadata {
  const e = SEO[path];
  if (!e) return {};
  const url = (l: Locale) => `${SITE_URL}${localePath(l, path)}`;
  return {
    title: { absolute: e.title },
    description: e.description,
    alternates: {
      canonical: url(lang),
      languages: { ...Object.fromEntries(LOCALES.map((l) => [LOCALE_INFO[l].htmlLang, url(l)])), 'x-default': url('en') },
    },
    openGraph: {
      title: e.title,
      description: e.description,
      url: url(lang),
      siteName: 'Green Leaf',
      locale: LOCALE_INFO[lang].ogLocale,
      type: e.type ?? 'article',
      images: [e.image ? { url: e.image } : DEFAULT_IMAGE],
    },
    twitter: { card: 'summary_large_image' },
  };
}
