# Veterinarian preset spec (architect hand-off)

> Written by the **architect** agent (Opus, read-only) as step 1 of the
> multi-agent demo. The builder (Sonnet) and the content-writer (Haiku) then
> work from this spec in parallel, on separate files.

Use `src/config/presets/dentist.ts` as the structural model. Keep the same
field order. All asset paths are `/assets/site/<file>`.

## 1. Business (fictional)
- **name** Cedar Creek Animal Hospital. **legalName** Cedar Creek Animal Hospital PLLC.
- **tagline** "Unhurried, gentle care for every member of the family."
- **description** A full-service companion-animal hospital in Boise's North
  End offering wellness, surgery, dentistry and urgent care for dogs, cats and
  small mammals, with a Fear Free approach.
- **logo** `/assets/site/logo.svg`, plus a `logoAlt`.
- **phone** (208) 555-0142. **emergencyPhone** (208) 555-0190. **email** hello@cedarcreekvet.com.
- **address** 418 N Juniper Street, Boise, ID 83702, US. **geo** 43.6260, -116.2050.
- **mapEmbedUrl**: an OSM embed in the same format as dentist, with bbox
  `-116.2160,43.6200,-116.1940,43.6320` and the marker at the geo point.
- **hours**: Mon/Tue/Wed/Fri 07:30–18:00 · Thu 07:30–20:00 (note "Late clinic") ·
  Sat 08:00–13:00 (note "Wellness & urgent visits") · Sun closed. Day groups
  must not overlap.
- **priceRange** `$$`, **founded** `2009`, **social**: one Instagram link with icon `globe`.
- **footerNote**: a fictional-practice disclaimer like dentist's.

## 2. Theme
| token | hex |
|---|---|
| primary | `#2f4b8a` (denim blue) |
| secondary | `#1e3361` |
| accent | `#f4a340` (warm amber) |
| background | `#fbfaf7` |
| foreground | `#1a2233` |
| muted | `#f1efe8` |
| border | `#e2ddd0` |

- **Fonts:** heading `'Nunito', ui-rounded, system-ui, sans-serif`; body `ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif`.
- **fontUrl:** `https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap`.
- **radius** `1.25rem`.

**Contrast.** `readableOn()` in `src/lib/format.ts` picks the text colour
automatically: luminance above 0.179 gets dark text, otherwise white.

| Text on | Contrast |
|---|---|
| White on primary | ≈ 8.4:1 |
| White on secondary | ≈ 12:1 |
| Dark text on accent (the helper picks dark here) | ≈ 9:1 |
| Foreground on background | ≈ 15:1 |

All of these pass WCAG AA (4.5:1).

## 3. Nav, CTA, SEO, forms
- **nav:** Home `/` · Services `/services` · Our Team `/about` · Appointments `/contact`.
- **cta:** "Book a visit" → `/contact`.
- **seo.title:** "Cedar Creek Animal Hospital — Veterinarian in Boise's North End".
- **seo.description:** about 150 characters. **seo.ogImage:** `/assets/site/og.svg`.
- **seo.keywords:** veterinarian Boise · animal hospital Boise · emergency vet Boise ·
  cat-friendly vet Boise · pet dental cleaning Boise.
- **forms:** title "Book a visit". The description asks for the pet's name and species.
- **forms.subjects:** New client / first wellness exam · Annual wellness & vaccines ·
  Sick pet or urgent concern · Dental cleaning consult · Surgery or spay/neuter
  consult · Records or insurance question.
- **forms.successMessage:** "confirm within one business hour; if your pet is
  in distress call (208) 555-0190".
- **forms.privacyNote**, and **submitLabel** "Request appointment".

## 4. Pages and sections
Rules: every card section needs a `title`, and section ids must be unique within a page.

**home**
1. `hero`: eyebrow "Boise · North End", title "Vet visits your pet won't dread.",
   image hero.svg, cta "Book a visit" → /contact, secondaryCta "Our services" → /services.
2. `services`: eyebrow "Care", title "Everything from first shots to senior care",
   `limit: 6`, cta "All services" → /services.
3. `stats`: background `muted`.
4. `team`: eyebrow "Your vets", title "Meet the doctors", `limit: 3`, cta → /about.
5. `insurance`: eyebrow "Pet insurance", title "We work with every major pet insurer", background `muted`.
6. `testimonials`: eyebrow "Pet parent reviews", title "Why Boise pets come back".
7. `hours`: eyebrow "Visit us", title "Hours & location", background `muted`.
8. `cta`: background `brand`, title "New clients welcome — first exam this week.", cta → /contact.

**about** (title "Our Team", eyebrow "About the hospital")
- 3 `paragraphs`: history since 2009; Fear Free approach; in-house lab, digital X-ray and dental suite.
- `image` about.svg.
- 3 `values` with icons heart / shield / users: "Fear Free handling",
  "Estimates before treatment", "Whole-family care".
- Sections:
  1. `team`: title "Veterinarians & nurses", background `muted`.
  2. `faq`: title "Questions from new clients".
  3. `resources`: eyebrow "Paperwork", title "Save time before your first visit".
  4. `cta`: brand.

