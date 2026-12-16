# 03 — Decisions (ADR log)

Format: Decision / Why / Rejected alternative. Status: Accepted
unless noted. Gate 1 (research) approved 14 Dec 2026; ADRs 010–011
approved conditionally on DOCX compatibility (verified in
`01-requirements.md`).

## ADR-001 — Local-only files are never committed

- **Decision:** the assessment DOCX and both agent prompt files
  live only on disk: `.gitignore`d and untracked. `requirements.md`
  (the extracted DOCX) is committed instead.
- **Why:** internal working files are not submission artifacts;
  the public repo should contain the product and its real docs.
- **Rejected:** committing the DOCX/prompts for provenance.
  Note: commit `8735cd9` (before this rule) contains the two
  prompt files in history; HEAD no longer does. History purge
  requires an explicit user instruction (force-push).

## ADR-002 — npm is the package manager

- **Decision:** npm (Node v24.22.3, npm 11.19.1 in this env).
- **Why:** pnpm and bun are not installed; installing a package
  manager pre-freeze is unjustified risk for a standard build.
- **Rejected:** pnpm/bun (unavailable); yarn (same class, no gain).

## ADR-003 — Libraries: shadcn/Radix, dnd-kit, motion, zod, native color

- **Decision:** shadcn/ui (Radix primitives) for components;
  `@dnd-kit/core` for reorder; `motion` for animation; `zod` for
  validation; native `<input type="color">` + hex field + swatches.
  Versions pinned at scaffold from the 14 Dec 2026 `npm view`
  check (next 16.5.1, react 19.3.1, tailwindcss 4.3.5, motion
  15.0.2, dnd-kit 6.3.1, zod 4.6.7, vitest 5.1.2).
