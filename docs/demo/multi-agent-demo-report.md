# Multi-agent demo: adding the veterinarian preset

**Date:** 2026-12-18 · **Branch:** `demo/veterinarian-agents` (from `feature/multi-client`)

This is a record of a demo showing how Claude Code's **main agent** delegates
work to **subagents**, with each one running on the model that suits its job
(Opus, Sonnet or Haiku). The task was a real feature: an eighth demo preset, a
fictional veterinary clinic called **Cedar Creek Animal Hospital**.

---

## 1. Concepts in one page

| Term | Meaning |
|---|---|
| **Main agent** | The Claude in your chat. It plans, writes briefs for subagents, combines their results, and talks to you. |
| **Subagent** | A separate worker started with a written brief. It has **its own fresh context** (it sees only the brief and the files, not your chat), its **own tools** and its **own model**. It returns only a short final report. |
| **Parallel subagents** | Several subagents running at the same time. Safe when they edit different files; otherwise use `isolation: worktree`, which gives each its own git copy. |
| **Continuing an agent** | A finished subagent can get a follow-up message and continues with its memory intact, so it doesn't need to be re-briefed. |
| **Custom agent file** | `.claude/agents/<name>.md`, which sets a role, its tools and its model (`opus` / `sonnet` / `haiku` / `inherit`). Claude Code loads these from the repo it is opened in. |
| **Nesting** | Keep it two levels: main agent plus subagents. |

**Cost rule of thumb:** use **Opus** for design and review (rarely),
**Sonnet** for writing code, and **Haiku** for bulk content, mechanical edits
and running checks.

---

## 2. The team (`.claude/agents/`)

| Agent | Model | Tools | Job |
|---|---|---|---|
| `architect` | Opus | Read, Grep, Glob, Bash (read-only use) | Writes specs before work starts and reviews diffs after. Never writes code. |
| `builder` | Sonnet | all | Writes the code from the spec, touching only the files assigned to it. |
| `content-writer` | Haiku | Read, Write, Edit, Grep, Glob | Writes realistic, clearly fictional sample business copy into preset files. |
| `qa` | Haiku | Bash, Read, Grep, Glob | Runs checks and builds and reports PASS/FAIL with exact errors. Never edits. |

> **Note:** this demo ran from a Claude session opened in another folder, so
> the main agent launched these four roles directly, with the model set
> explicitly. If you open Claude Code **in this repo**, the agent files load
> automatically and you can call them by name, e.g. *"use the architect agent
> to design a salon preset"*.

---

## 3. The workflow

```
 main agent (orchestrator)
   │
   ├─1─► architect (Opus) ─────────────► spec  →  docs/demo/veterinarian-spec.md
   │
   ├─2─► content-writer (Haiku) ─┐  in parallel, separate files
   │     builder (Sonnet) ───────┘
   │
   ├─3─► qa (Haiku) ───────────────────► PASS (6/6 acceptance checks)
   │
   ├─4─► architect, continued (Opus) ──► CHANGES REQUESTED (4 must-fix, 4 nice-to-have)
   │
   ├─5─► content-writer, continued (Haiku) ► 7 fixes applied
   │     main agent: README table alignment (finding 8, trivial)
   │
   └─6─► qa, continued (Haiku) ────────► PASS
```

### Run log

| Step | Agent | Model | Tool calls | Time | What it produced |
|---|---|---|---|---|---|
| 1 | architect | Opus | 13 | ~1m 41s | Spec: business, theme with contrast reasoning, sections per page, content arrays, file split, acceptance criteria |
| 2a | content-writer | Haiku | 6 | ~53s | `src/config/presets/veterinarian.ts`, 573 lines |
| 2b | builder | Sonnet | 5 | ~25s | types.ts, presets/index.ts, generator palette, paw glyph and intake PDF, 12 files in `library/veterinarian/`, docs |
| 3 | qa | Haiku | 5 | ~23s | PASS: 8 configs valid, CI green, 5 pages, JSON-LD `VeterinaryCare`, all assets present, no regression |
| 4 | architect (continued) | Opus | 3 | ~30s | Review: CHANGES REQUESTED |
| 5 | content-writer (continued) | Haiku | ~4 | ~31s | Fixes applied, file now 524 lines |
| 6 | qa (continued) | Haiku | 3 | ~15s | PASS |

