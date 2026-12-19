# Onboarding a New Client

This guide takes a new client from "signed" to "live" using this template. The
whole job is: **one client folder (config + assets), three environment
variables.** Every client lives in `clients/<slug>/` in this one repository.

- [1. The 30-second version](#1-the-30-second-version)
- [2. Launch checklist](#2-launch-checklist)
- [3. Config reference](#3-config-reference)
- [4. Section reference](#4-section-reference)
- [5. Asset library](#5-asset-library)
- [6. Adding a new category](#6-adding-a-new-category)
- [7. Adding a new section](#7-adding-a-new-section)
- [8. Pre-handoff QA](#8-pre-handoff-qa)
- [9. Troubleshooting](#9-troubleshooting)
- [10. Content to collect from the client](#10-content-to-collect-from-the-client)

---

## 1. The 30-second version

```bash
npm run new-client -- acme-legal --from lawyer --name "Acme Legal" --domain acmelegal.com  # 1. scaffold
#   edit clients/acme-legal/site.config.ts, replace every value
#   replace files in clients/acme-legal/assets/                                           # 2. swap images
npm run use-client acme-legal && npm run dev                                              # 3. preview
npm run ci && npm run deploy                                                              # 4. ship
```

Nothing outside `clients/acme-legal/` changes. There is no database, no CMS, no
server runtime beyond one Pages Function for the contact form.

> **Keep this repository private** once real client folders are in it.

---

## 2. Launch checklist

### 2.1 Prerequisites

| Requirement | Notes |
| --- | --- |
| Node 18.17+ (20 LTS recommended) | Astro 4 is pinned because this repo targets 18.17.0 |
| npm 9+ | `npm install` once per checkout |
| Cloudflare account | Pages project + (optionally) Registrar domain |
| Email provider | [Resend](https://resend.com) (recommended) or MailChannels |
| Turnstile site (optional) | Only if you want CAPTCHA on the form |

```bash
npm install
npm run dev      # http://localhost:4321
```

### 2.2 Create the client

Presets are complete, working demos. **Never edit a preset for a client** —
scaffold a client folder from one:

```bash
npm run new-client -- acme-dental --from dentist --name "Acme Dental" --domain acmedental.com
# positional form also works: npm run new-client acme-dental dentist
```

This creates `clients/acme-dental/` with `site.config.ts` (the preset, with the
business name replaced and `seo.siteUrl` set), `assets/` (the preset's
placeholders) and `client.json` (source preset, Cloudflare Pages project name,
domain). The slug is lowercase letters, digits and dashes; it is also the
default Pages project name.

Then work through `site.config.ts` top to bottom. The minimum set of fields to change:

| Field | Why it matters |
| --- | --- |
| `category` | Picks the schema.org type and the default asset folder |
| `business.*` | Name, phone, email, address → header, footer, schema.org, map links |
| `business.hours` | Footer, hours module, and JSON-LD opening hours |
| `business.emergencyPhone` | Renders the emergency banner (dentist, clinic, law) |
| `theme.*` | Colours, fonts, radius → CSS variables |
| `nav`, `cta` | Header navigation and the primary button |
| `seo.*` | Title, description, share image, canonical URL |
| `forms.*` | Dropdown options, success copy, Turnstile site key |
| page `sections[]` | Which modules appear, and in what order |
| content arrays | `services`, `menu`, `team`, `portfolio`, `pricing`, … |

Delete anything the client does not need (an unused `portfolio` array is simply
never rendered) and remove the matching section entry from the page.

`npm run validate:presets` prints **launch warnings** for a client that still
carries the preset's sample phone, email, street address or business name, the
demo `footerNote` disclaimer, an SVG share image, or no domain.

### 2.3 Select it

```bash
npm run use-client acme-dental    # a client
npm run use-client demo:dentist   # a demo preset (for sales calls)
npm run use-client                # re-apply $CLIENT or the last choice
```

This writes `src/config/generated/site.ts` and copies the client's `assets/` to
`public/assets/site/` (both git-ignored). `npm run dev`, `build` and `check` run
it automatically, so the last selection sticks. The `CLIENT` environment
variable overrides it — that is how Cloudflare Pages knows which client to
build. **Do not edit `src/config/active-client.ts`.**

### 2.4 Replace the assets

`clients/<slug>/assets/` starts as a copy of the preset's placeholders.
Replace the files there — same names — and nothing else needs updating. Configs
reference them as `/assets/site/<file>`. After swapping images while
`npm run dev` is running, restart it (or rerun `npm run use-client`) so the copy
in `public/assets/site/` refreshes.

| File | Use | Recommended size |
| --- | --- | --- |
| `logo.svg` (or `.png`) | Header + footer mark | 96×96 square |
| `hero.svg` | Home hero | 1600×1200 (4:3) |
| `about.svg` | About section image | 1600×1200 (4:3) |
| `og.svg` | Social share card | 1200×630 |
| `team-1…3.svg` | Team portraits | 800×1000 (4:5, shoulders up) |
| `work-1…4.svg` | Portfolio / product shots | 1600×1200 (4:3) |
| `*.pdf` | Menu, checklists, whitepapers | ≤ 5 MB |

Rules of thumb:

- **Prefer `.webp` or `.avif`** for photography; keep the same base name and
  update the path in the config (`/assets/site/hero.svg` → `/assets/site/hero.webp`).
- Keep hero images under ~250 KB. Lighthouse scores here assume optimised
  images; a 4 MB hero will sink Performance no matter how good the CSS is.
- The **OG image must be PNG or JPG**. Most social platforms will not render an
  SVG share card.
- Do not delete `public/assets/shared/` — it holds the generic placeholder used
  by components when a client has no image.

If you need a fresh set of demo placeholders:

```bash
npm run assets:placeholders     # ⚠ overwrites every file in library/ (never touches clients/)
```

### 2.5 Contact form & email delivery

The form posts to `/api/contact`, a Cloudflare Pages Function at
`functions/api/contact.ts`. Set these in **Cloudflare Pages → Settings →
Environment variables** (and in `.dev.vars` for local work — copy
`.dev.vars.example`):

| Variable | Required | Purpose |
| --- | --- | --- |
| `CONTACT_TO_EMAIL` | Yes | Where enquiries are delivered (defaults to `business.email`) |
| `CONTACT_FROM_EMAIL` | Yes | Verified sender, e.g. `Site <hello@client.com>` |
| `RESEND_API_KEY` | One provider | Resend API key (preferred) |
| `MAILCHANNELS_API_KEY` | One provider | Fallback provider |
| `TURNSTILE_SECRET_KEY` | If using CAPTCHA | Enables Turnstile verification |
| `SITE_URL` | Build-time | Canonical domain, e.g. `https://acme.com` |

Behaviour, by design:

- Validation failures return `400` and the form shows the message inline.
- The honeypot field (`website`) is silently accepted and discarded.
- Requests without JavaScript get a `303` redirect to `/contact?sent=1`, and the
  page shows the success state.
- If a provider **is** configured but delivery fails, the visitor sees an error
  (`502`) and is told to call. The site never claims success when the email did
  not send.
- With **no** provider configured (typical local dev), the enquiry is logged to
  the Worker console and the visitor sees success.

Astro's dev server does **not** run Pages Functions. Test the real thing with:

```bash
npm run build
npm run cf:dev          # wrangler pages dev ./dist
```

A quick smoke test:

```bash
curl -i -X POST http://127.0.0.1:8788/api/contact \
  -H 'Content-Type: application/json' -H 'Accept: application/json' \
  -d '{"name":"Jane","email":"jane@example.com","subject":"General","message":"Testing the form end to end."}'
```

### 2.6 Turnstile (optional)

1. Create a Turnstile widget in the Cloudflare dashboard, add the production
   domain (and `localhost` for development).
2. Put the **site key** in the client config:
   ```ts
   forms: { /* … */ turnstileSiteKey: '0x4AAAAAAA…' },
   ```
3. Put the **secret key** in `TURNSTILE_SECRET_KEY`.
4. Rebuild. The widget renders automatically when the site key is present.

Without a site key the widget disappears and the function skips verification.
Cloudflare's always-pass test keys (`1x000…AA`) are handy locally.

### 2.7 SEO & metadata

| Item | Where |
| --- | --- |
| Page title / description | `seo.title`, `seo.description`, per-page overrides in the page object |
| Canonical URL | `seo.siteUrl` or the `SITE_URL` build variable |
| Share image | `seo.ogImage` (PNG/JPG) |
| Keywords | `seo.keywords` |
| Structured data | Generated automatically: `LocalBusiness` subtype, `WebSite`, `BreadcrumbList` |
| Opening hours in schema | Pulled from `business.hours` |
| Geo coordinates | `business.geo` (optional) |
| Robots | `public/robots.txt` — add the sitemap line once you enable one |

The page `<title>` becomes `<page title> | <business name>` except on the home
page, which uses `seo.title` verbatim.

### 2.8 Deploy

Each client gets **its own Cloudflare Pages project**, all built from this one
repository. A push to `main` rebuilds every client's project, so engine fixes
reach everyone.

**Dashboard (recommended):**

1. Push the repository to GitHub/GitLab (private).
2. Cloudflare Pages → *Create project* → connect the repo. Name it after the
   client (the `pagesProject` in `client.json`).
3. Framework preset: **Astro**. Build command `npm run build`, output `dist`.
4. Add the build variable **`CLIENT=<slug>`**, plus the variables from 2.5
   (Production *and* Preview).
5. Deploy, then add the custom domain under *Custom domains*.

**Wrangler (direct upload):**

```bash
npx wrangler pages project create acme-dental --production-branch main   # once
npm run deploy acme-dental          # selects, builds, uploads to client.json → pagesProject
npm run deploy:preview acme-dental  # to the preview branch
```

`npm run deploy` also sets `SITE_URL` from `client.json → domain`. Demos deploy
to `demo-<preset>` projects (e.g. `npm run deploy demo:dentist`).

`wrangler.toml` already declares `pages_build_output_dir = "./dist"`, so
`wrangler pages dev` and `wrangler pages deploy` both work without flags.

`public/_headers` ships sensible defaults (nosniff, referrer policy, SAMEORIGIN,
long-lived caching for `/_astro/*`). Adjust it if the client uses analytics or
an embedded booking widget that needs different headers.

---

## 3. Config reference

The full contract lives in `src/config/types.ts`. Every preset must satisfy
`SiteConfig`.

### `business`

```ts
business: {
  name: 'Northside Dental Studio',
  legalName: 'Northside Dental Studio PLLC',   // footer copyright
  tagline: 'Calm, careful dentistry.',          // header (short) + hero fallback
  description: '…',                             // meta description fallback, schema
  logo: '/assets/site/logo.svg',
  logoAlt: 'Northside Dental Studio logo',
  phone: '(206) 555-0177',
  email: 'hello@northsidedental.com',
  emergencyPhone: '(206) 555-0199',             // optional: renders the banner
  address: { street, city, region, postalCode, country },
  geo: { latitude: 47.67, longitude: -122.31 }, // optional: schema + maps
  hours: [
    { days: ['Monday', 'Tuesday'], opens: '08:00', closes: '17:00' },
    { days: ['Sunday'], closed: true },
  ],
  social: [{ label: 'Instagram', href: 'https://…', icon: 'globe' }],
  mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?…',
  priceRange: '$$',      // schema only
  founded: '2011',       // schema only
  license: 'MN Bar …',   // optional, informational
}
```

- `hours.days` uses full English day names (`Monday` … `Sunday`). Groups are
  rendered as `Mon–Fri` automatically and converted to schema.org day URIs.
- `hours.opens` / `closes` are 24-hour `HH:MM`; the UI formats them as
  `9:00 am – 5:00 pm`.
- `mapEmbedUrl` accepts any embeddable map URL. Omit it and the map module
  falls back to an address card with a "Get directions" link.

### `theme`

```ts
theme: {
  primary: '#0f766e',        // buttons, links, accents
  secondary: '#115e59',      // dark bands
  accent: '#0ea5e9',         // secondary CTA, highlights
  background: '#f9fdfc',     // page background
  foreground: '#0b2b28',     // body text
  muted: '#e8f6f4',          // tinted sections, inputs
  border: '#cfe8e4',         // hairlines
  headingFont: 'Georgia, serif',
  bodyFont: 'ui-sans-serif, system-ui, sans-serif',
  fontUrl: 'https://fonts.googleapis.com/css2?…',  // optional
  radius: '1rem',            // corner radius token
}
```

`BaseLayout` converts these to CSS custom properties and derives:

- `muted` / `border` / `card` tints when you omit them,
- readable text colours for each background (`on-primary`, `on-secondary`,
  `on-accent`) using WCAG luminance.

Keep primary and accent light enough (or dark enough) that white/dark text
passes 4.5:1 — the helper picks the better of the two, but mid-tones can still
fail. Run Lighthouse after any palette change.

Prefer system fonts for speed. If a client insists on a webfont, use `fontUrl`
and pick weights you actually use.

### `nav`, `cta`

```ts
nav: [
  { label: 'Home', href: '/' },
  { label: 'Treatments', href: '/services' },
  { label: 'Our Doctors', href: '/about' },
  { label: 'Appointments', href: '/contact' },
],
cta: { label: 'Request an appointment', href: '/contact' },
```

`href` must match a built route: `/`, `/about`, `/services`, `/contact`. The
navbar highlights the current page automatically.

### `seo`, `forms`

```ts
seo: { title, description, siteUrl?, ogImage?, twitterHandle?, keywords? },
forms: {
  title?, description?, successMessage?, privacyNote?, submitLabel?,
  subjects: ['New patient exam', 'Tooth pain', …],   // dropdown options
  turnstileSiteKey?: '0x4AAAA…',
},
```

### Pages

Four page objects, each `{ title, description, eyebrow?, sections: [] }`:

| Object | Route |
| --- | --- |
| `home` | `/` |
| `about` | `/about` (also accepts `paragraphs`, `values`, `image`) |
| `servicesPage` | `/services` (label it "Menu", "Work", "Practice Areas"… in `nav`) |
| `contactPage` | `/contact` |

### Content arrays

All optional; a section with no data renders nothing.

| Array | Used by |
| --- | --- |
| `services` | `services` sections (grid or list) |
| `menu` | `menu` section (categories → items, dietary tags, PDF) |
| `team` | `team` sections |
| `portfolio` | `portfolio` section (+ optional explicit `filters`) |
| `pricing` | `pricing` sections |
| `resources` | `resources` sections (downloadable PDFs) |
| `process` | `process` timeline |
| `stats` | `stats` bar |
| `testimonials` | `testimonials` |
| `logos` | logo marquee |
| `insurance` | insurance list |
| `industries` | industry grid |
| `faqs` | FAQ accordion |

`footerNote` is rendered in the footer — use it for the "this is a fictional
business" disclaimer, or delete it.

---

## 4. Section reference

Sections are declarative. Order in the array = order on the page. Add this to a
page to get a module:

```ts
{ type: 'team', eyebrow: 'People', title: 'Meet the team', limit: 3, background: 'muted' }
```

| `type` | Renders | Notable options |
| --- | --- | --- |
| `hero` | Headline, image, two CTAs, contact strip, emergency banner | `eyebrow`, `title`, `description`, `image`, `cta`, `secondaryCta` |
| `about` | Paragraphs + image + value cards | `paragraphs`, `values`, `image`, `reverse`, `cta` |
| `services` | Service cards or a list | `variant: 'grid' \| 'list'`, `limit`, `cta` |
| `menu` | Categorised menu + PDF + dietary tags | `limit` (items per category), `showPdf: false`, `cta` |
| `team` | Profile cards | `limit` |
| `portfolio` | Filterable gallery (CSS-only) | `limit` |
| `pricing` | Tier cards | `limit`, `cta` |
| `resources` | Downloadable files | `resources` override, `cta` |
| `process` | Numbered timeline | `cta` |
| `stats` | Big-number row | `stats` override |
| `testimonials` | Quote cards | `testimonials` override |
| `logos` | Scrolling logo marquee | `logos` override |
| `insurance` | Provider grid + call-us panel | `insurance` override |
| `industries` | Industry cards | — |
| `faq` | Accordion | `faqs` override |
| `hours` | Hours + address + emergency card | — |
| `map` | Embedded map + directions | needs `business.mapEmbedUrl` (falls back gracefully) |
| `cta` | Closing band | `title`, `description`, `cta`, `background` |
| `contact` | Form + contact/hours aside | `title`, `description` |

Shared options on every section:

| Option | Effect |
| --- | --- |
| `eyebrow` | Small uppercase label above the heading |
| `title` / `description` | Section heading block (omitted ⇒ no heading) |
| `background` | `default` (page), `muted` (tinted), `brand` (primary), `dark` (secondary) |
| `id` | Anchor id, defaults to the section type |
| `stats` / `testimonials` / `faqs` / `resources` / `insurance` / `logos` | Inline data override |

Two gotchas:

1. **A section with card headings needs a `title`.** Modules render `h3` cards,
   so a section without an `h2` breaks heading order (Lighthouse will flag it).
   `about` is the exception — its value cards become `h2` when untitled.
2. **`services` data is shared.** Two `services` sections on one page show the
   same array; use `limit` to differentiate, or split into separate presets.

---

## 5. Asset library

```
clients/<slug>/assets/       # the client's own files → served at /assets/site/
public/assets/
├── shared/                  # generic placeholders + social icons
└── site/                    # (generated) copy of the selected site's assets
library/                     # demo placeholders, one folder per preset
    ├── restaurant/          # logo.svg hero.svg about.svg og.svg team-1..3 work-1..4 menu.pdf
    ├── lawyer/              # … consultation-guide.pdf
    ├── dentist/             # … new-patient-forms.pdf
    ├── accountant/          # … tax-preparation-checklist.pdf, bookkeeping-services.pdf
    ├── marketing/           # … capabilities-deck.pdf
    ├── retail/              # … lookbook-spring.pdf
    ├── consulting/          # … whitepaper-*.pdf
    └── veterinarian/        # … new-client-pet-form.pdf
```

- Paths in the config are public paths: `/assets/site/hero.svg` for the
  client's own files, `/assets/shared/…` for the generic ones.
- Each client has its own `assets/` folder, so two clients in the same category
  never touch each other's files, and a build ships only one client's assets.
- Images are lazy-loaded with explicit `width`/`height` to avoid layout shift.
  Astro does **not** optimise files in `/public`; optimise before committing.
- Moving to Cloudflare R2 later: change the paths in the config to absolute
  URLs. Nothing else needs to change.

---

## 6. Adding a new category

Say you want `veterinarian`:

1. `src/config/types.ts` — add `'veterinarian'` to `Category` and `CATEGORIES`,
   and add an entry to `CATEGORY_META` (label, `assetFolder`, schema type such
   as `VeterinaryCare`).
2. Copy a preset: `cp src/config/presets/dentist.ts src/config/presets/veterinarian.ts`,
   set `category: 'veterinarian'`, rename the export to `veterinarianPreset`,
   and rewrite the copy (asset paths stay `/assets/site/…`).
3. Register it in `src/config/presets/index.ts`.
4. Add the folder + palette to `scripts/generate-placeholder-assets.mjs`, then
   `npm run assets:placeholders` (creates `library/veterinarian/`).
5. `npm run use-client demo:veterinarian && npm run ci`.
6. Clients can now be scaffolded with `--from veterinarian`.

---

## 7. Adding a new section

1. Add the type to `SectionType` in `src/config/types.ts`, plus any new props.
2. Create `src/components/modules/YourModule.astro` that takes `{ section }`.
   Read business data from `site`, fall back to `section.<field> ?? site.<field>`
   so presets can override inline.
3. Register it in `src/components/common/SectionRenderer.astro`.
4. Add the type to `SECTION_TYPES` in `scripts/check-presets.mjs` (and to
   `requiredData` if it depends on a content array).
5. Add it to the table in section 4 of this document.

Wrap the body in `<SectionShell {section}>` to inherit heading, spacing and
background handling.

---

## 8. Pre-handoff QA

```bash
npm run ci                # type-check → preset validation → production build
npm run preview           # http://localhost:4321
```

Then confirm, on a real build:

- [ ] Every route loads: `/`, `/about`, `/services`, `/contact`, and a made-up
      URL (custom 404).
- [ ] No broken images; every `src` resolves under `/assets/…`.
- [ ] Header/footer: name, phone, email, address, hours are the client's.
- [ ] Mobile: hamburger opens, links work, no horizontal scroll.
- [ ] Contact form: submit a real enquiry through `npm run cf:dev` and confirm
      the email arrives, then test one validation failure.
- [ ] Turnstile loads (if enabled) and a submission passes.
- [ ] Lighthouse ≥ 95 on all four categories, mobile, for every page.
- [ ] `<title>`, description, canonical and OG image are correct (view source).
- [ ] **All placeholder claims are gone** — "fictional business" notes, sample
      prices, invented credentials, made-up testimonials, stock reviews.
- [ ] PDFs open and are the client's files, not the generated samples.
- [ ] Favicon and `apple-touch-icon` match the brand.
- [ ] Legal/medical/financial copy reviewed by the client — the template's copy
      is illustrative, not advice.

---

## 9. Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `POST /api/contact` returns 404 in `npm run dev` | Astro's dev server does not run Pages Functions. Use `npm run build && npm run cf:dev`. |
| Form shows "We could not deliver your message" | Provider configured but rejected the send (`502`). Check the key, the verified `CONTACT_FROM_EMAIL` domain, and the Worker logs. |
| Form says success but no email arrives | No provider configured — the enquiry was logged to the Worker console only. Set `RESEND_API_KEY` + `CONTACT_TO_EMAIL`. |
| Turnstile always fails | Site key and secret key must come from the **same** widget; the domain must be registered on it. |
| Images 404 after swapping files | Paths are case-sensitive on Cloudflare. Check the extension too (`.svg` → `.webp` needs a config edit). |
| Text disappears on a coloured band | Palette contrast. Use the Lighthouse accessibility audit, adjust `primary`/`accent`, or set `foreground` darker. |
| `npm run check` complains about Astro files | It type-checks `.ts` only by design (see below). |
| `astro check` crashes on install | `@astrojs/check` needs Node ≥ 18.17.1; this machine runs 18.17.0. Upgrade Node 20 and reinstall. |
| Build fails on Cloudflare with an engine warning | Set the Pages build environment variable `NODE_VERSION=20`. |

---

## 10. Content to collect from the client

Send this list before you start; it is the difference between a same-day launch
and three weeks of email.

**Business**
- Legal name, trading name, tagline, 1–3 sentence description
- Phone, email, emergency/after-hours number (if any)
- Full address, Google/OSM map link, parking notes
- Opening hours, including holiday notes
- Social profiles, logo files (SVG preferred), brand colours and fonts

**Category content**
- Services / menu / treatments, with prices and descriptions
- Team members: names, roles, bios, credentials, photos (800×1000)
- Reviews or testimonials **with written permission**, and the platform they
  came from
- Insurance providers, licences, memberships, certifications
- PDFs: menus, checklists, whitepapers, patient forms, lookbooks

**Technical**
- Domain (and registrar access, ideally Cloudflare Registrar)
- Email address that should receive form submissions
- Resend account access, or approval to create one
- Analytics/tracking requirements (decide before launch; they affect headers)

**Sign-off**
- Who approves copy, and by when
- Explicit confirmation of any regulated claim (legal, medical, financial)