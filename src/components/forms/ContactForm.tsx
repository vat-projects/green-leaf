'use client';

import { useT } from '@/components/i18n/LangProvider';
import Form, { SubmitButton } from './Form';
import { TextArea, TextField } from './fields';

// "Fill out the form, and we will contact you" (home, Strategic Sourcing). Old Contact Form 7 #3176.
export default function ContactForm() {
  const tr = useT();
  return (
    <Form type="contact">
      <TextField name="name" label={tr('Name')} autoComplete="name" required />
      <TextField name="email" type="email" label={tr('Email')} autoComplete="email" required />
      <TextField name="website" label={tr('Corporate website (if applicable)')} autoComplete="url" />
      <TextArea name="message" label={tr('Short business description and Jurisdiction (if applicable)')} />
      <SubmitButton>{tr('Send a message')}</SubmitButton>
    </Form>
  );
}
