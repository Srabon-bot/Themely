# 05 — Devlog

Running log. One entry per meaningful slice: date, commit(s),
what changed, how verified, next. Keep entries factual and short;
this becomes the spine of `09-interview-notes.md` and the README
"How I built this".

```text
## YYYY-MM-DD — <slice title>
- Commits: <hashes>
- Changed:
- Verified:
- Next:
```

## 2026-12-14 — Repo bootstrap + prompt revision

- Commits: `70b5b91` first commit (README), `8735cd9` docs(prompts)
- Changed: initialized Themely on GitHub (`main`), revised the
  master prompt with the Must-field checklist, draft/saved model,
  freeze timeline, reordered bonuses, ship checklist.
  (Prompt/DOCX files themselves are local-only per ADR-001.)
- Verified: remote public, `main` tracking; prompt field grep.
- Next: Phase 1 research.

## 2026-12-14 — Phase 1 research (Gate 1 approved)

- Commits: `42e30b2` chore(git) ignore local files,
  `67d0fe1` docs(research)
- Changed: `requirements.md` extracted from DOCX (verified:
  alphanumeric sequence identical, 2,777 chars); `docs/00-research.md`
  — skills audit (load per phase; no installs needed), library
  trade-offs and recommendations, environment facts (Node 24, npm;
  pnpm/bun absent; gh + Vercel authed as Srabon-bot/srabon-bot).
- Verified: character-identical extraction script; `npm view`
  version checks; live `gh`/`vercel whoami`.
- Decisions pending at gate: reorder scope, upload persistence.
- Next: Phase 2 docs.

## 2026-12-14 — Phase 2 pre-dev docs (Gate 2 pending)

- Commits: see git log for this slice.
- Changed: `01-requirements.md` (all DOCX items as checkboxes +
  approved-decision clash check: no clashes found),
  `02-architecture.md` (types, reducer/history/coalescing, dynamic
  renderer config, scoped theming + container-query device frame,
  a11y architecture from the `better-accessibility` skill),
  `03-decisions.md` (ADR-001…016), `04-plan.md` (≤45m tasks to the
  freeze timeline), `AGENTS.md`. Upload decision upgraded to
  hybrid object-URL preview + downscaled data-URL persistence
  (ADR-011) to satisfy both the preview bonus and browser storage.
- Verified: every DOCX Must/Bonus item from `requirements.md`
  appears in `01-requirements.md`; ADRs cross-reference the plan.
- Next: STOP — Gate 2 approval, then Phase 3 design system.

## 2026-12-14 — Phase 3 design system (Gate 3 pending)

- Commits: `aa85cc7` chore(scaffold) (pulled forward from Phase 4
  Slice 1 so tokens/fonts/styleguide compile), then this docs
  commit; token/font/styleguide commits follow.
- Changed: `docs/07-design-system.md` — warm-neutral editor palette
  with one teal accent (all text pairs measured ≥4.76:1, input
  border 3.09:1, focus ring 4.84:1), 4 store presets with measured
  on-primary/on-secondary pairs, Geist/DM Sans editor type +
  4 store font pairings, spacing/radius/shadow/motion tokens,
  380px panel with 64px icon rail + device frames via container
  queries, full component state rules. Design block appended to
  `AGENTS.md`. Loaded skills: frontend-design, emil-design-eng,
  better-colors, better-typography.
- Verified: contrast computed by script (14 Dec 2026); scaffold
  typecheck/lint/build pass. Styleguide at `/styleguide` (tokens,
  type scale, controls, sample store card) — throwaway, removed
  before shipping. Typecheck/lint/build pass after tokens, fonts,
  and styleguide commits.
- Next: STOP — Gate 3 approval, then Phase 4 Slice 2 (state).

## 2026-12-14 — Option A style-guide alignment (post-Gate-3)

- Changed: inspected qubegrid.com (HTML/CSS, read-only); adopted
  neutral greys, Geist 500 tighter tracking, ring+soft frame
  shadow, `cubic-bezier(.2,.7,.2,1)` ease-out, and a teal
  input-focus halo token. Teal accent kept (ADR-017); no company
  logo/copy/assets taken. Updated `app/globals.css`,
  `app/styleguide/page.tsx`, `docs/07-design-system.md`.
