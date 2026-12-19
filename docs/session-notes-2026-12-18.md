# Session notes — 2026-12-18

Summary of a review and working session on **Cloudflare_StaticPage_Builder**:
what was found, what was built, what is still open, and the business plan.
Written to be read later, and as background for the next question:
*is Astro the best fit for this business?*

---

## 1. What the project is (as of this session)

A template for small-business websites, built with **Astro + Tailwind CSS** and
hosted on **Cloudflare Pages**.

- **7 demo presets:** restaurant, lawyer, dentist, accountant, marketing,
  retail, consulting. Each has its own colors, fonts, text, images and
  special sections.
- **19 section modules** (hero, menu, team, portfolio, pricing, FAQ, map, …),
  chosen per page in the config. The order in the config is the order on the page.
- **No database and no CMS.** All content lives in one TypeScript config per site.
- **Contact form:** one Cloudflare Pages Function (`functions/api/contact.ts`)
  with validation, a honeypot field and optional Turnstile, sending email
  through Resend or MailChannels.
- **SEO:** JSON-LD for LocalBusiness, WebSite and BreadcrumbList, plus
  OpenGraph and Twitter tags.
- **Docs:** README.md, ONBOARDING.md (a thorough, operations-style
  manual), REQUIREMENTS.md and releasenote_v01.
- **Verified this session:** `npm run ci` passes (type-check → preset
  validation → build). All 7 demos build 5 pages each.

### Seven presets and what each suits

| Preset | Demo business | Special sections | Also fits |
|---|---|---|---|
| restaurant | Ember & Oak | Menu with dietary tags, PDF menu, hours, reservations | Café, bakery, bar, food truck |
| lawyer | Whitmore & Hale LLP | Practice areas, attorney profiles, case results | Notary, immigration consultant |
| dentist | Northside Dental Studio | Treatments, insurance, doctors, emergency banner | Clinic, chiropractor, physio, vet, salon |
| accountant | Ledger & Co. | Pricing tiers, tax checklists, trust indicators | Bookkeeper, insurance, financial advisor |
| marketing | Momentum Studio | Filterable portfolio, logo strip, packages | Photographer, designer, architect |
| retail | Fern & Field | Product gallery, lookbook PDF, hold requests, map | Florist, boutique, gift shop |
| consulting | Northwind Advisory | Process timeline, industries, whitepapers | Coach, IT services, real estate |

To add a new type, such as `veterinarian`, follow ONBOARDING.md §6.

---

## 2. Review findings: improvement list and status

### Before the first paying client

| # | Item | Status |
|---|---|---|
| 1 | **One repo could serve only one client.** Clients overwrote each other's images in the shared category folders. | ✅ **Done** (branch `feature/multi-client`, see §3) |
| 2 | **Social share images are SVG.** Facebook, LinkedIn and WhatsApp don't render them. The fallback `/assets/shared/og-default.svg` doesn't exist. Generate PNG. | ⬜ Open |
| 3 | **No sitemap.** Add `@astrojs/sitemap` and the matching line in `robots.txt`. | ⬜ Open |
| 4 | **Images aren't optimized.** Files in `/public` are served as-is. Use Astro `<Image>`, or a script that converts to WebP. | ⬜ Open |
| 5 | **Only 4 fixed pages** (home, about, services, contact). Needs a Privacy Policy page and generic extra pages (a `pages[]` list plus a `[slug].astro` route). | ⬜ Open |
| 6 | **Contact form.** The `onboarding@resend.dev` sender only delivers to your own Resend account, so each client needs a verified sending domain. Consider saving enquiries to D1/KV so no lead is lost. | ⬜ Open |

### For selling and scaling

| # | Item | Status |
|---|---|---|
| 7 | Move content from TS to JSON/YAML and add a simple CMS (Pages CMS or Decap) so clients can edit text. A possible paid upgrade. | ⬜ Open |
| 8 | `new-client` scaffolding script | ✅ **Done** |
| 9 | Cloudflare Web Analytics as a config setting | ⬜ Open |
| 10 | GitHub Actions running `npm run ci` on every push | ⬜ Open |
| 11 | Language is hard-coded (`lang="en"`, `en_US`). Make it a config field. | ⬜ Open |
| 12 | Upgrade Astro and Wrangler | 🟡 **In progress** (see §5) |
| 13 | Replace the placeholder SVG art with realistic stock photos for sales demos | ⬜ Open |
| 14 | `releasenote_v01` uses PowerShell commands; use `curl` on Mac | ⬜ Open |
| 15 | Per-client favicon (currently shared by all clients) | ⬜ Open (new follow-up) |

---

