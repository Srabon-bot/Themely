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

- [ ] Two main areas: left theme customization panel, right live
      storefront preview.
- [ ] Panel tabs exactly: General, Header, Hero Section, Featured
      Products, Footer.
- [ ] Tabs switchable; each tab customizes its corresponding section.

## Must — B. Section Customization (§0.1 checklist, verbatim)

- [ ] **General:** store name; primary color; secondary color; font selection —
      3–4 real, loaded store font pairings applied to the
      preview via scoped CSS variables (one dropdown, per the DOCX;
      editor font stays fixed).
- [ ] **Header:** logo URL, with fallback to store-name initials on a
      broken image; navigation menu items with add/edit/delete;
      show/hide announcement bar toggle, plus editable announcement
      text.
- [ ] **Hero Section:** heading; subheading; background image URL
      with a solid-color fallback; button text; button URL
      (validated); enable/disable section.
- [ ] **Featured Products:** section heading; number of products to
      display (`min(count, selected products)`); select products
      from a predefined list of ~8 mock products; enable/disable
      section; empty-selection empty state.
- [ ] **Footer:** footer description; social media links as an
      editable platform + URL list (add/edit/delete); copyright text.

## Must — C. Live Preview

- [ ] Preview updates instantly on any setting change, no refresh.
- [ ] Desktop and Mobile preview modes (Tablet added as an extra).
- [ ] All changes reflected without page reload.
- [ ] Disabled sections disappear from the preview.
- [ ] Primary/secondary color changes restyle the storefront
      dynamically (scoped CSS variables).
- [ ] Work persists in browser storage across reload (draft model,
      ADR-005).

## Must — Technical

- [ ] Next.js App Router.
- [ ] React + TypeScript (strict).
- [ ] Tailwind CSS.
- [ ] Reusable components (dynamic form renderer + ui primitives).
- [ ] Proper TypeScript interfaces for props/state/config.
- [ ] React Hooks for state management (`useReducer` + Context).
- [ ] CSS variables for dynamic theme colors, scoped to preview.
- [ ] No backend/API; mock data + local state only.
- [ ] No giant single component; clean architecture.

## Must — Deliverables

- [ ] Public GitHub repository (`main` pushed).
- [ ] Live deployment link (Vercel, reachable logged-out).
- [ ] README with setup instructions.
- [ ] README explanation of component architecture + state
      management (incl. persistence model).
- [ ] Google Form submission before 16 Dec 23:59 (target: afternoon).

## Bonus (DOCX)

- [ ] Undo/redo functionality (UI + keyboard shortcuts).
- [ ] Drag-and-drop reordering of storefront sections
      (hero ↔ featured; keyboard alternative).
- [ ] Image upload preview via local file selection, no upload API.
- [ ] Reusable dynamic form renderer.
- [ ] Smooth transitions when switching preview modes.
- [ ] Confirmation dialog before discarding changes.

## Extras (approved in master prompt, after all Must + DOCX bonus)

- [ ] Tablet preview mode (768px).
- [ ] Store presets (color + font pairings).
- [ ] Export/import theme JSON.
- [ ] Click-preview-to-edit (select section → jump to its tab).
- [ ] Editable announcement text (listed in §0.1).
- [ ] Downscaled data-URL persistence for uploads (ADR-011).

## Unwritten expectations (evaluator will look for these)

- [ ] Labels on every input; visible focus; keyboard-only completion
      of the whole editing flow (WCAG 2.2 AA target).
- [ ] Graceful broken/empty image handling; invalid URLs rejected
      or neutralised (`javascript:` etc. never reach the preview).
- [ ] Editor usable at narrow widths; nothing essential hidden.
- [ ] `prefers-reduced-motion` respected for all animation.
- [ ] Production build clean: typecheck, lint, tests pass.
- [ ] Code defensible line-by-line in interview; decisions logged.
- [ ] README screenshots match the shipped app.