- Verified: contrast recomputed (ink 18.42:1, secondary 6.48:1,
  muted 5.12:1, input-border 3.53:1 on white, white-on-teal
  5.13:1); typecheck/lint/build pass.
- Next: Phase 4 Slice 2 — types, zod schema, reducer/history,
  persistence, mock data, tests.

## 2026-12-14 — Phase 4 Slice 2: state core (STOP pending)

- Changed: `ThemeConfig` types for every §0.1 field; zod schemas
  (safe URLs, hex, data-URL caps, whole-config parse); pure
  reducer + history wrapper with per-field coalescing (caller
  timestamps, ADR-006) and discard-clear semantics (ADR-005);
  versioned draft/saved persistence helpers with throwing-storage
  tolerance; color luminance/contrast + readable-text helper;
  deep-equal; defaults + 4 presets + font catalog; 8 mock
  handloom/tea products + BDT formatting. Added zod, vitest, and
  vite (Vitest 5 peer; installed with `--legacy-peer-deps` due to
  the template's eslint-10 peer conflict — lint still passes).
- Verified: 31/31 Vitest tests pass (reducer/history/coalescing,
  persistence fallback, color, URLs, money); typecheck, lint,
  build pass. No UI yet — hydration provider hook arrives in
  Slice 3 with the shell that mounts it.
- Next: STOP for verification, then Slice 3 (shadcn primitives,
  editor shell, provider, early Vercel deploy).

## 2026-12-14 — Phase 4 Slice 3: editor shell + early deploy (STOP pending)

- Commits: `26295b3` feat(ui) primitives, then this shell commit.
- Changed: shadcn radix-nova Button/Tabs/Badge/AlertDialog
  (components.json; radix-ui + cva installed manually — CLI
  skipped them; @types/node raised to ^24 for the Vitest peer),
  restyled to Themely tokens. ThemeProvider: useSyncExternalStore
  localStorage snapshot (server=snapshot empty), one-time draft
  apply, 300ms debounced draft autosave, Save/Discard + dirty via
  deep-equal, undo/redo. TopBar with permanent role=status badge,
  confirmed Discard dialog, device segmented control. Settings
  panel as icon rail (vertical tabs desktop / horizontal narrow)
  with per-tab live summaries (forms in Slice 4). Preview frame
  resizes Desktop/Tablet/Mobile with scoped store variables and a
  basic storefront skeleton (polished in Slice 5).
- Verified: typecheck/lint/31 tests/build pass; production server
  smoke test HTTP 200 with shell content; lint-driven refactor
  from effect-setState to useSyncExternalStore. Deployed:
  https://themely-steel.vercel.app (public HTTP 200 checked).
- Next: STOP for Slice 3 verification, then Slice 4 (dynamic form
  renderer + all five tab forms). Slice 5 preview polish follows.

## 2026-12-14 — Phase 4 Slice 4: dynamic forms for all tabs (STOP pending)

- Commits: `292890a` feat(ui) form primitives, then this commit.
- Changed: declarative `types/form.ts` + `lib/form-config.ts`
  covering every §0.1 field (one config entry per field);
  DynamicField renderer with Text/Textarea/Number/Toggle/Select,
  ColorField (swatch popover + native picker + validated hex with
  error state), ImageField (URL + upload: object-URL preview,
  downscaled data-URL persistence, session-only fallback notice,
  ADR-011), ListField (nav label/URL and social platform/URL
  add-edit-delete), ProductPickerField (checkbox rows, selection
  order), FontSelectField (live sample), PresetGallery (undoable
  color+font apply). Remaining shadcn primitives (Input, Label,
  Textarea, Switch, Select, Checkbox, Popover, Field) restyled
  to tokens. Image validation unit tests added (33 total).
- Verified: typecheck/lint/33 tests/build pass; production smoke
  test HTTP 200 with General-tab fields (store name, colors,
  font, presets) present in SSR HTML. Browser interaction (edit →
  preview → save/discard) is the gate check.
- Next: STOP for Slice 4 verification, then Slice 5 (preview
  sections polish + container-query layouts) and Slice 6 (device
  animation — width transition already wired in shell).

## 2026-12-14 — Phase 4 Slice 5: storefront preview sections (STOP pending)

- Changed: replaced the skeleton preview with real sections —
  AnnouncementBar (secondary ground), Header (sticky, logo image
  or initials fallback, scrollable nav), HeroSection (split
  copy/photo, photo never under text: contrast-safe for any image,
  solid fallback tile), FeaturedProducts + ProductCard (tag
  badges, image fallback tiles, ৳ tabular prices, compare-at
  strike, empty state, `min(count, selected)` rule), Footer
  (dark ink ground, social text-pill links since Lucide v1 has
  no brand icons, copyright). Frame order fixed-frame →
  movable hero/featured → footer (ADR-010); disabled sections
  absent from DOM. Layout responds to the frame via
  `[container-type:inline-size]` + `@sm/@md/@lg` container
  variants (ADR-009); preview links are inert (safe URLs only).
  `data-preview-section` hooks added for Slice 7 click-to-edit.
- Verified: typecheck/lint/33 tests/build pass; HTTP smoke test
  shows announcement, hero CTA, product, and copyright in SSR;
  built CSS contains `container-type:inline-size`.
- Follow-up fix (same gate): URL/store-name typing — local-draft
  UrlField/ListField/ImageField URL inputs commit only safe URLs
  (intermediate typing no longer rejected), and storeName schema
  dropped its per-keystroke trim (multi-word names now type
  correctly; regression test added, 34 tests total).
- Next: STOP for Slice 5 verification, then Slice 6 (device-mode
  animation polish/reduced-motion check) and Slice 7 bonuses in
  plan order (shortcuts, drag reorder, export/import).

## 2026-12-14 — Phase 4 Slice 6: device frame morph (STOP pending)

- Changed: `.device-frame` transition in globals.css — width +
  border-radius over 320ms on the existing `--ease-in-out` token
  (animate-skill gate: occasional action, purpose = preventing a
  jarring teleport; CSS transition is the cheapest tool and
  retargets mid-flight; width is the semantic change because a
  transform scale cannot drive container queries and would blur
  text). Removed the hardcoded Tailwind duration/easing from
  ThemeEditor; preview section aria-label now names the active
  frame; a quiet mono caption under the frame reads e.g.
  "Tablet frame · 768px". Reduced motion: instant snap (existing
  guard). No motion library added — no fade-only need justifies it.
- Verified: typecheck/lint/34 tests/build pass; built CSS emits
  `.device-frame{transition:width .32s var(--ease-in-out),...}`;
  no `transition-all` anywhere in components.
- Feel-check (gate): toggle devices rapidly (Desktop→Mobile→Tablet)
  — morph should retarget smoothly; with OS reduced-motion on it
  should snap instantly. Storefront reflow during the morph is
  expected (container breakpoints flip mid-animation).
- Next: STOP for Slice 6 verification, then Slice 7 bonuses:
  undo/redo shortcuts, drag reorder, export/import, click-to-edit.

## 2026-12-14 — Phase 4 Slice 7: bonuses (STOP pending)

- Changed: (1) Undo/redo keyboard shortcuts in ThemeProvider
  (Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl+Y; ignored in form fields so
  native text undo wins; pure mapping + tests in
  `lib/theme/shortcuts.ts`, 37 tests total). (2) Section reorder
  in General tab: dnd-kit SortableContext (Pointer + Keyboard
  sensors, grip-button handle) with visible up/down button
  alternatives per WCAG 2.5.7 (ADR-010). (3) Export/import JSON
  in General tab: download current draft; import zod-validates
  then replaces as an undoable edit with status/error notices.
  (4) Click-preview-to-edit: preview sections carry
  `data-preview-section`; wrapper click maps to the settings tab
  (announcement/header→Header, hero, featured, footer) with a
  hover inset-ring affordance in globals.css (mouse enhancement
  only; tabs remain the keyboard path). Discard dialog and
  presets were already delivered in Slices 3–4.
- Verified: typecheck/lint/37 tests/build pass; fresh-server
  smoke test HTTP 200 with Section order + Export controls and
  five `data-preview-section` hooks in SSR HTML.
- Next: STOP for Slice 7 verification, then Milestone 8:
  polish (a11y pass, states sweep), README + interview notes,
  remove /styleguide, final public checks, submit form.

## 2026-12-14 — QA gate: pstack verification skill + dogfood runs (STOP pending)

- Changed: installed selective pstack skills (backnotprop mirror,
  global for OpenCode) and generated `.opencode/skills/verify-themely/`
  (Launch/Doctor/Drive/Evidence/Cleanup + 8 feature files),
  proved it end-to-end on the persistence journey via
  playwright-cli. Built an external Playwright harness
  (`/tmp/opencode/qa`, @playwright/test 1.65.1 pinned to cached
  Chromium 1255) and ran 4 iterations to green: desktop dogfood
  journey (all tabs/fields/devices/reorder/export-import/uploads/
  shortcuts), persistence spec, responsive spec, axe WCAG scans.
  11 findings fixed (4 major: dead social-add seed, debounce
  draft-loss race, Tailwind container-breakpoint scale, dead
  keyboard grip) — full table in `docs/08-qa-report.md` with
  committed evidence screenshots in `docs/screenshots/`.
  ADR-018 records the selective adoption. Final state: harness
  specs 3/3, unit tests 38/38, axe 5 scans 0 violations, console
  clean except deliberate invalid-image probes.
- Verified: run4 specs pass (18.9s); screenshots reviewed for
  loaded/color-popover/devices/dialog/mobile states; feature-map
  Gotchas updated with proven lessons (maintain pass).
- Next: STOP for QA-gate verification, then Milestone 8:
  polish (better-interface review, full tab walk if time),
  remove /styleguide, README + interview notes, submit.

## 2026-12-14 — Milestone 8 polish + ship prep (STOP pending)

- Changed: user-reported toggle invisibility fixed at the root —
  Radix emits `data-state`, not `data-checked`, so checked
  switch/checkbox styles never matched (QA-12, `9f88b35`:
  state variants + group-data thumb positioning verified by
  computed style in both states, off-state knob delineated).
  Interface sweep (better-interface + layout/ui domains;
  better-writing unavailable → writing marked not reviewed):
  overscroll containment, reduced-motion-safe card hover,
  icon-only device labels <420px. Removed `/styleguide`.
  Wrote the full README (setup, architecture/state/persistence,
  screenshots from the QA gate, honest AI-use section),
  completed interview notes, ticked the requirements checklist
  (form submission intentionally left open for the candidate).
- Verified: specs 3/3 on the toggle-fix build (run5), toggle
  crops in both states, unit suite 38/38.
- Next: final build/public checks + Lighthouse spot-check, push,
  then the candidate submits the Google Form (16 Dec afternoon).

## 2026-12-14 — Final big QA + README restructure (STOP pending)

- Changed: toggle checked-state bug root-caused (Radix emits
  `data-state`, not `data-checked`; switch + checkbox variants
  fixed, computed-style verified both states) plus overscroll
  containment, reduced-motion card hover, icon-only device
  labels <420px. Re-ran the full QA suite on the final build
  (run6: specs 3/3, axe 5×0, console clean except deliberate
  probes). Lighthouse against the live deployment (single run):
  Performance 98, Accessibility 100, Best Practices 100,
  SEO 100 (LCP 1.2s, CLS 0). README restructured: dedicated
  Screenshots section (no stray image rows in Features/Design),
  copy fixes (neutral palette wording, “real theme editors”),
  short “Final QA results” subsection with the numbers above,
  and “How I built this” rewritten as a forward-deployed
  narrative (field constraints → thin live slice → dogfood loop
  → evidence). Interview notes untracked per candidate request
  (kept local, gitignored; README mention removed).
- Verified: specs 3/3 run6; typecheck/lint/38 tests/build clean;
  screenshots reviewed (toggle on/off crops, mobile top bar).
- Next: candidate submits the Google Form with repo + live links
  (deadline 16 Dec 23:59; target afternoon of 16th).

## 2026-12-14 — README trimmed to brief essentials + fresh screenshots

- Changed: per the assessment's deliverables wording (setup
  instructions + brief architecture/state explanation), rewrote
  README from 139 → 85 lines: dedicated Screenshots section
  (3 fresh captures on the final build: desktop, mobile frame,
  tablet frame), compact Features/Quick-start, condensed
  Architecture paragraphs (state/persistence/forms/theming/
  devices/images each tightened), shortened Design/FDE/QA
  sections with run11 numbers. Removed stale
  color-popover/discard-dialog screenshot files (pre-rebrand).
