# 08 — QA report (pre-Milestone-8 gate)

Date: 14 Dec 2026. Method: selective pstack verification skill
(generated + proven, ADR-018) → Microsoft `playwright-cli`
(@playwright/test 1.65.1, cached Chromium 1255) exploratory
journeys with step screenshots → repeatable Playwright Test specs
in an external harness (`/tmp/opencode/qa`, not committed) →
axe-core scans per state → dogfood-style repro discipline
(retry-verify before documenting). Local skills used as review
lenses: better-accessibility (loaded), better-interface/-layout/
-colors/-typography criteria via specs and screenshots.

Runs: **prove** (CLI persistence journey) → **run1** (journey
timeouts at footer; responsive passed) → **run2** (keyboard
reorder + persistence-race discoveries) → **run3** (journey +
responsive passed; persistence spec locator bug) → **run4**
(3/3 specs passed, 18.9s). Unit suite: 38/38. Axe (WCAG 2.0/2.1
A+AA tags): **0 violations** in 5 scans (initial, color popover,
footer tab, discard dialog, mobile editor). Console in final run:
only the 2 deliberate `invalid.example` DNS failures from
broken-image steps; no page errors, no favicon 404.

Selected evidence screenshots are committed in
[`docs/screenshots/`](./screenshots/) (desktop-loaded,
device-mobile, device-tablet), recaptured on the final build. Full step screenshots/videos/traces live in
`/tmp/opencode/qa/output/run4/` (28 PNGs) during the session.

## Findings (all fixed unless marked accepted)

| ID | Sev | Finding | Evidence | Fix |
|---|---|---|---|---|
| QA-01 | Major | "Add social link" silently did nothing: new row seeded `url: "https://"` (no host) which fails the safe-URL schema, rejecting the whole array. Nav add worked (`"#"` is valid), masking it. | CLI probe: DOM click + spec timeout at Social link 3 | Seed `url: ""`; regression test (`53ab468`) |
| QA-02 | Major | Reload/close within the 300ms debounce lost the last edit (draft never written). Human-paced CLI proof passed; machine-speed spec reload exposed it. | Persistence spec run2: value reverted after reload | Flush on `pagehide` + visibility-hidden (`7f1ac2d`) |
| QA-03 | Major | Tablet frame (768px) showed desktop layout: Tailwind v4 named container variants are a compact scale (@md=28rem, @lg=32rem), not viewport breakpoints → 4 product columns + 52px hero at tablet. | Measured: cols `160px×4` at frameW 768; built CSS `@container (min-width:32rem)` for `@lg` | Explicit `@min-[48rem]`/`@min-[64rem]` variants; spec asserts tablet cols=3 (`41012fe`) |
| QA-04 | Major (a11y) | Keyboard grip reorder never engaged: dnd-kit KeyboardSensor doesn't bind to handle-only activators (Space did nothing). Buttons worked, hiding it. | CLI probe screenshots + spec keyboard step | Custom lift/arrow/drop on grip with sr status (`a0d0c29`) |
| QA-05 | Minor | Console error on every load: `favicon.ico` 404. | playwright-cli console | `app/icon.svg` (`6029b27`) |
| QA-06 | Minor | Default hero photo was an abstract paint texture (off-brand); first replacement (saree) cropped to an unrelated detail in the tall hero panel. | Screenshots run1 `01`, prove `01` | Apparel-rack photo; judged by screenshot (`6029b27`, `18be78f`) |
| QA-07 | Minor | Icon-rail tab labels truncated ("Hero S…", "Featur…") desktop + mobile. | Screenshots run1/prove | 76px rail, wrapping labels overturning base `whitespace-nowrap` (`6029b27`, `18be78f`) |
| QA-08 | Minor | Invalid fields kept a teal focus border — danger state indistinguishable at a glance. | Screenshot run1 `03` | Stacked `aria-invalid:focus-visible` danger border (`6029b27`) |
| QA-09 | Minor | Hero image-fallback tile was a stark block with one small letter. | Screenshot run1 `09` | Initial + store-name tile (`6029b27`) |
| QA-10 | Minor | Store name truncated in mobile preview header (nav row squeezed it). | Screenshot run1 `16` | Header stacks name above nav below 48rem (`41012fe`) |
| QA-11 | Minor | Save-status region had no accessible name and shares `role=status` with dnd-kit's live region (spec strict-mode collision; SR ambiguity). | Spec run2 strict-mode error | `aria-label="Save status"` (`6029b27`) |

