# 00 — Research (Phase 1)

Status: complete, awaiting STOP-gate approval. No app code written.
Date: 14 Dec 2026. Deadline: 16 Dec 2026, 11:59 PM (`requirements.md`).

## Inputs and method

- `requirements.md` was created first, by extracting
  `Frontend Developer – Technical Assessment.docx` (kept local, never
  committed). Verification: alphanumeric character sequence of
  `requirements.md` is identical to the DOCX (2,777 chars, same order;
  only whitespace/punctuation/heading splits differ).
- Environment checked by running the tools, not assumed:
  Node v24.22.3, npm 11.19.1, Vercel CLI 65.15.0 logged in as
  `srabon-bot`, `gh` 2.104.0 logged in to GitHub as `Srabon-bot`.
  pnpm and bun are **not installed**, so npm is the package manager.
- Library versions checked with `npm view` on 14 Dec 2026:
  `next` 16.5.1, `react`/`react-dom` 19.3.1, `tailwindcss` 4.3.5,
  `motion` 15.0.2, `@dnd-kit/core` 6.3.1, `zod` 4.6.7,
  `vitest` 5.1.2. Re-check and pin at scaffold time (Phase 4).

## 1. Agent skills and tooling

Available skills in this environment (from the harness catalog), and
the plan for each. Nothing needs installing. Skills marked "Phase N"
will be loaded when that phase starts, not now.

| Skill | Use? | Why / when |
|---|---|---|
| `frontend-design` | Yes — Phase 3 | Distinct, non-templated design direction for editor + storefront. |
| `emil-design-eng` | Yes — Phases 3–4 | Component polish: popover origin, press/hover/focus states, restrained motion. Directly relevant to the color picker and device switch. |
| `shadcn` | Yes — Phase 4 | Scaffold and add Radix-based primitives (tabs, dialog, switch, popover) consistently. |
| `better-accessibility` | Yes — Phases 2 + 5 | A11y requirements in architecture (labels, tab keyboard model), then the formal pass (focus, contrast, reduced motion). |
| `animate` | Yes — Phase 4 | Device-mode width transition and section mount motion, with interruption/reduced-motion rules. |
| `better-colors` | Yes — Phase 3 | Verify editor palette and computed store text-on-primary contrast to WCAG AA. |
| `better-typography` | Yes — Phase 3 | Editor vs storefront type scales, store font pairings. |
| `ui-ux-pro-max` | Optional — Phase 3 | Lookup only (palettes, font pairings) if `frontend-design` leaves gaps; not governing, to avoid conflicting guidance. |
| `avoid-ai-writing` | Optional — Phase 6 | Final skim of README for AI-writing tells. |
| `landing-page-design` | No | This is a dashboard/editor app, not a marketing landing page; its conversion-page rules would mislead. |
| `find-animation-opportunities` | No | Read-only audit conflicts with the locked build plan; `animate` covers motion decisions instead. |
| `ask-sonner` | No (unless toasts adopted) | Current plan uses an inline save/dirty status + `aria-live`, no extra toast dependency. Revisit only if Phase 2 introduces toasts. |
| `better-interface`, `better-layout` | Optional — Phase 5 | Responsive-editor review if time remains after the a11y pass. |
| `opencode`, `report` | No | About the agent/tooling itself, not this product. |

Tooling notes:

- Harness tools available and sufficient: file read/write/edit,
  shell, git, `gh`, Vercel CLI, web search/fetch.
- No browser-automation or Playwright tool is available in this
  environment. Verification = typecheck/lint/build/test scripts plus
  the user's browser check at each gate. Adding Playwright is a
  Phase 5 decision requiring an ADR; not recommended before the
  15 Dec Must freeze.

## 2. Libraries

One-line trade-off per option, then the recommendation.

### Component primitives

- shadcn/ui + Radix: copy-in components we own, accessible Radix
  primitives underneath, but initial setup and theming work.
- Radix only, hand-styled: full control, but we rebuild every
  component's styling and states ourselves.