- Verified: heading levels have no skips; all image/link paths
  resolve; "interview" mentions 0 (file untracked earlier).
- Next: candidate submits the Google Form (16 Dec afternoon).

## 2026-12-14 — Branch feat/style-presets-v2: five-vibe presets (approval pending)

- Changed: installed Taste Skill + Impeccable globally for
  OpenCode (ui-ux-pro-max searches run, generic palettes rejected
  in favour of researched BD/QubeGrid/global preset sources).
  Wrote per-preset direction briefs into `docs/07` first, then:
  `ThemeConfig.style` (paper/radii/ratio/case/tracking/hero+header
  layouts/footer tone/density) with schema-default migration;
  five presets (Heritage Loom default maroon/gold, Monochrome
  Gallery, Street Bold, Blush Soft, Midnight Jewel) applied as
  colors+font+style; preview consumption (split/stacked/centered/
  flipped heroes, centered headers, footer tones, card ratios,
  density spacing); preset gallery rebuilt as mini-previews in
  each preset's own paper/font/shapes. QA-12 also fixed en route:
  Radix `data-state` (not `data-checked`) for switch/checkbox.
- Verified: unit 43/43 (incl. preset contrast lock + migration);
  harness preset tour passes computed-style asserts (button/card
  radii, heading case) + axe per preset (5×0 violations);
  five-vibe contact sheet reviewed — each preset reads as a
  different shop; refreshed README screenshots on new default.
