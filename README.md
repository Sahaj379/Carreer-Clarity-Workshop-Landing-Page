# Shalini Singh Studio — Career Clarity Workshop landing page

Responsive React (Vite) landing page with a validated, preview-only registration-interest form.
**Preview only — no registration data is retained or sent.** Use fictional sample inputs (e.g. Alex Example, alex@example.com).

## Setup
Requires Node.js 20.19+ or 22.12+.
```
npm install
npm run dev      # local dev server, serves POST /api/register
npm run build    # production build to dist/
npm run preview  # serve the build, also serves POST /api/register
```
Dependencies: react 18.3.1, react-dom 18.3.1, vite 6.4.1 (dev). No other libraries.

## Components (src/components)
- `Header` – logo, nav (About → #about, Register → #registration); mobile menu button with `aria-expanded`/`aria-controls`, keyboard operable, Escape closes.
- `Hero` – eyebrow, h1, lead, "Register interest" CTA, hero.webp.
- `LearningSection` – "What you will learn" with three cards (3 columns at 768px and up, stacked below).
- `RegistrationForm` – controlled fields (name, email, stage, consent), inline errors linked by `aria-describedby`, focuses first invalid field, blocks invalid submit, disables button while pending, shows server message on 200, accessible error (`role=alert`) on 400/network failure with retry.
- `Footer` – © 2026 Shalini Singh Studio.

Styles: `src/base.css` (supplied) and `src/styles/app.css` (mobile-first).

## API
`POST /api/register` (supplied `api/register.js`, unchanged) takes JSON `{name, email, stage, consent}` and returns 200 `{message}` or 400 `{error}`. It validates only; nothing is persisted or sent.

## Change to the starter
`vite.config.js`: the supplied plugin's `mount` returned the middleware app, which Vite treats as a post-hook in `vite preview` and crashes (`Cannot read properties of undefined (reading 'url')`). It now returns nothing. The API validation file is untouched.

## Deployment (Vercel)
`vercel.json` is supplied (Vite framework, `npm run build`, `dist`). `api/register.js` deploys as a Node function. Deploy from this directory with an authorized Vercel account. Live preview: <https://carreer-clarity-workshop-landing-pa.vercel.app/>(deployed from this GitHub repository through Vercel).
