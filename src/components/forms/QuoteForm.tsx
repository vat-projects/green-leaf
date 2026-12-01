'use client';

import { useT } from '@/components/i18n/LangProvider';
import Form, { SubmitButton } from './Form';
import { TextArea, TextField } from './fields';

// Get a quote. Old Contact Form 7 #9409 "Contact form - reaching out" (the old page itself only embedded
// a Typeform that no longer exists).
export default function QuoteForm() {
  const tr = useT();
  return (
    <Form type="quote">
      <TextField name="name" label={tr('Name')} autoComplete="name" required />
      <TextField name="email" type="email" label={tr('Email')} autoComplete="email" required />
      <TextField name="company" label={tr('Company name (if applicable)')} autoComplete="organization" />
      <TextField name="website" label={tr('Website (if applicable)')} autoComplete="url" />
      <TextArea name="message" label={tr('Short business description and Jurisdiction (if applicable)')} />
      <SubmitButton>{tr('Submit')}</SubmitButton>
    </Form>
  );
}
