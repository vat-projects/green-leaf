import ContactForm from '@/components/forms/ContactForm';
import QuoteForm from '@/components/forms/QuoteForm';
import type { Locale } from '@/lib/i18n';
import { t } from '@/lib/translate';
import styles from './ContactSection.module.scss';

// "Contact us — Fill out the form" block at the bottom of the home and Strategic Sourcing pages;
// the Get a quote page uses the same layout with the longer quote form.
export default function ContactSection({ lang, quote = false }: { lang: Locale; quote?: boolean }) {
  return (
    <section id={quote ? undefined : 'contacts'} className={styles.contacts}>
      <div className={styles.left}>
        <p className={styles.eyebrow}>{t(lang, 'contact us')}</p>
        <p className={styles.title}>{t(lang, 'Fill out the form, and we will contact you as soon as possible')}</p>
      </div>
      <div className={styles.form}>
        {quote ? <QuoteForm /> : <ContactForm />}
      </div>
    </section>
  );
}