Total tokens per agent: architect ≈ 80k (Opus), content-writer ≈ 74k
(Haiku), builder ≈ 38k (Sonnet), qa ≈ 38k (Haiku). Opus is the most expensive
per token, which is why it was used only twice, for the design and the review.

---

## 4. What the architect's review caught

QA passed because **the code was correct**. The Opus review still found
problems that a customer would notice:

| # | Severity | Problem | Fix |
|---|---|---|---|
| 1 | must-fix | The word "fictional" appeared in customer-facing FAQ text, along with a false "listed on our contact page" claim | Name the ER partner and its phone number. Keep the disclaimer only in the footer. |
| 2 | must-fix | "Urgent line staffed until 20:00", but the clinic closes at 18:00 (20:00 only on Thursdays) | "During opening hours, late clinic until 20:00 on Thursdays" |
| 3 | must-fix | Testimonial: "Saturday night… seen within the hour", but Saturday hours are 08:00–13:00 | "Saturday morning" |
| 4 | must-fix | "Direct pay with most insurers", and Nationwide marked as direct pay. Most US pet insurers reimburse the owner instead. | Reimbursement wording; only Trupanion says direct pay |
| 5 | nice | "Dr. … , DVM" said twice; credential wording that sounded like board certification | Clean names; "Advanced training in…" |
| 6 | nice | Mixed UK and US spelling | US spelling throughout |
| 7 | nice | Inline data duplicated top-level arrays, so fixes had to be made twice | Removed the inline copies; modules use the top-level arrays |
| 8 | nice | README table out of alignment | Re-padded by the main agent |

**Lesson:** automated checks (QA) and judgement (review) find different
classes of problem, and you need both. A cheap model writing content plus an
expensive model reviewing it worked well here.

---

## 5. Result

- A new category, `veterinarian` (schema.org `VeterinaryCare`), with the demo
  business **Cedar Creek Animal Hospital** in Boise, ID.
- Denim-blue and amber theme, Nunito headings, every text colour passing WCAG AA.
- **Home:** hero → services → stats → team → pet insurance → reviews → hours → CTA.
- **About:** story and values, team, new-client FAQ, intake form download, CTA.
- **Services:** all services, species treated, first-visit process,
  insurance, billing FAQ, CTA.
- **Contact:** form, map, hours.
- Placeholder assets including a paw logo and `new-client-pet-form.pdf`.

Try it:

```bash
npm run use-client demo:veterinarian && npm run dev    # http://localhost:4321
npm run new-client -- happy-paws --from veterinarian   # start a real client from it
```

**Before showing it to anyone:** the content-writer made up most service
prices (everything except "From $68" and "Call for today"). Check them.

### Files changed on this branch

| File | By |
|---|---|
| `.claude/agents/architect.md`, `builder.md`, `content-writer.md`, `qa.md` | main agent |
| `docs/demo/veterinarian-spec.md` | architect (saved by the main agent) |
| `docs/demo/multi-agent-demo-report.md` (this file) | main agent |
| `src/config/presets/veterinarian.ts` | content-writer |
| `src/config/types.ts`, `src/config/presets/index.ts` | builder |
| `scripts/generate-placeholder-assets.mjs`, `scripts/use-client.mjs` | builder |
| `library/veterinarian/` (12 files) | builder, via `npm run assets:placeholders` |
| `README.md` | builder; table alignment by the main agent |
| `ONBOARDING.md` | builder |

---

## 6. Reusing this pattern

Good next tasks for the same team:
- **Another preset** (salon, gym, real estate). Same 4 steps.
- **Open items from the session notes**, run as 3 parallel builders, each with
  `isolation: worktree`: the sitemap, PNG share images and a Privacy Policy
  page. QA checks each one, and the architect reviews the merge.
- **A tank game, from scratch:** game designer (Opus), engine coder (Sonnet),
  level and asset maker (Haiku), and a QA tester.

Tips:
- Put the spec in a **file**, so every agent reads the same source of truth.
- Give parallel agents **separate files**, or separate worktrees.
- Make QA **read-only** and the architect **code-free**. Clear limits keep
  each role honest.
- Continue an agent for follow-ups instead of starting a new one.