## 3. What was built: multi-client structure

**Branch:** `feature/multi-client`, commit `a2689f0`. Not pushed or merged yet.

### Layout

```
clients/<slug>/
  site.config.ts    the client's SiteConfig (edit this)
  assets/           client images + PDFs → served at /assets/site/<file>
  client.json       { name, preset, pagesProject, domain, createdAt }
library/<preset>/   demo placeholder assets (moved from public/assets/library/)
src/config/generated/   (generated, git-ignored) current selection
public/assets/site/     (generated, git-ignored) copy of the selected site's assets
```

### Commands

```bash
npm run new-client -- acme-dental --from dentist --name "Acme Dental" --domain acmedental.com
npm run use-client acme-dental        # or demo:dentist; no argument = re-apply / list
npm run dev                           # last selection is remembered
npm run ci                            # check + validate (with launch warnings) + build
npm run deploy acme-dental            # build + upload to that client's own Pages project
npm run deploy:preview acme-dental
```

- **Selection order:** command-line argument → `CLIENT` env var → last
  selection → `demo:restaurant`. On Cloudflare Pages, set the build variable
  `CLIENT=<slug>`.
- **One Cloudflare Pages project per client,** all built from one repo, so a
  push to `main` rebuilds every client.
- **Launch warnings:** the validator flags a client that still has the
  preset's phone, email, address or name, the demo `footerNote`, an SVG share
  image, or no domain.
- **Do not edit** `src/config/active-client.ts`; it re-exports the generated
  selection.
- **Restart `npm run dev`** after replacing images, so the copy in
  `public/assets/site/` refreshes.

### Files on the branch (compared with `main`)

- **New (5):** `clients/README.md`, `scripts/lib/clients.mjs`,
  `scripts/use-client.mjs`, `scripts/new-client.mjs`, `scripts/deploy.mjs`
- **Moved (86):** `public/assets/library/**` → `library/**`
- **Modified (17):** `.gitignore`, `package.json`, `tsconfig.json`,
  `tsconfig.check.json`, `src/config/active-client.ts`, `src/config/types.ts`,
  the 7 `src/config/presets/*.ts`, `scripts/check-presets.mjs`,
  `scripts/generate-placeholder-assets.mjs`, `README.md`, `ONBOARDING.md`

### Verified

- The client build contains only that client's 12 assets, with the
  canonical URL on the client's domain.
- All 7 demos build.
- The `CLIENT` env override works.
- Bad slugs, duplicate clients and unknown presets give clear errors.
- `wrangler pages functions build` bundles the contact form with the right
  client.
- Not yet tested: a real `npm run deploy`, because Wrangler isn't logged in.

---

## 4. How to run (quick reference)

```bash
cd /Users/leideng/cs/git_dengcn/Cloudflare_StaticPage_Builder
git switch feature/multi-client
npm install          # if EACCES on ~/.npm: sudo chown -R $(id -u):$(id -g) ~/.npm
npm run use-client demo:dentist && npm run dev      # http://localhost:4321

# contact form end to end (dev server does not run Pages Functions)
cp .dev.vars.example .dev.vars && npm run build && npm run cf:dev   # http://127.0.0.1:8788

# first deploy
npx wrangler login
npx wrangler pages project create my-test --production-branch main
npm run deploy my-test
```

---

## 5. Dependency upgrade status

- **Uncommitted** in `package.json` and `package-lock.json`: Astro `^4.16.19` → `^7.3.8`
  and Wrangler `^3` → `^4.172.1`. **`npm run ci` passes** with these versions.
- An upgrade prompt offered Astro 7.3.8 → 7.5.2 (low risk) together with
  `@astrojs/tailwind` 5 → 6 (**breaking**).
- **Recommendation:**
  1. Answer *No* to the combined prompt.
  2. Run `npm install astro@^7.5.2`, then `npm run ci`.
  3. Commit the working state.
- **Later, on its own branch:** migrate to Tailwind 4 through `@tailwindcss/vite`.
  This touches `astro.config.mjs`, `tailwind.config.mjs` and
  `src/styles/global.css`. Compare all 7 demos before and after.
- **Fix:** `engines.node` still says `>=18.17.0`. Update it, and set
  `NODE_VERSION=22` in Cloudflare Pages.

---

## 6. Learning path

