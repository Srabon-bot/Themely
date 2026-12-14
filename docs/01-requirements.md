# 01 — Requirements

Source: `requirements.md` (extracted verbatim from the assessment
DOCX). Every item is a checkbox. Status legend: `[ ]` todo,
`[x]` done. Verification for Must items is a manual browser check
per field at the Phase 4/5 gate, plus automated tests where noted.

## Approved-decision clash check (Phase 1 gate, 14 Dec 2026)

User approved the Phase 1 recommendations conditional on no clash
with the DOCX. Verdicts:

| Decision | DOCX clause | Verdict |
|---|---|---|
| shadcn/ui + Radix, Motion, dnd-kit, zod | "You may use Shadcn UI, Radix UI, Framer Motion, or other suitable libraries." (`motion` is Framer Motion's successor package) | No clash |
| `useReducer` + Context + history | "React Hooks for state management" | No clash — directly compliant |
| Header/footer/announcement fixed; hero ↔ featured reorderable | Bonus: "drag-and-drop reordering of storefront sections" (does not say *all* sections) | No clash |
| Upload: instant object-URL preview + downscaled data-URL persisted in localStorage, size/storage fallback to session-only | Bonus: "image upload preview using local file selection (no upload API)"; "All data should be handled locally using mock data and browser storage" | No clash — exceeds the bonus, stays local |
| Draft autosave + explicit Save snapshot; Discard reverts to snapshot | Live preview + browser storage (Must); discard confirmation (Bonus). No clause requires autosave-equals-save | No clash (ADR-005) |
| Extra Tablet mode, announcement text field, presets, export/import | Desktop+Mobile are Must; extras are additions, not substitutions | No clash |

## Must — A. Customization Dashboard

- [x] Two main areas: left theme customization panel, right live
      storefront preview.
- [x] Panel tabs exactly: General, Header, Hero Section, Featured
      Products, Footer.
- [x] Tabs switchable; each tab customizes its corresponding section.

## Must — B. Section Customization (§0.1 checklist, verbatim)

- [x] **General:** store name; primary color; secondary color; font selection —
      3–4 real, loaded store font pairings applied to the
      preview via scoped CSS variables (one dropdown, per the DOCX;
      editor font stays fixed).
- [x] **Header:** logo URL, with fallback to store-name initials on a
      broken image; navigation menu items with add/edit/delete;
      show/hide announcement bar toggle, plus editable announcement
      text.
- [x] **Hero Section:** heading; subheading; background image URL
      with a solid-color fallback; button text; button URL
      (validated); enable/disable section.
- [x] **Featured Products:** section heading; number of products to
      display (`min(count, selected products)`); select products
      from a predefined list of ~8 mock products; enable/disable
      section; empty-selection empty state.
- [x] **Footer:** footer description; social media links as an
      editable platform + URL list (add/edit/delete); copyright text.

## Must — C. Live Preview

- [x] Preview updates instantly on any setting change, no refresh.
- [x] Desktop and Mobile preview modes (Tablet added as an extra).
- [x] All changes reflected without page reload.
- [x] Disabled sections disappear from the preview.
- [x] Primary/secondary color changes restyle the storefront
      dynamically (scoped CSS variables).
- [x] Work persists in browser storage across reload (draft model,
      ADR-005).

## Must — Technical

- [x] Next.js App Router.
- [x] React + TypeScript (strict).
- [x] Tailwind CSS.
- [x] Reusable components (dynamic form renderer + ui primitives).
- [x] Proper TypeScript interfaces for props/state/config.
- [x] React Hooks for state management (`useReducer` + Context).
- [x] CSS variables for dynamic theme colors, scoped to preview.
- [x] No backend/API; mock data + local state only.
- [x] No giant single component; clean architecture.

## Must — Deliverables

- [x] Public GitHub repository (`main` pushed).
- [x] Live deployment link (Vercel, reachable logged-out).
- [x] README with setup instructions.
- [x] README explanation of component architecture + state
      management (incl. persistence model).
- [ ] Google Form submission before 16 Dec 23:59 (target: afternoon).

## Bonus (DOCX)

- [x] Undo/redo functionality (UI + keyboard shortcuts).
- [x] Drag-and-drop reordering of storefront sections
      (hero ↔ featured; keyboard alternative).
- [x] Image upload preview via local file selection, no upload API.
- [x] Reusable dynamic form renderer.
- [x] Smooth transitions when switching preview modes.
- [x] Confirmation dialog before discarding changes.

## Extras (approved in master prompt, after all Must + DOCX bonus)

- [x] Tablet preview mode (768px).
- [x] Store presets (color + font pairings).
- [x] Export/import theme JSON.
- [x] Click-preview-to-edit (select section → jump to its tab).
- [x] Editable announcement text (listed in §0.1).
- [x] Downscaled data-URL persistence for uploads (ADR-011).

## Unwritten expectations (evaluator will look for these)

- [x] Labels on every input; visible focus; keyboard-only completion
      of the whole editing flow (WCAG 2.2 AA target).
- [x] Graceful broken/empty image handling; invalid URLs rejected
      or neutralised (`javascript:` etc. never reach the preview).
- [x] Editor usable at narrow widths; nothing essential hidden.
- [x] `prefers-reduced-motion` respected for all animation.
- [x] Production build clean: typecheck, lint, tests pass.
- [x] Code defensible line-by-line in interview; decisions logged.
- [x] README screenshots match the shipped app.
