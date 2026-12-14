# 06 — Interview notes

Template per major piece: **What** it is, **Why** this way,
**Trade-off** accepted, **Defend-it-with** (the concrete fact/test
to cite). Seeded during Phases 1–2; completed during the build and
at ship time. Written so every claim can be backed by a doc, ADR,
test, or commit.

## State management — useReducer + Context + history wrapper

- **What:** single typed reducer over `ThemeConfig`, context
  provider, `{past, present, future}` history in the same state.
- **Why:** the brief asks for React Hooks; a pure reducer makes
  undo/redo/discard explicit and unit-testable without a browser.
- **Trade-off:** more upfront design than Zustand; history logic
  is ours to write and test — which is the point of the exercise.
- **Defend it with:** `reducer.ts` tests (undo/redo/coalesce/discard
  sequences); ADR-004.

## History coalescing (one undo = one field edit)

- **What:** same-field edits within 800 ms merge; discrete actions
  always push. Timestamps travel in actions.
- **Why:** per-keystroke undo is unusable; `Date.now()` inside a
  reducer would make it impure and untestable.
- **Trade-off:** coalescing window is a heuristic; the caller must
  supply `at` + `coalesceKey` consistently.
- **Defend it with:** deterministic tests with fixed timestamps;
  ADR-006.

## Persistence — draft autosave + saved snapshot

- **What:** `themely-theme-draft-v1` autosaves; 
  `themely-theme-saved-v1` changes only on Save; dirty = deep-equal
  check; Discard reverts to snapshot and clears history.
- **Why:** reload-survival and a *real* discard semantic, mirroring
  Shopify's save-bar behaviour; preview always reflects the draft.
- **Trade-off:** two keys + an explicit Save button to explain;
  presets/imports are draft-only until saved.
- **Defend it with:** manual reload/save/discard/undo-resurrect
  check at freeze; parse-fallback tests; ADR-005.

## Scoped theming + computed contrast

- **What:** store colors/fonts as CSS variables on the preview
  wrapper only; readable text color from a luminance helper.
- **Why:** DOCX requires CSS variables; scoping prevents editor
  leakage and gives instant, flicker-free updates.
- **Trade-off:** preview components consume `var(--store-*)` via
  arbitrary values — slightly less discoverable than theme tokens.
- **Defend it with:** contrast helper tests (known hex pairs);
  changing primary in the UI restyles only the storefront.

## Dynamic form renderer

- **What:** tabs/groups/fields declared in `form-config.ts`;
  `DynamicField` renders by kind; new field = config entry.
- **Why:** the renderer is a named bonus — it must be genuinely
  reusable, and uniformity keeps labels/errors/a11y consistent.
- **Trade-off:** config typing (discriminated unions) is the
  fiddliest TypeScript in the app; exotic fields (product picker)
  still need bespoke components behind the same interface.
- **Defend it with:** adding a field touches config only — demo it.

## Device preview via container queries

- **What:** frame width 100%/768px/390px; storefront responds to
  `@container`, editor responds to viewport media queries.
- **Why:** media queries would report the browser window, not the
  frame — the classic bug in theme-editor clones.
- **Trade-off:** container-query support is modern-browser only;
  acceptable for this brief.
- **Defend it with:** resizing the browser window does not change
  the storefront layout; toggling Mobile inside a wide window does.

## Drag-and-drop with a keyboard alternative

- **What:** dnd-kit for hero↔featured reorder plus visible up/down
  buttons doing the same thing.
- **Why:** WCAG 2.5.7 — every drag needs a single-pointer
  alternative; buttons also expose the action to screen readers.
- **Trade-off:** two code paths to keep in sync (same reorder
  action underneath).
- **Defend it with:** keyboard-only reorder walk at the a11y pass;
  ADR-010/014.

## Primitives: shadcn/ui (Radix) copy-in components