| Step | Goal | Actions |
|---|---|---|
| 1. Run it (1–2 days) | Understand the moving parts | Use the commands in §4 and look through all 7 demos. Read ONBOARDING §1–4. Change colors and reorder sections. |
| 2. Learn the basics (1–2 weeks) | Edit with confidence | HTML/CSS, Tailwind classes, the official Astro tutorial, and enough TypeScript to read `types.ts`. Add a section (ONBOARDING §7). |
| 3. Deploy for real (2–3 days) | Learn Cloudflare | Your own domain, Wrangler login, a Pages project, a custom domain, Resend with a verified domain, and Turnstile. Send a test form and confirm the email arrives. |
| 4. Demo portfolio (1 week) | Sales tools | `dentist.yourdomain.com` and others, with realistic photos. |
| 5. Your own agency site | Use your own product | Build it with this template. |
| 6. First client | Learn the process | A friend or local shop, discounted in exchange for a testimonial. Time each step and fix the template. |

---

## 7. Offering it as a service

**Packages.** Hosting is nearly free, so recurring revenue comes from ongoing care:
- **Starter:** one preset, 4 pages, contact form, live within a week. One-time fee.
- **Business:** extra pages, service pages, analytics, CMS editing. One-time fee.
- **Care plan:** monthly fee for edits, monitoring and a monthly report.
- Set prices after checking local competitors and Wix/Squarespace freelancers.

**Client workflow:**
1. Discovery call.
2. Send the content checklist (ONBOARDING §10).
3. Build on a `*.pages.dev` preview.
4. Two revision rounds.
5. QA (ONBOARDING §8).
6. Connect the domain and launch.
7. Hand over a one-page guide.

**Protect yourself:**
- The **client owns the domain and Cloudflare account**, and you are added as a member.
- Get written permission for testimonials.
- The client signs off on any legal, medical or financial claims.
- Write scope, revision limits and ownership into a simple contract.
- Keep the repo **private** once it contains client folders.

**Finding clients:**
- Search Google Maps for local businesses with no website or a slow one.
- Pitch: fast loading (Lighthouse 100), secure, no hosting fees, live within a week.
- Show the matching demo on your phone.

---

## 8. Background for the next question: "Is Astro the best solution for me?"

**How the project depends on Astro today:**
- Static output only. No server rendering, and no client-side framework
  (zero JS apart from small inline scripts).
- 19 modules and the layout are `.astro` components. Switching frameworks
  means rewriting these.
- Styling uses Tailwind, which works with any framework.
- The contact form is a Cloudflare Pages Function and does **not** depend on
  Astro.
- Content is a TypeScript config object. The data model in `types.ts` doesn't
  depend on Astro.
- Upgrade churn so far: Astro 4 → 7 within this project's short life, plus a
  breaking Tailwind integration change pending.

**Business requirements to weigh:**
- Fast sites with high Lighthouse scores and good local SEO.
- Cheap hosting on Cloudflare.
- Launching a new client within days.
- One codebase for many clients.
- Clients editing their own content (a CMS) — not built yet.
- Low maintenance for a solo operator.
- A learning curve suited to someone still learning web development.

**Questions to answer next time:**
- Astro compared with plain HTML or Eleventy, Hugo, Next.js static export,
  and hosted builders (Webflow, Framer, Wix) for this business model.
- What would make a switch worthwhile, and what it would cost (rewriting the
  19 modules).
- How each option handles client self-editing and multi-client builds.

---

## 9. Decision: Is Astro the best solution? → **Yes, keep Astro**

For this business model Astro is the strongest choice. Switching would cost
weeks (rewriting the 19 modules and the layout) with little gain. Its two weak
spots are solved on top of Astro, not by replacing it.

### Why it fits

| Need | How Astro does |
|---|---|
| Fast sites with good local SEO | Outputs plain HTML with no JS framework. The demos already score Lighthouse 100. |
| Cheap Cloudflare hosting | Static files plus one Pages Function, close to free. Cloudflare acquired the Astro company in early 2026, so the pairing is low-risk. |
| Many clients, one codebase | Done (multi-client structure, §3). |
| New client within days | 7 presets, 19 modules and `new-client` are already built. |
| Easy to learn | `.astro` files are mostly HTML. Easier than React or Next.js. |
| Room to grow | Blog, extra pages, image optimization, sitemap, multiple languages and widgets can be added later without changing tools. |

### How the alternatives compare

| Option | Verdict |
|---|---|
| Plain HTML | Fine for one site. With 10 clients, every fix has to be copied 10 times. |
| Eleventy / Hugo | Similar idea and stable. Eleventy has fewer add-ons; Hugo's templates are harder to learn. Not worth a rewrite. |
| Next.js (static export) | Built for web apps. It ships React JS to every visitor and adds complexity with no benefit here. |
| WordPress | Clients know it, but it needs a server, security updates and plugins. Avoiding that maintenance is a selling point for you. |
| Webflow / Framer / Wix | Quicker start and visual editing, but monthly fees and lock-in eat into margin, and there's no one-codebase-for-many-clients. |