- MUI: batteries included, but heavy and its visual language fights
  the minimal editor direction.
- **Recommend: shadcn/ui + Radix** (Tabs, Switch, Select, Popover,
  AlertDialog, Button, Input). Matches the DOCX allowlist.

### Drag-and-drop (section reordering)

- dnd-kit: modular sensors (mouse/touch/keyboard), small core, good
  fit for a simple vertical section list.
- `@hello-pangea/dnd`: familiar `react-beautiful-dnd` API, but a
  large legacy model for what is a one-list reorder.
- Native HTML5 DnD: zero dependency, but poor touch and keyboard
  support — an accessibility regression.
- **Recommend: dnd-kit** with `KeyboardSensor`, a visible drag
  handle, and non-drag up/down controls as the keyboard path.

### Animation

- `motion` (the successor package to Framer Motion, which the DOCX
  names): React 19/Next-ready, smallApi for our few transitions.
- `framer-motion` package name: same lineage, older branding.
- CSS transitions only: no dependency; width transitions are easy in
  CSS, but mount/exit choreography gets manual.
- **Recommend: `motion`, used sparingly** — device-frame width and
  preview section mount only, disabled under `prefers-reduced-motion`.

### Validation

- zod: one schema gives runtime parsing for persisted state and URL
  fields plus inferred TypeScript types.
- valibot: smaller and modular, but a less familiar API for reviewers.
- Hand-written guards: no dependency, repetitive and error-prone.
- **Recommend: zod**, including validating localStorage content on
  load with fallback to defaults.

### Color input

- Native `<input type="color">` + synced hex text field + swatches
  inside a Radix Popover: free native picker, good keyboard/screen-
  reader behaviour, OS-dependent picker UI.
- `react-colorful`: tiny and controlled, but we must build all
  a11y/keyboard behaviour ourselves.
- Full palette library: more than we need for two theme colors.
- **Recommend: native color input + hex field + preset swatches**,
  wrapped in a popover. No extra dependency.

### State

- `useReducer` + Context + history wrapper: pure, testable reducer;
  directly matches the DOCX "React Hooks for state management"; we
  write the history logic ourselves (good interview material).
- Zustand: less boilerplate, but an external store reads against the
  DOCX hooks wording, and history still needs custom code.
- Many `useState`s: fastest start, but prop-drilling and giant-
  component risk — exactly what the DOCX warns against.
- **Recommend: `useReducer` + Context + `{past, present, future}`
  history wrapper**, per the master prompt.

## 3. Current best practices (apply in Phase 2 architecture)

- **Next.js App Router split:** server root layout (fonts, metadata,
  globals) with the client boundary at the theme-editor provider;
  preview components are client components receiving config via
  context/props. No API routes; mock data lives in `lib/`.
- **Tailwind v4 tokens:** `@theme` tokens and CSS variables in
  `app/globals.css` for the editor. Storefront colors are *not*
  Tailwind theme colors — they are CSS variables set inline on the
  preview wrapper (`--store-primary`, `--store-secondary`,
  `--store-font`) and consumed by preview classes via arbitrary
  values such as `bg-(--store-primary)`. Never `:root`.
- **Scoped theming:** one preview wrapper element carries all store
  variables, so changing editor/store presets can never leak into
  the editor chrome. Readable text on the primary color is computed
  (relative luminance) in a pure helper, unit-testable.
- **Hydration-safe localStorage:** initialize state with defaults,
  load and zod-parse the persisted draft/saved configs in a mount
  effect, then replace. First paint is always the default config,
  so server and client HTML match; storage is version-keyed.
- **Accessible tabs and color pickers:** Radix Tabs gives the tablist
  keyboard model (arrows, activation) for free; every control gets a
  real `<label>`, the color input pairs the native picker with a
  labeled hex field (invalid hex shows an error via
  `aria-describedby`), and focus-visible rings use editor tokens.