- Next: STOP — candidate approves vibe screenshots, then merge
  branch → main, push (Vercel prod redeploy), re-verify live,
  submit form.

## 2026-12-14 — Presets v2.1: separated palettes, hero photos, burger menu (approval pending)

- Changed: candidate feedback — palettes too similar, add mobile
  burger menu, per-theme hero images. Re-grounded hues via
  color-skill searches + researched sources, lightness-adjusted
  to measured AA (better-colors): Street secondary→acid lime,
  Blush→lilac `#6D5CA8`, Midnight Jewel inverted to a true dark
  preset (champagne/emerald on `#0D1526`, new `--store-ink`
  token threaded through preview, cards stay light). Each
  preset now carries a screenshot-chosen hero photo (knitwear
  rail, grayscale-treated boutique rack, court sneakers, pink
  brushes, pearl necklace) applied on preset click. Preview
  header gained a burger disclosure <48rem (Escape/link close,
  focus restore, auto-close on widen). Run7 axe caught the
  Jewel gallery card rendering editor-ink text on dark paper —
  gallery cards now render in their preset ink.
- Verified: specs 4/4 on run8 (tour computed asserts incl. dark
  paper/hero-image per preset, burger open/Escape/focus/link-close
  in dogfood, axe 0 across preset scans); unit 43/43 with
  contrast lock incl. dark pairs; contact sheet reviewed — five
  presets read as five different shops; stacked-hero order bug
  (desktop copy-first) found in review and fixed.