### The two weak spots, and how to fix them

1. **Clients can't edit their own content.** Add a git-based CMS on top:
   Keystatic, Pages CMS, Decap or TinaCMS. It edits JSON or Markdown files and
   stays free to host. This is open item 7, and can be sold as a paid upgrade.
2. **Upgrades keep changing things** (Astro 4 → 7, breaking Tailwind integration).
   - Keep the lockfile committed.
   - Upgrade on a branch once or twice a year and run `npm run ci`.
   - Don't accept upgrade prompts automatically.
   
   Live client sites are static HTML; they don't need framework upgrades to
   stay secure. Only the contact form function matters for that.

### When Astro is *not* the answer (refer these out)

- **A full online shop:** Shopify.
- **A client who wants to rearrange layouts themselves every week:** Webflow or Wix.
- **Logins, bookings with payments or dashboards:** a web app — a separate
  service at a different price.

### Next priorities (instead of a framework change)

1. PNG share images.
2. A sitemap.
3. Image optimization.
4. A Privacy Policy page.
5. A CMS (Keystatic, Pages CMS or Decap).

---

## 10. Multi-agent demo (veterinarian preset)

On branch `demo/veterinarian-agents`, a 4-agent team (architect on Opus,
builder on Sonnet, content-writer and qa on Haiku) added an 8th preset,
`veterinarian`. Full write-up: [demo/multi-agent-demo-report.md](demo/multi-agent-demo-report.md).
Spec: [demo/veterinarian-spec.md](demo/veterinarian-spec.md). Agent
definitions: `.claude/agents/`.

---

## 11. Multi-agent demo 2: "Mossbreaker" tank game (built from scratch)

**Project:** `/Users/leideng/cs/AgentTest/testAgent/tank-game`. It is a
separate local git repo, initial commit `0d13df2` on `main`, with no GitHub
remote yet. Full write-up: `tank-game/docs/DEMO-REPORT.md`. Spec:
`tank-game/docs/SPEC.md`.

**What it is:** an original top-down tank game in HTML5 Canvas and vanilla JS
modules, with no build step and no dependencies.
- **Story:** a salvage rover clears greenhouse vaults taken over by feral drones.
- **Content:** 3 levels, 3 enemy types (Skitter, Warden, Hulk), 4 terrain
  types, 2 pickups and 12 SVG sprites.
- **Code:** pure game logic in `src/core/` (seeded RNG, fixed timestep),
  tested with 53 `node:test` unit tests plus a level validator.

```bash
cd /Users/leideng/cs/AgentTest/testAgent/tank-game
python3 -m http.server 8000          # open http://localhost:8000 · Enter, arrows/WASD, Space, P
node --test tests/*.test.mjs         # 53 tests
node tools/validate-levels.mjs       # 3 levels
```

### Team and cost split
| Agent | Model | Tokens | Job |
|---|---|---|---|
| game-designer | **Opus** | ≈ 55k (fewest) | Spec (rules, numbers, modules, level schema, file ownership, QA criteria) and the final review |
| engine-coder | **Sonnet** | ≈ 90k (most) | About 1,600 lines across 18 files, 53 tests, a headless bot run |
| level-artist | **Haiku** | ≈ 69k | 3 maps and 12 sprites; wrote its own rule checker |
| qa | **Haiku** | ≈ 45k | Ran every check twice, including an HTTP smoke test; never edited |

### Flow
1. The designer (Opus) wrote the spec.
2. The coder (Sonnet) and the artist (Haiku) worked **in parallel**, with
   file ownership split in the spec.
3. QA (Haiku) passed all 9 checks.
4. The designer, **continued** with its spec still in context, requested
   changes.
5. Both workers, **continued**, applied the fixes in parallel.
6. QA passed again with 53 tests.

### Main takeaways
- **QA passed, but the Opus review still found a must-fix:** the SVGs had no
  width/height, which can make `drawImage` throw in some browsers and stop
  the game loop. It also caught balance problems (level 3 was too hard), AI
  flicker, a fire roll that did nothing, and no pause when the window loses
  focus. Tests check against the spec; the review checks the spec itself and
  the real-world behaviour.
- **One written spec plus clear file ownership** is what makes parallel
  agents safe.
- **Continued agents keep their context,** so follow-ups are short and cheap.
- **Agents report their limits:** the coder listed 10 places where it
  interpreted the spec and said it never tested in a browser, which told the
  reviewer where to look.
- **The expensive model made every key decision with the fewest tokens.**
  Cheap models carried the bulk of the content and the checking.