- **Why:** all are DOCX-allowlisted ("Shadcn UI, Radix UI, Framer
  Motion, or other suitable libraries"); Radix gives the APG
  keyboard/focus behaviour for tabs/dialogs/popovers; zod doubles
  as the localStorage/import parser; native color avoids a
  dependency and its a11y rebuild.
- **Rejected:** MUI (visual mismatch, weight); `@hello-pangea/dnd`
  (heavy legacy model); native HTML5 DnD (touch/keyboard poor);
  valibot (unfamiliar API); `react-colorful` (a11y DIY); full
  palette libraries (overkill for two colors).

## ADR-004 — State: useReducer + Context + history wrapper

- **Decision:** one typed `useReducer` in a context provider with a
  `{past, present, future}` history wrapper; no external store.
- **Why:** the DOCX explicitly says "React Hooks for state
  management"; a pure reducer is unit-testable and makes
  undo/redo/discard semantics explicit and interview-defensible.
- **Rejected:** Zustand (external store reads against the DOCX
  wording; history still custom); many `useState`s (drift toward
  the giant-component failure the DOCX warns against).

## ADR-005 — Persistence: draft autosave + saved snapshot

- **Decision:** draft (`themely-theme-draft-v1`) autosaves on every
  change (300 ms debounce, post-commit effect); saved snapshot
  (`themely-theme-saved-v1`) changes only via Save. Dirty =
  deep-unequal. Discard (confirmation dialog) reverts draft →
  saved and clears history. Only `present` config is persisted —
  never undo history. All loads/imports zod-parse with fallback
  to defaults.
- **Why:** reload-survival (DOCX: browser storage) *and* a real
  discard semantic (DOCX bonus) *and* Shopify-style save behaviour,
  with instant preview always reflecting the draft. No DOCX clause
  requires autosave-equals-save.
- **Rejected:** single autosave (discard dialog becomes meaningless
  or fake); explicit-save-only (a reload loses work, contradicting
  the browser-storage expectation).

## ADR-006 — History coalescing per field, caller-supplied timestamps

- **Decision:** same-`coalesceKey` `field/set` actions within
  800 ms merge into one undo step; discrete actions always push.
  `at` is carried in the action so the reducer stays pure.
- **Why:** per-keystroke undo is unusable; per-field undo matches
  user intent ("undo my heading edit"). Caller timestamps keep
  tests deterministic (no `Date.now()` in the reducer).
- **Rejected:** commit-on-blur history (preview must stay instant);
  impure `Date.now()` inside the reducer (untestable).

## ADR-007 — Store theming scoped to the preview wrapper

- **Decision:** store colors/fonts are CSS variables set inline on
  the preview wrapper only; editor tokens live in Tailwind
  `@theme`. Readable text on primary is computed by luminance.
- **Why:** DOCX requires CSS variables for dynamic colors; scoping
  guarantees editor↔store separation and fast, flicker-free updates.
- **Rejected:** setting variables on `:root` (leaks into editor);
  Tailwind theme mutation at runtime (not supported cleanly).

## ADR-008 — Store fonts: preview-only pairings via next/font variables

- **Decision:** 3–4 font pairings (ids in `02-architecture.md`,
  final labels in Phase 3) loaded once in the root layout as
  `next/font` CSS variables; the preview wrapper references the
  active pairing. The General-tab control is a single select.
- **Why:** the picker visibly changes the storefront (DOCX Must)
  without touching editor typography; variable fonts keep payload
  sane and builds static.
- **Rejected:** runtime Google Fonts `<link>` injection (FOUC,
  stringly-typed); system-font stack list (changes barely visible,
  reads as unfinished).

## ADR-009 — Device preview via container queries, not media queries

- **Decision:** frame width changes per mode (100%/768px/390px);
  storefront layout switches on `@container` breakpoints.
- **Why:** in a real desktop browser the *frame* is narrow while
  the viewport is wide — media queries would lie. This is the
  behaviour evaluators probe when toggling Desktop/Mobile.
- **Rejected:** viewport media queries for the preview (wrong
  signal); scaling transforms (blurry, breaks interaction).

## ADR-010 — Reorder scope: hero ↔ featured movable, frame fixed

- **Decision:** `sectionOrder` contains only `"hero" | "featured"`.
  Announcement bar, header and footer are structurally fixed.
  Drag uses dnd-kit with up/down button alternatives.
- **Why:** approved at Gate 1; the DOCX bonus requires
  reordering *of storefront sections* without mandating all
  sections; fixed chrome matches real theme editors and keeps the
  tab↔section mapping stable. No clash (see `01-requirements.md`).
- **Rejected:** all sections movable (header/footer dragging
  breaks the frame metaphor and tab mapping for little gain);
  drag-only (fails WCAG 2.5.7 — needs the button alternative).

## ADR-011 — Image uploads: object-URL preview + persisted downscaled data-URL

- **Decision:** local file → immediate `createObjectURL` preview →
  canvas downscale (max 1600px edge; JPEG 0.82, PNG kept for
  transparency) → data-URL stored in the draft config
  (logo/hero fields), capped ~400 KB. Oversize or storage failure
  keeps the session preview and leaves the persisted URL field
  untouched, with an inline note.
- **Why:** satisfies the bonus ("preview using local file
  selection, no upload API") *and* the DOCX's browser-storage
  expectation (upload survives reload when feasible), with no
  backend. No clash.
- **Rejected:** session-only object-URL (lost on reload — reads as
  a bug if the evaluator reloads); raw FileReader data-URL
  (multi-MB photos blow the ~5 MB localStorage quota and break
  *all* persistence silently).

## ADR-012 — Dynamic renderer is config-driven, whole-array lists

- **Decision:** `lib/form-config.ts` declares tabs/groups/fields;
  `DynamicField` renders by `kind`. List fields (nav, social)
  dispatch whole new arrays; text rows coalesce in history.
- **Why:** the renderer is itself a named DOCX bonus — it must be
  genuinely reusable (new field = config entry), and whole-array
  updates keep one validation path (zod array schemas).
- **Rejected:** five hand-written tab forms (renderer bonus faked);
  per-item reducer actions (action-union bloat for no benefit).

## ADR-013 — User images are plain `<img>` with fallbacks; safe URLs only

- **Decision:** no `next/image` for user URLs; `onError` fallbacks
  (initials tile / solid secondary / product initial tile); link
  and image URLs allow `http(s):`, root-relative, `#` only.
- **Why:** arbitrary hosts can't be allowlisted for
  `next/image` without config churn; broken URLs are certain in
  evaluation, so fallbacks are Must-grade polish, not decoration.
- **Rejected:** `next/image` with broad `remotePatterns` (build
  config + runtime cost for user content); trusting raw URLs
  (`javascript:` injection into preview links).

## ADR-014 — Accessibility: native/Radix first, drag always has buttons

- **Decision:** per `02-architecture.md` a11y section — real
  labels, Radix APG keyboard models, `focus-visible` token rings,
  stable `role="status"` save region, AlertDialog focus
  management, up/down alternatives to drag, reduced-motion opt-in.
- **Why:** the DOCX demands a polished UX; keyboard/screen-reader
  operability is the difference between "looks accessible" and is.
- **Rejected:** mouse-first custom widgets with ARIA paint-on;
  drag-only reordering (WCAG 2.5.7 failure).

## ADR-015 — No Playwright/e2e before the 15 Dec Must freeze

- **Decision:** verification = Vitest unit tests (reducer, history,
  persistence, color, image validation) + typecheck/lint/build +
  manual browser checks at each gate.
- **Why:** no browser tooling exists in this environment; adding
  Playwright + config pre-freeze trades Must-feature time for
  harness comfort with two days left.
- **Rejected:** installing Playwright now (revisit post-freeze
  only if time remains); no tests at all (reducer/history is
  exactly the logic that needs them).

## ADR-016 — Missing design-reference files are superseded, not invented

- **Decision:** `design-system.md`/`tokens.json` (qubegrid.com
  measurements) do not exist and will not be reconstructed. Phase 3
  designs from `opencode-design-prompt.md`'s stated values and the
  minimal Shopify-theme-editor pivot.
- **Why:** fabricating "measured" values would be dishonest and
  pointless; the pivot gives a coherent direction.
- **Rejected:** web-scraping qubegrid.com to rebuild tokens
  (time cost, and copying a real brand's look against the brief's
  spirit); blocking Phase 3 on missing files.

## ADR-017 — Neutral palette aligned to live-site cues; teal kept (Option A)

- **Decision:** after inspecting qubegrid.com on 14 Dec 2026
  (homepage HTML/CSS only), editor neutrals moved from warm-tinted
  to pure greys (`#FAFAF9` app, `#141414` ink, `#5E5E5E` secondary,
  `#E8E8E4` hairlines), Geist headings to 500 weight with
  −0.02…−0.025em tracking, frame shadow to ring-plus-soft-long
  values, and input focus gained a 4px accent halo token. The
  accent stays Themely teal `#0E7C66` — the company blue `#2F5BFF`
  was measured (white text 5.17:1) but not adopted.
- **Why:** the evaluator's own product language is calm white/grey
  with hairlines and tight Geist tracking; aligning neutrals makes
  the submission feel native to their dashboard without copying
  brand assets. Teal preserves our own identity per ADR-016 and
  the brief ("own identity", do not copy QubeGrid).
- **Rejected:** switching accent to `#2F5BFF` (offered as Option B;
  reads as copying the company system; reversible later via the
  single semantic token if ever wanted); copying their muted
  `#9A9A96` / border `#E2E2DE` values (fail AA text / 1.4.11 —
  ours stay stricter); glass-blur header, gradients, uppercase
  labels (against our lint rules in `docs/07-design-system.md`).

## ADR-018 — Selective pstack verification skills; Playwright 1.65.1 harness

- **Decision:** adopted pstack (backnotprop mirror, installed
  globally for OpenCode via the skills CLI) **selectively**:
  `create-verification-skill` + `maintain-verification-skill` and
  the prove-it-works / fix-root-causes / test-behavior principles.
  Generated `.opencode/skills/verify-themely/` (Launch/Doctor/
  Drive/Evidence/Cleanup + 8-file feature map), proved it on the
  persistence journey, then ran the QA gate (`docs/08-qa-report.md`)
  driven by Microsoft `playwright-cli` from @playwright/test
  **1.65.1 pinned in an external `/tmp` harness** (matches cached
  Chromium 1255 exactly — no browser download, zero repo deps),
  plus @axe-core/playwright scans.
- **Why:** pstack's generated-skill discipline (real user paths,
  evidence standards, prove-before-handover, maintain pass)
  caught 11 real findings (4 major) that builds/unit tests could
  not — see QA report. The mirror is harness-agnostic and
  installs into OpenCode; the official Cursor pstack's
  poteto-mode/model-panel machinery does not fit this session.
- **Rejected:** wholesale pstack (47 skills, Cursor model routing,
  context bloat against our AGENTS workflow); no-session/pstack's
  bundled `browse` binary (needs Bun — absent here — plus a
  `curl|bash` install and Claude-hardcoded paths, duplicating
  playwright-cli/agent-browser); Playwright MCP / Chrome DevTools
  MCP (token-heavy persistent servers for a shell-capable agent;
  Lighthouse via CLI if needed); Anthropic webapp-testing
  (Python-only, no assertion suite); committing the QA harness
  into the repo (test-only deps and artifacts stay in `/tmp`;
  selected screenshots live in `docs/screenshots/`).

## ADR-019 — Presets v2: five vibes via a persisted style object

- **Decision:** presets (Heritage Loom default, Monochrome
  Gallery, Street Bold, Blush Soft, Midnight Jewel) each set
  colors + font pairing + a full `style` object in `ThemeConfig`
  (paper, button/card radii, card image ratio, heading
  case/tracking, hero layout split/stacked/centered/flipped,
  header layout split/centered, footer tone, density), consumed
  as scoped `--store-*` variables. Schema-defaults the style for
  pre-v2 drafts. Designed direction-first (docs/07 briefs) with
  frontend-design, taste-skill dials, Impeccable critique, and
  ui-ux-pro-max searches (rejected as too generic; palettes
  grounded in QubeGrid niche templates + BD handloom references).
  Built on branch `feat/style-presets-v2` for screenshot approval
  before merge.
- **Why:** v1 presets differed only in two colors + font, so all
  four storefronts read as the same shop recolored. Modern preset
  systems (Concourse/Masthead dimensions) vary layout, shapes,
  ratios, and density — that variance is the standout, and each
  preset now reads as a different store at a glance. Contrast is
  locked by unit test (every preset ≥4.5:1 both pairs).
- **Rejected:** recolor-only presets (the v1 problem); dark-paper
  presets (would force a dual ink system through every preview
  component for one vibe); per-preset section/layout rewiring
  (layout variants via style fields give the visible difference
  without forking section components); new font families per
  preset (existing four loaded pairings reused — differentiation
  carried by case/tracking/shape/palette).

## ADR-020 — Presets v2.1: separated hues, dark Jewel, per-preset hero photos, burger menu

- **Decision:** after the v2 screenshot tour the candidate asked
  for stronger separation (palettes felt similar), a burger menu
  in the mobile preview, and a hero photo per preset matched to
  its palette. Palettes were re-grounded (ui-ux-pro-max color
  searches run; generic results rejected, hues instead taken
  from researched sources and lightness adjusted until every
  rendered pair measured AA): Heritage maroon/gold kept, Street
  secondary butter→acid lime `#BEF264`, Blush rose-plum→lilac
  `#6D5CA8`, and Midnight Jewel inverted to a true dark preset
  (champagne primary on `#0D1526` paper, emerald secondary,
  `--store-ink` token consumed across preview components,
  product cards stay light surfaces). Each preset gained
  `heroImageUrl` (applied like colors on preset apply, clearing
  any uploaded photo) chosen by screenshot: knitwear rail,
  boutique rack (grayscale-treated in Gallery), court sneakers,
  pink brushes, pearl necklace. Header gained a burger
  disclosure below 48rem (desktop nav row hidden there; Escape
  closes from button or panel and refocuses the button).
- **Why:** preset identity is the standout surface of this
  submission; five vibes must read as five different shops in a
  screenshot grid (verified: tour contact sheet), and a dark
  preset is the single strongest separator available. Hero
  photos that share the palette/material sell the vibe before
  any copy is read.
- **Rejected:** keeping all-light papers (the similarity problem);
  another light navy/gold Jewel (gold secondary duplicated
  Heritage's); CSS-filter-only differentiation without palette
  separation; hiding the mobile nav row without a burger
  (content reachable only past a scroll edge).
- **Status:** merged to `main` 14 Dec 2026 (fast-forward after
  branch QA run11 + screenshot approval); production verified
  serving Heritage Loom/Vestia.

## ADR-021 — Brand marks: Panel T (Themely) + Woven V (Vestia)

- **Decision:** two designed mono marks, built fast-track with the
  `logo-design` skill (briefs + rejected concepts in
  `assets/logo-concepts/`, masters in `assets/logo-final/`):
  Themely = **Panel T** (split crossbar = two editor panels,
  preview stem) as a `currentColor` component in the TopBar accent
  tile and as white-on-teal in `app/icon.svg`; Vestia = **Woven V**
  (one thread, one break where the right arm passes under) as a
  monoline `currentColor` component. The Vestia mark renders as
  the preview header fallback (color `--store-primary`, so it
  tracks every preset including dark Jewel) only while the store
  name is Vestia — other names keep the generic initials fallback,
  and an uploaded logo (ADR-013) overrides both.
- **Why:** the placeholders (letter tile, favicon T, initials
  circle) read as unfinished in the two most-screen-shot surfaces
  (browser tab, editor top bar, store header). Panel T encodes
  "what you edit is what publishes" and stays legible at 16px;
  Woven V is clothing-specific without drawing a garment. Both
  audit 99–100/100 with the skill's SVG auditor and were picked
  by the candidate from 3-concept sheets per brand.
- **Rejected:** Frame T / Slanted T and Folded V / Thread Loop V
  (built and scored, kept in `assets/logo-concepts/`); a Vestia
  mark for every store name (wrong identity after a rename — the
  initials fallback is the generic default); filled-outline
  conversion of the Woven V strokes (deliberate monoline variant —
  in-browser `currentColor` strokes scale with the viewBox; the
  library's monoline technique); live text inside either mark
  (wordmarks stay HTML text beside the symbol).