- Candidate follow-up: rebranded the demo store from handloom/tea
  to clothing & accessories ("Vestia"): new catalogue (4 clothing
  + 4 accessories, screenshot-verified images), hero/footer copy,
  and the Blush preset hero photo swapped to a fashion-shopping
  image. Palettes separated further (Street acid lime, Blush
  lilac, Jewel truly dark) with AA measured pairs; preview header
  gained a burger menu under 48rem. Verified: unit 43/43,
  harness run10 specs 4/4 (incl. burger flow + preset tour with
  dark-paper/image asserts), axe clean per preset.
- Full QA re-run on the branch (run11): specs 4/4 (incl. burger
  flow + preset tour computed asserts), axe 0 violations across
  dogfood + preset states, console clean except deliberate
  probes, Lighthouse local 95/100/100/100 (LCP 0.8s, CLS .001).
  README numbers updated to 43 tests / 4 specs; docs/08 addendum
  records the branch pass.
- Next: STOP — candidate approves v2.1 screenshots/preview URL,
  then merge branch → main and re-verify production.

## 2026-12-14 — Merged presets v2 branch to main (production verified)

- Changed: fast-forward merged `feat/style-presets-v2` (9f89aac)
  into `main` and pushed; Vercel production redeployed and was
  verified serving the Vestia/Heritage Loom default (home 200,
  `/styleguide` 404, icon 200). README gained a short
  forward-deployed story of the theme rework (recolor-only →
  researched five-vibe style systems → screenshot/axe proof →
  merge) under Design decisions; ADR-020 marked merged.
- Verified: live production HTML contains "Heritage Loom" and
  the new hero copy; branch QA run11 numbers carry over (same
  code merged unchanged).
- Next: candidate submits the Google Form (repo + live links in
  README) — target 16 Dec afternoon, deadline 23:59.

