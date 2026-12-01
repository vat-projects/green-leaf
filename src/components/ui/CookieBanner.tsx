'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';

import { useLang, useT } from '@/components/i18n/LangProvider';
import { localePath } from '@/lib/i18n';
import styles from './CookieBanner.module.scss';

// "Simple Cookie Consent" banner of the old site: the choice is kept in the scc_consent cookie for 180 days.
// The site loads no tracking scripts, so the choice only hides the banner.
const COOKIE = 'scc_consent';

export default function CookieBanner() {
  const lang = useLang();
  const tr = useT();
  const [chosen, setChosen] = useState(false);
  // the pages are static: the cookie is read in the browser only (the server renders no banner)
  const decided = useSyncExternalStore(
    () => () => {},
    () => document.cookie.split('; ').some((c) => c === `${COOKIE}=accepted` || c === `${COOKIE}=declined`),
    () => true,
  );

  const choose = (value: 'accepted' | 'declined') => {
    document.cookie = `${COOKIE}=${value}; max-age=${180 * 24 * 60 * 60}; path=/; SameSite=Lax`;
    setChosen(true);
  };

  if (decided || chosen) return null;

  return (
    <div className={styles.banner} role="dialog" aria-label={tr('Cookie settings')}>
      <p className={styles.title}>{tr('Cookie settings')}</p>
      <p className={styles.text}>
        {tr("Cookies help us improve our website. By clicking 'Accept,' you agree to our use of cookies for functionality, analytics, and personalized content. Learn more in our")}{' '}
        <Link href={localePath(lang, '/cookie-policy/')}>{tr('Cookie Policy')}</Link>.
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.btn} onClick={() => choose('declined')}>
          {tr('Decline')}
        </button>
        <button type="button" className={`${styles.btn} ${styles.accept}`} onClick={() => choose('accepted')}>
          {tr('Accept')}
        </button>
      </div>
    </div>
  );
}
