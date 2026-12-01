# green-leaf.dev — Next.js

The Green Leaf website, rebuilt from WordPress (Webon theme + Elementor, TranslatePress) as a Next.js 16 app. The design follows the old site; URLs (including the translated German / Italian slugs) and SEO titles are kept. Hosted on Vercel.

## Pages

- `/` home (services, FAQ, toolkit popups, contact form)
- `/strategic-sourcing/` (DE `/de/strategische-beschaffung/`, IT `/it/sourcing-strategico/`)
- `/getaquote/` quote form (the old page embedded a Typeform that no longer exists)
- `/terms-and-conditions/`, `/privacy-policy/`, `/cookie-policy/` (translated slugs in DE / IT)

English has no prefix, German and Italian live under `/de/` and `/it/` (see `src/proxy.ts`, `src/lib/i18n.ts`). Translations are the TranslatePress dictionaries of the old site (`src/content/i18n/*.json`), looked up per text node; strings that were never translated stay English, as on the old site. Demo pages of the theme and the WooCommerce pages redirect to the home page (`next.config.ts`).

## Forms

All forms post to `/api/forms/` and send an email to `ADMIN_EMAIL` through the Brevo transactional API — see `.env.example`. The sender domain must be authenticated in Brevo. Bots are filtered with a honeypot field.

## Development

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm check        # lint + typecheck + build
```

The WordPress backup (`*.tar.gz`, `*.sql.gz`, extracted to `_wp/`) is kept next to the project for reference and is git-ignored. It contains a hacked theme / plugin (`trsrbojziu`, `cljfwotdgb`); nothing from it is executed or deployed.