Spec-side bugs found and fixed in the harness (not app): status
locator strictness, footer text ambiguity (textarea vs preview),
Radix `alertdialog` vs `dialog` role, invalid-import message
expectation, missing action timeouts. The generated verification
skill's feature-map Gotchas were updated with QA-01/02/03/06
lessons (maintain pass).

## Accepted nits (deferred to Milestone 8 polish, if time)

- Mobile editor top bar wraps to ~4 rows (undo/redo, badge,
  Discard, Save, device control): functional and labelled, but
  tall. Candidate: icon-only device control under 420px.
- Disabled primary buttons at 50% opacity read pale-mint; the
  adjacent status text carries the reason (by design, docs/07).
- Product 4 image (white pillow on mustard) reads as bedding —
  plausible home textile, not changed.
- Axe is a floor, not a certificate: keyboard tasks (tabs, grip
  lift/arrows, shortcuts, dialog focus/Escape) were exercised by
  spec/CLI, but no full tab-order recording or real screen-reader
  pass was performed. Full-tab-order walk is a Milestone 8
  candidate if time allows.

## Verified working (spec-evidence)

Presets + font switching restyle preview instantly; invalid hex
rejected with error and preview stability; announcement
toggle/text; logo broken-URL initials fallback + upload
persistence (data-URL in draft after reload); nav CRUD; hero
toggle/copy/upload/button-URL safety; featured count clamp,
picker order, empty state; footer social CRUD incl. platform
select; device frames 390/768/fluid with mid-morph retargeting;
click-to-edit (hero/footer/header mapping); button + keyboard
reorder (mouse drag specs pass); undo/redo buttons + shortcuts
(outside fields) vs native undo (inside fields); discard dialog
(focus on Keep editing, Escape cancels, confirm reverts + clears
history); Save/draft reload cycle; export download parses and
matches state, import round-trips, invalid import leaves state
untouched with an error notice; responsive editor 390/768 with
no horizontal overflow (asserted).

## Branch addendum: preset v2 + Vestia rebrand (run11, 14 Dec 2026)

Full gate re-run on `feat/style-presets-v2` after presets v2.1
(separated palettes, dark Midnight Jewel, per-preset hero photos,
burger menu) and the Vestia clothing & accessories rebrand:

- **Specs 4/4 pass** (dogfood incl. burger open/Escape-focus/
  link-close steps, persistence, responsive, preset tour with
  computed paper/radius/case/hero-image asserts per preset).
- **Axe:** 0 violations — 5 dogfood states + 5 preset states.
  This caught and fixed dark-card gallery text contrast and
  motivated the `--store-ink` threading for the dark preset.
- **Console:** no page errors; 3 `ERR_NAME_NOT_RESOLVED` entries
  from deliberate invalid-image probes/external hosts.
- **Unit:** 43/43 (preset contrast lock incl. dark pairs,
  schema migration, social-seed regression).
- **Lighthouse (local production build, single run):**
  Performance 95, Accessibility 100, Best Practices 100,
  SEO 100 — LCP 0.8s, CLS 0.001, TBT 260ms.
- **Visual:** preset contact sheet reviewed — five presets read
  as five different shops (maroon/gold split, grayscale centered
  gallery, acid-lime stacked street, lilac centered blush,
  dark navy/emerald jewel). Known nit: Blush hero photo's red
  bags sit slightly off-palette; accepted as fashion content.
- Mobile top-bar nit from above partially addressed (icon-only
  device labels <420px; now 3 rows at 390px).

## Addendum — 16 Dec 2026 health check (post-critique build)

- DOCX completeness: all 34 brief items verified in code
  (scripted checks over form-config/schema/reducer/preview);
  requirements.md re-verified identical to the DOCX
  (2,777 alphanumeric chars). Repo clean, main == origin.
- Gate: typecheck/lint clean, unit 43/43, build clean.
- Browser: Playwright 18/18 (logo marks, 56-fix verifications,
  axe-detail, overflow). Overflow offenders 0 at 320/390/1440.
  Axe: 0 violations, 0 incomplete after making the preview
  scroller a labelled keyboard-focusable region (the prior
  scrollable-region incomplete is resolved; dnd-kit
  aria-describedby incomplete already fixed in the 56-fix pass).
- Impeccable detector (1280x800 + 390x844): only the known
  nested-cards false positive; both contrast groups clean.
- Lighthouse local (simulated mobile throttling): Perf 85,
  A11y 100, BP 100, SEO 100; CLS 0, TBT 190ms, LCP 3.9s
  simulated (remote hero photo). Earlier desktop-run numbers
  (95/0.8s) superseded by this measured run.
