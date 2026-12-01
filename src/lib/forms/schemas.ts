import { z } from 'zod';

// The forms of the old site (Contact Form 7). Used on the client and in /api/forms.
// contact = "Contact form - pages" (#3176, home and Strategic Sourcing);
// quote = "Contact form - reaching out" (#9409, Get a quote page).
export const FORM_TYPES = ['contact', 'quote'] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const REQUIRED = 'Please fill out this field.';
const name = z.string().trim().min(1, REQUIRED).max(200);
const email = z.string().trim().min(1, REQUIRED).email('Please enter an email address.').max(200);
const optional = z.string().trim().max(500).optional().default('');
const message = z.string().trim().max(5000).optional().default('');

export const formSchemas = {
  contact: z.object({ name, email, website: optional, message }),
  quote: z.object({ name, email, company: optional, website: optional, message }),
} satisfies Record<FormType, z.ZodType>;

export type FormValues<T extends FormType> = z.infer<(typeof formSchemas)[T]>;

// Email subjects (as in the old forms)
export const SUBJECTS: Record<FormType, string> = {
  contact: 'Green Leaf Environment Limited',
  quote: 'Green Leaf Environment Limited (Get a quote)',
};
