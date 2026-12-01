'use client';

import { useId } from 'react';

import { useT } from '@/components/i18n/LangProvider';
import { useFieldError } from './Form';
import styles from './forms.module.scss';

function Error({ id, message }: { id: string; message?: string }) {
  const tr = useT();
  return message ? (
    <span id={id} className={styles.error}>
      {tr(message)}
    </span>
  ) : null;
}

// Contact Form 7 fields of the old site: placeholder only, underlined.
export function TextField({
  name,
  label,
  type = 'text',
  required,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: 'text' | 'email';
  required?: boolean;
  autoComplete?: string;
}) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        aria-required={required || undefined}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-e` : undefined}
        className={styles.input}
      />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}

export function TextArea({ name, label }: { name: string; label: string }) {
  const id = useId();
  const error = useFieldError(name);
  return (
    <div className={styles.field}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <textarea id={id} name={name} rows={1} placeholder={label} aria-invalid={!!error} className={`${styles.input} ${styles.textarea}`} />
      <Error id={`${id}-e`} message={error} />
    </div>
  );
}
