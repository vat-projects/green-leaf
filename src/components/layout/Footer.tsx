import Image from 'next/image';
import Link from 'next/link';

import { LINKEDIN } from '@/components/layout/Header';
import { localePath, type Locale } from '@/lib/i18n';
import { t } from '@/lib/translate';
import styles from './Footer.module.scss';

const LEGAL = [
  { href: '/terms-and-conditions/', label: 'Terms & Conditions' },
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/cookie-policy/', label: 'Cookie Policy' },
];

export const EMAIL = 'go@green-leaf.dev';

// Footer of the old site (Elementor footer template): logo, email, address, LinkedIn; legal menu and copyright.
export default function Footer({ lang }: { lang: Locale }) {
  const tr = (text: string) => t(lang, text);

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link href={localePath(lang, '/')} aria-label="Green Leaf, home" className={styles.logo}>
          <Image src="/images/gl/logo.png" alt="Green Leaf" width={2232} height={569} sizes="165px" />
        </Link>
        <p className={styles.item}>
          <Image src="/images/gl/mail.png" alt="" width={20} height={15} />
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p className={styles.item}>
          <Image src="/images/gl/map-pin.png" alt="" width={17} height={20} />
          <span>{tr('1 Kings Avenue, London, England, N21 3NA')}</span>
        </p>
        <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={styles.linkedin}>
          <Image src="/images/gl/linkedin.svg" alt="" width={22} height={22} unoptimized />
        </a>
      </div>

      <div className={styles.bottom}>
        <nav aria-label="Legal">
          <ul>
            {LEGAL.map((item) => (
              <li key={item.href}>
                <Link href={localePath(lang, item.href)}>{tr(item.label)}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className={styles.copy}>{tr('Green Leaf Environment Limited. All Rights Reserved. © 2025')}</p>
      </div>
    </footer>
  );
}
