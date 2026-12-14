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

## To fill during the build

- [ ] Primitives: why shadcn/Radix (copy-in ownership vs runtime lib)
- [ ] Color input: native picker + hex sync (validation states)
- [ ] Image uploads: downscale→data-URL (quota reasoning, ADR-011)
- [ ] Fonts: next/font variables, preview-only pairings (ADR-008)
- [ ] Tests: what reducer/history tests prove, what they cannot
- [ ] Deployment: early Vercel shell, then final; public checks
- [ ] AI use: what was generated, what was reviewed/changed by me,
      key architecture decisions I can defend (README mirror)