## 2026-12-16 — Brand marks: Panel T + Woven V (approval pending)

- Commits: `1dd8cca` concept checkpoint, then this wiring commit.
- Changed: fast-track logo design on `feat/logo-design` (main
  untouched, still submittable). Briefs + 3 concepts per brand in
  `assets/logo-concepts/` with greyscale sheets at 64/32/16px;
  candidate picked Panel T (Themely) + Woven V (Vestia) (ADR-021).
  Production masters in `assets/logo-final/` (audit: Panel T
  100/100, Woven V 99/100 monoline, favicon tile 99/100). Wired:
  `ThemelyMark` (`currentColor`) in the TopBar accent tile,
  `app/icon.svg` = white Panel T on teal, `VestiaMark` as the
  preview-header fallback in `--store-primary` while the store
  name is Vestia (initials tile otherwise; uploaded logos still
  override). README screenshots recaptured on this build
  (desktop/tablet/mobile at 1440×900). Verify-skill header map
  updated (maintain pass).
- Verified: typecheck/lint/43 tests/build clean; recreated
  `/tmp/opencode/qa` harness (Playwright 1.65.1, Chromium 1255):
  logo spec 5/5 — marks present at tile size, Woven V computed
  color = Heritage maroon, rename → initials + rename back →
  mark, Jewel preset → champagne `rgb(212,175,55)`, axe 0
  violations, console clean; all four captures reviewed
  (incl. Jewel header + mobile burger frame).
- Next: STOP — candidate approves screenshots, then merge
  `feat/logo-design` → main, push (Vercel prod), re-verify live,
  submit the Google Form.
- Merged: candidate approved the screenshots; fast-forward
  merged to `main` (`9c484bb`) and pushed. Production verified
  ~30s after deploy: home 200 with Panel T mark in SSR,
  `/icon.svg` serving the new white Panel T on teal,
  `/styleguide` 404. Branch deleted locally/remotely.

## 2026-12-16 — Impeccable critique + audit (dual-agent)

- Changed: judged the full app with Impeccable (web-researched
  best-in-class judge skill, ~127k stars): isolated Assessments
  A (design review) + B (63-rule detector, rendered URL scans at
  1280/390, live overlay, axe) + parent Anthropic
  frontend-design tell-audit. Critique 21/40 (Acceptable),
  technical audit 14/20 (Good): engineering core strong, UX
  completeness lagging. 56 findings (0 P0, 5 P1, 33 P2, 18 P3)
  in `.impeccable/critique/` snapshot; parent independently
  re-verified F1/F2/F26/F32 geometry and both contrast ratios
  (4.06:1 compare-at, 4.495:1 footer — axe passed both).
- Verified: detector overlay injected live (2 labels, 0 page
  errors); nested-cards warning dismissed as false positive.
- Next: candidate picks fix scope; P1s are shallow (CSS
  geometry, copy, alpha values). Submission deadline today.

## 2026-12-16 — Apply all 56 critique findings (P1→P3)

- Changed: candidate approved fixing every finding. P1s:
  rail tabs 162px→56px (flex-1 scoped to horizontal —
  specificity tie diagnosed live), picker prices back inside
  the panel (fieldset min-w-0), preset photo-replacement
  warning copy, contrast alphas (compare-at 55→68%, footer
  muted 60→72%), preview sticky at viewport bottom <lg.
  P2s: identity-first General order, counters on capped
  fields, blank-content fallbacks, broken-image error box,
  blur-revert notices x4 fields, draft status states
  (restored/corrupt/external), import confirm dialog +
  field-level zod errors, Ctrl+S, bulk select + order
  badges, click-to-edit hint, inert preview links
  tabIndex -1, disabled-section fieldsets, stacked labelled
  list rows, 16px mobile inputs, 24px checkboxes, associated
  list errors, footer focus ring by tone, sr-only h1,
  neutral disabled Save, device switch moved to canvas,
  measured-width frame caption, reduced-motion coverage.
  P3s + Help popover (H10): rounded preset cards, human font
  labels, dialog focus ring, live-region notice box,
  per-preset font preload off, ResizeObserver menu close,
  text-balance/pretty. DOCX re-verified: every Must field,
  bonus, and deliverable intact (requirements.md source).