**servicesPage** (title "Services", eyebrow "What we do")
1. `services`: grid, title "Every service we offer".
2. `industries`: eyebrow "Species", title "Who we treat".
3. `process`: eyebrow "First visit", title "What happens at your first appointment".
4. `insurance`: title "Pet insurance we help you claim with", background `muted`.
5. `faq`: eyebrow "Cost & coverage", title "Billing questions", inline 3 faqs.
6. `cta`: brand.

**contactPage** (title "Appointments", eyebrow "Book a visit")
1. `contact`: title "Book a visit".
2. `map`: title "Find the hospital", background `muted`.
3. `hours`: title "Opening hours".

## 5. Content arrays
- **services (8):** Wellness exams & vaccines · Puppy & kitten care · Dental
  cleaning & oral surgery · Spay, neuter & soft-tissue surgery · Urgent &
  same-day sick visits · In-house lab & digital X-ray · Senior pet care ·
  Microchipping & travel certificates.
  - Each has an existing icon name, a `price` ("From $68", or "Call for today"
    for urgent), and 3 `features`.
- **team (3):**
  - Dr. Maya Lindqvist, DVM (Medical Director & Owner)
  - Dr. Andre Okafor, DVM (Associate Veterinarian, surgery/dentistry)
  - Jess Romero, CVT (Lead Veterinary Technician)
  - Images team-1..3.svg. Each gets a bio, credentials and specialties.
- **stats (4):** 6,500+ pets cared for · 17 years in the North End · 4.9 avg rating · Same-day sick visits.
- **testimonials (3):** a nervous cat, a Saturday dog emergency, a senior dog.
  Rating 5, author as first name plus initial, role like "Pet parent to Biscuit, 11".
- **insurance (8):** Trupanion (direct pay) · Nationwide Pet · Healthy Paws ·
  Embrace · Pets Best · ASPCA Pet Health Insurance · Lemonade Pet · Figo.
- **industries (6), used as species:** Dogs · Cats (cat-only exam room) ·
  Rabbits & guinea pigs · Ferrets · Senior pets · Puppies & kittens.
- **process (4):** Send records & new-client form ("5 min") · Arrival & Fear
  Free check-in · Nose-to-tail exam · Written plan & estimate.
- **faqs (4):**
  - Are you accepting new clients?
  - What if it's after hours? Urgent line until 20:00, then the fictional
    24/7 partner "Treasure Valley Pet ER".
  - Is pet insurance accepted?
  - How can the visit be less stressful?
- **resources (1):** "New client & pet history form", `/assets/site/new-client-pet-form.pdf`, type "PDF form".

## 6. Builder file list (must NOT touch `src/config/presets/veterinarian.ts`)
1. **`src/config/types.ts`**
   - Add `'veterinarian'` to the `Category` union and to `CATEGORIES`.
   - Add a `CATEGORY_META` entry:
     `{ label: 'Veterinary Clinic & Animal Hospital', assetFolder: 'veterinarian', schemaType: 'VeterinaryCare' }`.
2. **`src/config/presets/index.ts`**
   - Import `veterinarianPreset`.
   - Add it to `presets`.
   - Add it to the named re-exports.
3. **`scripts/generate-placeholder-assets.mjs`**
   - New `categories` entry:
     `name 'Cedar Creek Animal'`, primary `#2f4b8a`, accent `#f4a340`, tint
     `#f4f6fb`, ink `#121a2b`, and this paw glyph:
     `M23 40a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM35 26a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM49 26a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM61 40a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM48 50c-8 0-18 10-18 18 0 6 5 8 10 7 3-.6 5-2 8-2s5 1.4 8 2c5 1 10-1 10-7 0-8-10-18-18-18Z`
   - A `documents()` block that creates `new-client-pet-form.pdf`. Use ASCII
     only. Lines:
     - Title "New client & pet history"
     - Business name
     - "Please complete before your first visit"
     - Owner name
     - Phone / Email
     - Pet name / Species/breed
     - Age / Sex / Spayed/neutered
     - Last vaccines & previous clinic
     - Current meds / allergies
     - Pet insurer & policy #
     - "Sample form - replace with the client real intake PDF."
4. **`library/veterinarian/`**: create it with `npm run assets:placeholders`.
   It should have 12 files.
5. **Docs:**
   - README: a preset table row, and "seven" → "eight".
   - ONBOARDING §5 tree: add a veterinarian line.
   - `scripts/use-client.mjs` comment: "seven" → "eight".

`check-presets.mjs` and `scripts/lib/clients.mjs` find presets from the
files, so they need no changes.

## 7. Acceptance criteria (QA)
1. `npm run assets:placeholders` prints `veterinarian 12 files`, and the other 7
   library folders show no git diff.
2. `npm run validate:presets` prints **"All 8 configs valid."**
3. `npm run ci` passes.
4. `CLIENT=demo:veterinarian npm run build` builds 5 pages, and:
   - `dist/assets/site/` has every file the preset references;
   - `dist/index.html` contains "Cedar Creek Animal Hospital",
     `"@type":"VeterinaryCare"` and (208) 555-0190.
5. Only existing section types are used, card sections have titles, there are
   no duplicate ids, and the file ends with `export default veterinarianPreset;`.
6. There are no regressions: `demo:restaurant` still builds.
