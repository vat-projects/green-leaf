'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { useLang, useT } from '@/components/i18n/LangProvider';
import { LOCALES, LOCALE_INFO, localePath, unlocalizedPath, type Locale } from '@/lib/i18n';
import styles from './Header.module.scss';

// Menu of the old site: two pages and anchors to the home sections.
export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/strategic-sourcing/', label: 'Strategic Sourcing' },
  { href: '/#services', label: 'Services' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#toolkit', label: 'Toolkit' },
  { href: '/#contacts', label: 'Contacts' },
];

export const LINKEDIN = 'https://www.linkedin.com/company/green-leaf-dev/';

function Flag({ lang }: { lang: Locale }) {
  return <Image src={LOCALE_INFO[lang].flag} alt="" width={16} height={16} unoptimized className={styles.flag} />;
}

export default function Header() {
  const lang = useLang();
  const tr = useT();
  const path = unlocalizedPath(usePathname());
  const [open, setOpen] = useState(false);
  const [langsOpen, setLangsOpen] = useState(false);
  const others = LOCALES.filter((l) => l !== lang);

  const close = () => {
    setOpen(false);
    setLangsOpen(false);
  };

  return (
    <header className={`${styles.header} ${open ? styles.open : ''}`}>
      <div className={styles.inner}>
        <Link href={localePath(lang, '/')} className={styles.logo} aria-label="Green Leaf, home" onClick={close}>
          <Image src="/images/gl/logo.png" alt="Green Leaf" width={2232} height={569} loading="eager" sizes="(max-width: 1024px) 291px, 145px" />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={localePath(lang, item.href)}
                  aria-current={item.href === path ? 'page' : undefined}
                  onClick={close}
                >
                  {tr(item.label)}
                </Link>
              </li>
            ))}
            <li className={`${styles.langs} ${langsOpen ? styles.langsOpen : ''}`}>
              <button type="button" className={styles.current} aria-expanded={langsOpen} onClick={() => setLangsOpen((v) => !v)}>
                <Flag lang={lang} />
                {LOCALE_INFO[lang].label}
                <svg className={styles.arrow} width="8" height="13" viewBox="0 0 8 13" aria-hidden="true">
                  <path d="M1 1l5.5 5.5L1 12" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
              <ul className={styles.langList}>
                {others.map((l) => (
                  <li key={l}>
                    <a href={localePath(l, path)} hrefLang={LOCALE_INFO[l].htmlLang} lang={LOCALE_INFO[l].htmlLang}>
                      <Flag lang={l} />
                      {LOCALE_INFO[l].label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={styles.linkedin} aria-label="LinkedIn">
                <Image src="/images/gl/linkedin.svg" alt="" width={18} height={18} unoptimized />
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 1l18 18M19 1L1 19" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          ) : (
            <svg width="40" height="14" viewBox="0 0 40 14" aria-hidden="true">
              <path d="M0 1h40M8 7h32M0 13h40" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