- **Container queries for device preview:** the preview *frame*
  changes width (Desktop fluid / Tablet ~768px / Mobile ~390px), so
  storefront sections must respond to the frame, not the browser
  viewport — `@container` queries on the frame, media queries only
  for the editor itself.
- **User-supplied images:** arbitrary logo/background URLs rule out
  `next/image` remote optimization without config; use plain `img`
  with `onError` fallback (initials block for logo, solid secondary
  for hero), and validate URLs (http/https or root-relative only).

## 4. Persistence model

| | Single autosave (draft only) | Draft + saved snapshot (recommended) |
|---|---|---|
| Reload keeps work | Yes | Yes (draft restored, dirty badge shown) |
| Discard bonus | Meaningless — nothing to discard *to* | Real: revert draft → saved snapshot behind confirmation |
| Risk | Evaluator sees a dead dialog or none | One extra top-bar Save button; two versioned keys |

**Recommend draft + saved snapshot** (master prompt §0.1/§7): draft
`themely-theme-draft-v1` autosaves per change; saved
`themely-theme-saved-v1` changes only on Save; first run seeds saved
= defaults; Discard clears undo history so discarded work cannot be
resurrected. History coalescing proposal for Phase 2: text/color
edits update `present` immediately (preview stays instant) but push
a history entry debounced per field path (~800 ms), so one undo step
= one field edit, not one keystroke; discrete actions (toggle,
preset, import, add/remove list item) always push immediately.

Open sub-decision for Phase 2: image *upload* previews use
`URL.createObjectURL` (session-only, dies on reload) unless we store
a downscaled `data:` URL in the draft (size-capped). Decide in the
Phase 2 ADR; session-only with the URL field left untouched is the
fallback.

## 5. Reference study: Shopify theme-editor behaviours to adopt

Behaviour only — no visuals, copy, or branding copied.

1. Persistent left settings panel (~360–400px) with independent
   scroll; the preview canvas stays put while settings scroll.
2. Settings grouped by storefront section (header, hero, products,
   footer), not as one flat field list.
3. A top bar carrying store context, device switching, and
   save/dirty status — the "unsaved changes" save bar pattern.
4. Saving is an explicit act separate from editing: edits preview
   instantly, nothing is published until Save.
5. Discard exists and asks for confirmation when unsaved edits
   would be lost.
6. Visibility toggles hide a section from the storefront without
   deleting its settings (hide ≠ delete).
7. Section order in the settings list mirrors storefront order;
   reordering one reorders the other.
8. Device/viewport switching resizes the preview canvas itself; the
   editor chrome does not reflow.
9. One-click style presets/theme styles as starting points that
   edits then diverge from.
10. Selecting a section in the preview jumps the panel to that
    section's settings (our click-preview-to-edit bonus).

## 6. Risks and Phase 2 decisions needed

1. **Reorder scope (needs an ADR):** which preview sections are
   movable? Recommendation: announcement bar, header and footer are
   structurally fixed; the draggable list covers the middle content
   sections (hero, featured products, and any section we add).
   Confirm or amend at the gate.
2. **Upload persistence:** object-URL session preview vs stored
   data-URL (see §4). Decide in Phase 2.
3. **Store font pairings:** shortlist of 3–4 loaded pairings to be
   fixed in Phase 3 from `better-typography` guidance; the picker
   mechanism (scoped CSS variable set from `next/font` families) is
   an architecture item, not a visual one.
4. **Timeline risk:** the research/docs phases must not eat the
   build. Freeze points in master prompt §0.2 govern; the styleguide
   page and click-to-edit are the first cuts.

## Phase 1 exit criteria

- [x] `requirements.md` created from the DOCX and verified identical
      in content (2,777 alphanumeric chars, same order).
- [x] Skills/tooling checked against the live environment; use/no-use
      decided per skill above.
- [x] Libraries compared with trade-offs; one recommendation each.
- [x] Best practices, persistence model, and Shopify behavioural
      reference recorded.
- [x] No app code written; local-only files (DOCX, both prompts)
      are gitignored and untracked.

**STOP — awaiting approval before Phase 2.**