- **What:** Button/Tabs/Badge/AlertDialog/Input/Label/Textarea/Switch/Select/Checkbox/Popover/Field are vendored source in `components/ui/`, restyled to our tokens.
- **Why:** Radix gives APG keyboard/focus behaviour (tabs arrows, dialog trap/restore, popover origin) that hand-rolled widgets get wrong; copied source means the evaluator reads our code, not a black-box lib.
- **Trade-off:** we own upgrades and restyling (e.g. checked-state variants had to match Radix's actual `data-state` attributes — QA-12).
- **Defend it with:** `components/ui/*` variants mapped to docs/07 tokens; ADR-003.

## Color input: native picker + hex sync

- **What:** swatch popover (presets + native `<input type=color>`) beside a mono hex field; local draft state, commits only valid hex.
- **Why:** native picker is keyboard/screen-reader correct for free; the hex field gives precision; invalid text shows an announced error and leaves the preview untouched.
- **Trade-off:** OS picker UI varies; draft-vs-committed sync on external changes (preset/undo) needs the render-time resync pattern.
- **Defend it with:** invalid-hex spec step + screenshot (`docs/screenshots/color-popover.png`); ADR-003.

## Image uploads: downscale → data-URL

- **What:** file → immediate object-URL preview → canvas downscale (≤1600px, JPEG/PNG) → data-URL stored in the draft when ≤~400KB encoded, else session-only with a notice.
- **Why:** localStorage quota (~5MB) is shared with the whole config; raw FileReader data-URLs blow it and silently break all persistence.
- **Trade-off:** large photos don't survive reload (preview still works); canvas re-encode costs a moment per upload.
- **Defend it with:** spec upload step (draft contains `data:image` after reload); ADR-011.

## Fonts: next/font variables, preview-only pairings

- **What:** editor Geist + DM Sans; store pairings (Playfair/Inter, Manrope/Inter, Poppins/Inter, Quicksand/DM Sans) loaded once as CSS variables, applied via `--store-font-*` on the preview wrapper.
- **Why:** the picker visibly changes the shop (a DOCX Must) without touching editor typography or injecting runtime stylesheet hacks.
- **Trade-off:** all pairings download up front (weights trimmed to what we render); switching is a variable swap, not a reload.
- **Defend it with:** FontSelect live sample + spec font-switch screenshots; ADR-008.

## Tests: what they prove, what they cannot

- **What:** 38 Vitest unit tests (reducer/history/coalescing/discard semantics, persistence parse-fallback + quota tolerance, contrast, URL safety, shortcuts, image validation) plus a Playwright dogfood/axe pass during QA (external harness, findings in `docs/08-qa-report.md`).
- **Why:** pure-logic bugs (undo semantics, quota, contrast) are exactly what unit tests catch deterministically; browser journeys catch what units cannot (focus, drag, dialogs, layout).
- **Trade-off:** browser specs were kept outside the repo (ADR-015/018) — the committed proof is the unit suite + verify skill + QA report, not a runnable e2e suite. Honest limitation.
- **Defend it with:** `npm test` (38 pass); QA-01…11 regression stories in docs/08.

## Deployment: early shell, then final

- **What:** Vercel project `themely` created at Slice 3, shell deployed and curl-verified public before features existed; GitHub-connected for auto-deploy on push to `main`.
- **Why:** de-risks the two deliverables (repo + live link) on day one; every later slice is a redeploy, never a big-bang launch.
- **Trade-off:** early public shell was a placeholder — acceptable because final submission is graded at the deadline state, and each push since has been verified.
- **Defend it with:** live URL + commit history (small conventional commits per slice); devlog deploy entries.

## AI use: generated vs reviewed/changed by me

- **What:** an AI coding agent (OpenCode) generated most code, docs, and copy inside a gated phase workflow I directed: I set the architecture constraints (hooks reducer, draft/saved model, config-driven forms, scoped theming), approved each gate, and browser-reviewed every slice.
- **Why:** speed with verifiability — each slice ended in a check I could see (screenshots, specs, builds), and the QA gate existed precisely to catch agent mistakes (it found 11, incl. a dead add-button and a state-variant bug the agent initially shipped).
- **Trade-off:** I own the judgment calls and the fixes; “the AI wrote it” is never the defence for a design choice — docs/03 ADRs record the reasoning per decision.
- **Defend it with:** README “How I built this”, ADR log, devlog per-slice entries, QA report with before/fix evidence.
