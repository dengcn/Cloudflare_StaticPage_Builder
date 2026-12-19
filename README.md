# Cloudflare Static Page Builder

A fast, static, single-config website platform for small businesses, built with
**Astro + Tailwind CSS** and hosted on **Cloudflare Pages**. Eight business
categories share one core engine. Each client lives in its own folder under
`clients/` — one config file plus one asset folder — so one repository serves
every client and a fix to the engine reaches all of them.

> **Status:** All four phases complete — core engine, feature modules, eight
> category presets with a full placeholder asset library, and the client
> onboarding guide (`ONBOARDING.md`).

## Quick start

```bash
npm install
npm run dev        # http://localhost:4321
```

Pick what to build — a client, or one of the eight demos:

```bash
npm run new-client -- acme-dental --from dentist --name "Acme Dental" --domain acmedental.com
npm run use-client acme-dental     # or: npm run use-client demo:lawyer
npm run dev
```

The selection is remembered (git-ignored) and re-applied before every `dev`,
`build` and `check`. On Cloudflare Pages, set the build variable
`CLIENT=acme-dental` instead.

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
| `npm run new-client -- <slug> --from <preset>` | Scaffold `clients/<slug>/` from a demo preset |
| `npm run use-client <slug>` | Select a client (or `demo:<preset>`) to build   |
| `npm run dev`              | Astro dev server                                  |
| `npm run build`            | Static build into `dist/`                         |
| `npm run preview`          | Preview the production build                      |
| `npm run check`            | Type-check `src/` and `functions/` TypeScript     |
| `npm run validate:presets` | Verify every demo and client, assets, and launch leftovers |
| `npm run assets:placeholders` | Regenerate the placeholder asset library        |
| `npm run ci`               | check + validate:presets + build                  |
| `npm run cf:dev`           | Build output + Pages Functions locally            |
| `npm run deploy [slug]`    | Build and deploy to the client's own Pages project |
| `npm run deploy:preview`   | Same, to the `preview` branch                     |

## Categories

| Category     | Preset                      | Signature modules                                       |
| ------------ | --------------------------- | ------------------------------------------------------- |
| restaurant   | Ember & Oak                 | Menu (dietary tags, PDF), hours, reservations           |
| lawyer       | Whitmore & Hale LLP         | Practice areas, attorney cards, bar admissions          |
| dentist      | Northside Dental Studio     | Treatments, insurance list, emergency banner            |
| accountant   | Ledger & Co.                | Pricing tiers, tax checklists, trust indicators         |
| marketing    | Momentum Studio             | Filterable portfolio, logo marquee, packages            |
| retail       | Fern & Field                | Product gallery, lookbook PDF, hold inquiries           |
| consulting   | Northwind Advisory          | Methodology timeline, industries, whitepapers           |
| veterinarian | Cedar Creek Animal Hospital | Species, pet insurance, emergency line, new-client form |

Each preset has its own palette, typography, navigation, copy, and asset folder.

## How it fits together

```
clients/<slug>/              ← one folder per client:
  site.config.ts               the client's SiteConfig
  assets/                      the client's images + PDFs (served at /assets/site/)
  client.json                  source preset, Cloudflare Pages project, domain
functions/api/contact.ts     Pages Function: validation, honeypot, Turnstile, email
library/<preset>/            Demo/placeholder assets per category (copied by new-client)
public/assets/shared/        Generic placeholders used across categories
public/assets/site/          (generated) copy of the selected client's assets
src/config/active-client.ts  Re-exports the selected site — don't edit
src/config/generated/        (generated) selection written by use-client
src/config/types.ts          The SiteConfig contract every config implements
src/config/presets/          Eight demo configs + `presets` registry
src/components/common/       Navbar, Footer, SEOHead, ContactForm, Icon, renderer
src/components/modules/      Hero, Menu, Team, Portfolio, Services, Pricing, …
src/layouts/BaseLayout.astro Injects brand colours + fonts as CSS variables
src/pages/                   index, about, services, contact, 404
scripts/                     use-client, new-client, deploy, validator, placeholder generator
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

- `npm run ci` passes: type-check, all 8 presets valid, every referenced asset present.
- All 8 presets build 5 static pages each with no client-side framework JS.
- Lighthouse (production build, mobile emulation) for every category, on `/` and
  `/contact`: **100 / 100 / 100 / 100** for Performance, Accessibility, Best
  Practices and SEO.
- Contact function tested through Wrangler: validation failures, honeypot,
  no-JS 303 redirect, `GET`/`OPTIONS`, Turnstile rejection, provider failure
  (`502`), and the no-provider log path.
- No horizontal overflow, broken images, or heading-order jumps at 390, 820 or
  1440 px.

## Asset library

`library/<category>/` ships with generated placeholders. `new-client` copies
them into `clients/<slug>/assets/`; `use-client` copies the selected site's
folder to `public/assets/site/`, so a build only ever contains one client's
files. Configs reference them as `/assets/site/<file>`.

| File                  | Purpose                                    |
| --------------------- | ------------------------------------------ |
| `logo.svg`            | Header + footer mark                       |
| `hero.svg`            | Home hero image (1200×900)                 |
| `about.svg`           | About section image (1200×900)             |
| `og.svg`              | Social share card (1200×630)               |
| `team-1…3.svg`        | Portrait placeholders (800×1000)           |
| `work-1…4.svg`        | Portfolio / product placeholders           |
| `*.pdf`               | Menu, checklists, whitepapers, lookbooks   |

Replace files in a client's `assets/` folder (same names) and nothing else needs
to change. Rerun `npm run assets:placeholders` to regenerate the demo library.

## Deployment

One Cloudflare Pages project per client, all built from this repository.

1. Create a Pages project pointing at this repository (or run `npm run deploy <slug>`).
2. Build command `npm run build`, output directory `dist`, build variable
   `CLIENT=<slug>`.
3. Add environment variables: `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`,
   `RESEND_API_KEY` (or `MAILCHANNELS_API_KEY`), plus `TURNSTILE_SECRET_KEY` if
   you enable CAPTCHA. Set the matching `forms.turnstileSiteKey` in the config.
4. Optionally set `SITE_URL` at build time to override the canonical domain.

See `ONBOARDING.md` for the full new-client checklist: cloning a preset,
replacing assets, environment variables, Turnstile, deployment, and how to add
a category or a new section.