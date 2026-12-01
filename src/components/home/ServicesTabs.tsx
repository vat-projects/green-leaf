'use client';

import { useId, useState } from 'react';

import styles from './ServicesTabs.module.scss';

// Webon "vertical tabs": titles on the left, the text of the active one in the panel on the right.
// On phones the text opens right under its title (accordion-like).
export default function ServicesTabs({ items }: { items: { title: string; text: string }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className={styles.tabs}>
      <ul className={styles.list} role="tablist" aria-orientation="vertical">
        {items.map((item, i) => (
          <li key={item.title} role="presentation">
            <button
              type="button"
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-p`}
              className={i === active ? styles.active : undefined}
              onClick={() => setActive(i)}
            >
              {item.title}
            </button>
            {i === active && (
              <p className={styles.inline} aria-hidden="true">
                {item.text}
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className={styles.panel} id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${active}`}>
        <p key={active} className={styles.text}>
          {items[active].text}
        </p>
      </div>
    </div>
  );
}
