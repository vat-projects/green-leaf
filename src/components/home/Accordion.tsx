'use client';

import { useId, useState, type ReactNode } from 'react';

import styles from './Accordion.module.scss';

// Webon accordion ("simple" layout, numbered): one item open at a time, the first one open.
export default function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <div className={styles.accordion}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <h4 className={styles.title}>
              <button type="button" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.q}>{item.q}</span>
                <svg className={styles.mark} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M0 8.5h16" stroke="currentColor" />
                  <path className={styles.vertical} d="M8.5 0v16" stroke="currentColor" />
                </svg>
              </button>
            </h4>
            <div className={styles.content} id={`${id}-${i}`} role="region" hidden={!isOpen}>
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