- Verified: typecheck/lint/43 tests/build clean; Playwright
  16/16 (logo + fixes specs: geometry re-measured, Ctrl+S,
  import confirmation, blank fallbacks, axe 0, console
  clean); Impeccable detector re-scan: both contrast groups
  and both heading advisories gone, only the known
  nested-cards false positive remains. Screenshots
  recaptured (desktop/tablet/mobile + picker/Jewel/320
  reviewed). Verify-skill feature maps updated.
- Next: push main (Vercel prod), verify live, candidate
  submits the Google Form before 23:59.

## 2026-12-16 — Health check + full QA + README refresh

- Changed: post-crash (VS Code) integrity check — tree clean,
  main == origin, DOCX/prompts gitignored. Scripted DOCX
  completeness audit (34/34 items present; extraction
  re-verified identical). Fixed one residual axe incomplete:
  preview scroller is now a labelled keyboard-focusable
  region. README updated: repo tree (assets/, types/,
  .opencode/, favicon), corrupt-draft + Ctrl+S + import
  confirmation wording, Final QA results with today's
  health-check numbers (Lighthouse mobile-throttled:
  85/100/100/100, CLS 0 — supersedes the earlier desktop
  95 claim). Screenshots recaptured on the final build.
- Verified: typecheck/lint/43 tests/build clean; Playwright
  18/18; axe 0 violations + 0 incomplete; overflow 0
  offenders at 320/390/1440; Impeccable detector clean except
  known nested-cards false positive (both viewports).
- Next: push + verify production; candidate submits the
  Google Form before 23:59.

## 2026-12-16 — Maroon Heritage rename + page-scroll fix (user-reported)

- Changed: preset "Heritage Loom" → "Maroon Heritage"
  (id/label/type union/schema comment, docs/07 brief+table,
  README list, verify-skill mention); Vestia copy fixes —
  font-picker sample and hero placeholder now use the live
  clothing heading (handloom-era leftovers from the rebrand).
  History in devlog/ADRs intentionally untouched. Also fixed
  a user-reported bug: at desktop widths the document was
  page-scrollable (panel content propagated scrollable
  overflow to the viewport, docH 1518px at every viewport),
  so wheel-over-canvas scrolled the whole page leaving an
  empty void under the frame. Fix: html/body overflow hidden
  ≥64rem + the desktop root is `fixed inset-0`, so document
  height equals the viewport and only inner scrollers scroll.
- Verified: typecheck/lint/43 tests/build clean; evaluator
  dogfood spec 9/9 (fresh-load defaults incl. no handloom
  text, scroll repro at 1920/1440/1280 — docH == vh, page
  scrollY stays 0, preview scrolls internally; rename/colors/
  tabs walk/devices/persistence/reorder/keyboard/320px);
  full harness regression 26/26 after harness preset-name
  update; detector clean except known false positive;
  screenshots recaptured (Maroon Heritage card + clothing
  font sample visible).

## 2026-12-16 — Top bar deliberate two-row layout below sm (user-reported)

- Changed: the top bar's accidental flex-wrap (Save stranded
  alone on row 2 at narrow widths) replaced with a designed
  layout — below `sm`: row 1 brand/status/help, row 2
  Undo·Redo left + Discard·Save right (subtitle hidden);
  from `sm`: single row with icons-only undo/redo and short
  status text until `md` (status min-width reserved to `md`
  so 640px fits one row). Verified at 320/390 (2 rows) and
  640/768/1024/1440 (1 row, 53px header).
- Verified: topbar-check spec + dogfood/responsive/logo/
  fixes regression 26/26; lint/build clean.

## 2026-12-16 — Docs renumbered 00–07 (notes local-only)

- Changed: `07-design-system.md` → `06-design-system.md`,
  `08-qa-report.md` → `07-qa-report.md` (git mv), so the
  public sequence is continuous 00–07 with no gap where the
  gitignored interview notes sit. Live references updated
  (README, AGENTS, code comments, docs/02+04, QA report);
  dated devlog/ADR entries keep their original filenames as
  history. Interview notes stay local-only as
  `09-interview-notes.md` (gitignore updated). Also this
  round: topbar deliberate two-row layout below sm
  (fda66d2), number-field clamp notice survives own-commit
  sync (43915f8), Maroon Heritage rename (38282bb).
- Verified: grep — no stale 07-design/08-qa refs in live
  files; docs listing continuous; notes ignored+untracked.
