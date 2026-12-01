import { NextResponse, type NextRequest } from 'next/server';

import { SLUGS } from '@/lib/i18n';

// URLs of the old site: English without a prefix, German and Italian with one (/de/, /it/) and with
// translated slugs (/de/strategische-beschaffung/). Pages live under app/[lang]/<english-slug>, so:
// - unprefixed English URLs are rewritten to /en/...; /en/... redirects to the unprefixed URL;
// - translated slugs are rewritten to the English folder; English slugs under /de/ and /it/ redirect
//   to the translated ones (as TranslatePress did).
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    url.pathname = pathname.slice(3) || '/';
    return NextResponse.redirect(url, 308);
  }

  const m = pathname.match(/^\/(de|it)(\/.*)?$/);
  if (m) {
    const lang = m[1] as 'de' | 'it';
    const rest = (m[2] || '/').replace(/\/?$/, '/');
    for (const [en, translated] of Object.entries(SLUGS)) {
      if (rest === translated[lang]) {
        url.pathname = `/${lang}${en}`;
        return NextResponse.rewrite(url);
      }
      if (rest === en && translated[lang]) {
        url.pathname = `/${lang}${translated[lang]}`;
        return NextResponse.redirect(url, 308);
      }
    }
    return NextResponse.next();
  }

  url.pathname = `/en${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // everything except API routes, Next internals, metadata routes and static files
  matcher: ['/((?!api|_next|images|favicon|icon|apple-icon|opengraph-image|robots\\.txt|sitemap\\.xml|.*\\.[a-zA-Z0-9]+$).*)'],
};
