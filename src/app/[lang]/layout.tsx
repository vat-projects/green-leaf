import type { Metadata } from 'next';
import { DM_Sans, Montserrat, Roboto } from 'next/font/google';
import { notFound } from 'next/navigation';

import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { LangProvider } from '@/components/i18n/LangProvider';
import CookieBanner from '@/components/ui/CookieBanner';
import { LOCALES, LOCALE_INFO, isLocale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/seo';
import { uiMessages } from '@/lib/translate';
import './globals.scss';

// Fonts of the old site (Webon theme + Elementor kit)
const dmSans = DM_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-dm-sans', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-montserrat', display: 'swap' });
const roboto = Roboto({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-roboto', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Green Leaf | Seamless KYC & Beyond', template: '%s' },
};

// All three languages are built as static pages
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const dynamicParams = false;

export default async function RootLayout({ children, params }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={LOCALE_INFO[lang].htmlLang} className={`${dmSans.variable} ${montserrat.variable} ${roboto.variable}`}>
      <body>
        <LangProvider lang={lang} messages={uiMessages(lang)}>
          <Header />
          <main id="main">{children}</main>
          <Footer lang={lang} />
          <CookieBanner />
        </LangProvider>
      </body>
    </html>
  );
}
