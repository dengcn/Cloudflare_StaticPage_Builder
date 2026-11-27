# Cloudflare Static Page Builder

A fast, static, single-config website platform for small businesses, built with
**Astro + Tailwind CSS** and hosted on **Cloudflare Pages**. Seven business
categories share one core engine; launching a client means editing one config
file and dropping images into one folder.

> **Status:** All four phases complete — core engine, feature modules, seven
> category presets with a full placeholder asset library, and the client
> onboarding guide (`ONBOARDING.md`).

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

Switch the active category in `src/config/active-client.ts`:

```ts
export const site: SiteConfig = presets.dentist; // restaurant | lawyer | …
```

The contact form is powered by a Cloudflare Pages Function, which Astro's dev
server does not execute. To test it end to end:

```bash
npm run build
npm run cf:dev     # wrangler pages dev ./dist
```

Copy `.dev.vars.example` to `.dev.vars` and fill in the email provider keys.
With no provider configured the function still validates and logs the enquiry.

## Scripts

| Script                     | What it does                                      |
| -------------------------- | ------------------------------------------------- |
| `npm run dev`              | Astro dev server                                  |
| `npm run build`            | Static build into `dist/`                         |
| `npm run preview`          | Preview the production build                      |
| `npm run check`            | Type-check `src/` and `functions/` TypeScript     |
| `npm run validate:presets` | Verify all 7 presets and their asset references   |
| `npm run assets:placeholders` | Regenerate the placeholder asset library        |
| `npm run ci`               | check + validate:presets + build                  |
| `npm run cf:dev`           | Build output + Pages Functions locally            |
| `npm run deploy`           | Build and deploy to Cloudflare Pages              |

## Categories

| Category   | Preset                        | Signature modules                                    |
| ---------- | ----------------------------- | ---------------------------------------------------- |
| restaurant | Ember & Oak                   | Menu (dietary tags, PDF), hours, reservations        |
| lawyer     | Whitmore & Hale LLP           | Practice areas, attorney cards, bar admissions       |
| dentist    | Northside Dental Studio       | Treatments, insurance list, emergency banner         |
| accountant | Ledger & Co.                  | Pricing tiers, tax checklists, trust indicators      |
| marketing  | Momentum Studio               | Filterable portfolio, logo marquee, packages         |
| retail     | Fern & Field                  | Product gallery, lookbook PDF, hold inquiries        |
| consulting | Northwind Advisory            | Methodology timeline, industries, whitepapers        |

Each preset has its own palette, typography, navigation, copy, and asset folder.

## How it fits together

```
functions/api/contact.ts     Pages Function: validation, honeypot, Turnstile, email
public/assets/library/<cat>  One folder per category: logo, hero, about, og, team-*, work-*, PDFs
public/assets/shared/        Generic placeholders used across categories
src/config/active-client.ts  ← the only file you edit per client
src/config/types.ts          The SiteConfig contract every preset implements
src/config/presets/          Seven ready-made configs + `presets` registry
src/components/common/       Navbar, Footer, SEOHead, ContactForm, Icon, renderer
src/components/modules/      Hero, Menu, Team, Portfolio, Services, Pricing, …
src/layouts/BaseLayout.astro Injects brand colours + fonts as CSS variables
src/pages/                   index, about, services, contact, 404
scripts/                     Preset validator + placeholder asset generator
```

**Adding a section** is declarative: put an entry in the page's `sections` array
in the client config and `SectionRenderer` picks the matching module. Modules
fall back to the top-level data arrays (`services`, `menu`, `team`, `portfolio`,
…), and any section can override `stats`, `testimonials`, `faqs`, `resources`,
`insurance`, or `logos` inline.

> Note: modules are `.astro` components rather than `.tsx`. Astro ships zero
> JavaScript by default, so interactive behaviour (mobile nav, portfolio
> filters, FAQ accordion, form submission) uses native HTML plus small inline
> scripts. There is no framework runtime in the bundle.

## Verified

- `npm run ci` passes: type-check, all 7 presets valid, every referenced asset present.
- All 7 presets build 5 static pages each with no client-side framework JS.
- Lighthouse (production build, mobile emulation) for every category, on `/` and
  `/contact`: **100 / 100 / 100 / 100** for Performance, Accessibility, Best
  Practices and SEO.
- Contact function tested through Wrangler: validation failures, honeypot,
  no-JS 303 redirect, `GET`/`OPTIONS`, Turnstile rejection, provider failure
  (`502`), and the no-provider log path.
- No horizontal overflow, broken images, or heading-order jumps at 390, 820 or
  1440 px.

## Asset library

`public/assets/library/<category>/` ships with generated placeholders:

| File                  | Purpose                                    |
| --------------------- | ------------------------------------------ |
| `logo.svg`            | Header + footer mark                       |
| `hero.svg`            | Home hero image (1200×900)                 |
| `about.svg`           | About section image (1200×900)             |
| `og.svg`              | Social share card (1200×630)               |
| `team-1…3.svg`        | Portrait placeholders (800×1000)           |
| `work-1…4.svg`        | Portfolio / product placeholders           |
| `*.pdf`               | Menu, checklists, whitepapers, lookbooks   |

Replace files in place (same names) and nothing else needs to change. Rerun
`npm run assets:placeholders` to regenerate the originals.

## Deployment

1. Create a Cloudflare Pages project pointing at this repository.
2. Build command `npm run build`, output directory `dist`.
3. Add environment variables: `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`,
   `RESEND_API_KEY` (or `MAILCHANNELS_API_KEY`), plus `TURNSTILE_SECRET_KEY` if
   you enable CAPTCHA. Set the matching `forms.turnstileSiteKey` in the config.
4. Optionally set `SITE_URL` at build time to override the canonical domain.

See `ONBOARDING.md` for the full new-client checklist: cloning a preset,
replacing assets, environment variables, Turnstile, deployment, and how to add
a category or a new section.