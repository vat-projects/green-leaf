import { Poppins } from 'next/font/google';

import type { Locale } from '@/lib/i18n';
import { legalHtml, type LegalSlug } from '@/lib/legal';
import styles from './LegalPage.module.scss';

// the legal texts of the old site were set in Poppins (theme default for plain text editors)
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '700', '900'], display: 'swap' });

// Terms / Privacy / Cookie policy: white page with the text only (no title band on the old site).
export default function LegalPage({ slug, lang }: { slug: LegalSlug; lang: Locale }) {
  return (
    <section className={`${styles.page} ${poppins.className}`}>
      {/* HTML from src/content/legal (copied from the old site, trusted) */}
      <div className={styles.text} dangerouslySetInnerHTML={{ __html: legalHtml(slug, lang) }} />
    </section>
  );
}
