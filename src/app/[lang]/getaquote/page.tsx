import ContactSection from '@/components/sections/ContactSection';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { t } from '@/lib/translate';
import styles from './quote.module.scss';

export async function generateMetadata({ params }: PageProps<'/[lang]/getaquote'>) {
  const { lang } = await params;
  return pageMetadata(lang as Locale, '/getaquote/');
}

// Get a quote. The old page only embedded a Typeform that no longer exists; agreed with the client to
// use the site's own "reaching out" form (Contact Form 7 #9409) in the site design instead.
export default async function QuotePage({ params }: PageProps<'/[lang]/getaquote'>) {
  const { lang: l } = await params;
  const lang = l as Locale;

  return (
    <>
      <section className={styles.hero}>
        <h1 className={styles.title}>{t(lang, 'Get a quote')}</h1>
      </section>
      <ContactSection lang={lang} quote />
    </>
  );
}