### Comparing the two demos
| | Veterinarian preset (§10) | Mossbreaker (this section) |
|---|---|---|
| Kind of work | Extending an existing codebase | Greenfield project |
| Opus review found | Content and logic contradictions (hours, insurance claims) | A browser crash risk, balance, game feel |
| Parallel workers | content-writer (Haiku) + builder (Sonnet) | level-artist (Haiku) + engine-coder (Sonnet) |

### Still to do
- Play it in a real browser. No agent could, so this is the real end-to-end test.
- Optionally push to a new GitHub repo (private is fine).
- Next-round ideas, from the report: a boss level, sound effects, parallel
  worktrees (high scores, gamepad, touch), and a balance pass where Haiku
  runs the bot 100 times per level.

---

## 12. Java_Playwright: learning environment and course

**Repo:** `/Users/leideng/cs/git_dengcn/Java_Playwright`. The course is
commit `102ca30` on branch `course/learning-path`. It isn't merged into
`main` or pushed yet.

### What the repo already had
- A Spring Boot 4.1.1 / Java 21 **practice app** covering about 14 UI
  challenges: forms, 4-level nested iframes, a frameset, dialogs, drag and
  drop, shadow DOM, tables, uploads, SSE and a JSON API.
- **85 Playwright Java tests** in 12 classes, built on `PlaywrightTestBase`
  (one browser per class, a fresh context per test, a trace and screenshot on
  failure). These are the course's **answer key**.

### Environment set up on this Mac
- Maven 3.9.16 uses Homebrew's JDK 26, which compiles the Java 21 project fine.
  macOS's own `java` command finds no JDK, so pick JDK 21 in the IDE
  (IntelliJ → Download JDK) or `brew install openjdk@21`.
- Chromium for Playwright 1.65.1 is installed in `~/Library/Caches/ms-playwright/`.
  Firefox and WebKit are still to install, for lesson 17.
- **The full suite passes on this Mac: 85 of 85.**

### The course (`course/README.md`): 19 lessons in 4 modules, about 4 weeks at 1 hour a day
| Module | Lessons |
|---|---|
| A. Foundations | 00 Setup · 01 First script (no framework) · 02 Test harness · 03 Locators · 04 Assertions and auto-waiting |
| B. Real UI | 05 Forms · 06 Dropdowns and widgets · 07 Tables · 08 Dynamic content · 09 Frames and shadow DOM · 10 Dialogs, modals, new tabs · 11 Mouse and keyboard |
| C. Beyond clicking | 12 Auth and storageState · 13 Network: API, `route` mocking, `waitForResponse` · 14 Files and screenshots · 15 Debugging |
| D. Framework | 16 Page Objects · 17 Cross-browser, parallel, GitHub Actions CI · 18 Capstone |

**How each lesson works:**
- 📖 `course/lessons/NN-*.md`: concepts, Java examples, and "Selenium habit
  to drop" notes.
- ✍️ `src/test/java/com/example/playground/learn/LNN*Test.java`: delete
  `@Disabled`, fill in the TODOs, then run `mvn test -Dtest=LNN…Test`.
- ✅ The reference is the matching method in `e2e/*Test.java`. Look only
  after trying.

**Covers what the reference suite lacks:** role and label locators (the suite
uses test IDs almost everywhere), `route` mocking, `waitForResponse`,
popups and new tabs, Page Objects, cross-browser runs, parallel execution
(which first needs the base class's static `playwright`/`browser` fields made
safe), and CI.

**Verified by running it:**
- L01 runs as-is and passes.
- L15's 4 tests are **broken on purpose**, and each fails for its intended
  reason: strict mode (31 links), timing, a missing dialog handler, the wrong
  frame.
- The L16 `LoginPage` example passes against the real login page.
- `mvn test`: 162 run, 0 failures, 76 skipped (the exercise stubs).

**Corrections made while checking against the app:**
- "Email" appears 4 times on `/showcase`, which is now a deliberate
  strict-mode exercise.
- The iframe test ID is `frame-level-1-iframe`.
- The base class's `playwright` field is private, so API exercises use
  `context.request()`.
- JSON is parsed with JsonPath, because Spring Boot 4 moved Jackson 3 to new
  package names.

### Start here
```bash
cd /Users/leideng/cs/git_dengcn/Java_Playwright
git switch course/learning-path
open course/README.md
mvn test -Dtest=L01FirstScriptTest -Dplaywright.headless=false -Dplaywright.slowmo=800
```

### Still to do
- Merge `course/learning-path` into `main`, then push.
- Install Firefox and WebKit before lesson 17:
  `mvn exec:java -Dexec.args="install firefox webkit"`.
