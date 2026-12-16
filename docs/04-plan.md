# 04 — Plan

Tasks are under 45 minutes each. Times are freeze points from the
master prompt §0.2 (today 14 Dec 2026, deadline 16 Dec 23:59).
Cut order, first to last: styleguide page → click-preview-to-edit →
export/import JSON → presets → drag-and-drop → image upload
persistence (preview stays) — protected: undo/redo, discard dialog,
dynamic renderer, device transitions.

## Milestone 0 — Done

- [x] Extract `requirements.md` from DOCX, verify identical (≤30m)
- [x] Phase 1 research `docs/00-research.md` (≤45m) — Gate 1 approved
- [x] Gitignore local-only files; untrack prompts (≤15m)

## Milestone 1 — Phase 2 docs (14 Dec, this milestone)

- [x] `01-requirements.md` incl. §0.1 checklist + clash check (≤45m)
- [x] `02-architecture.md` types/state/renderer/a11y (≤45m)
- [x] `03-decisions.md` ADR-001…016 (≤30m)
- [x] `04-plan.md` (this file) (≤15m)
- [x] `05-devlog.md` + `06-interview-notes.md` seeds (≤30m)
- [x] `AGENTS.md` engineering rules (≤30m)
- [ ] **Gate 2:** user approves architecture + plan → Phase 3

## Milestone 2 — Phase 3 design system (14 Dec, after Gate 2)

Load skills: `frontend-design`, `emil-design-eng`,
`better-colors`, `better-typography`.

- [x] Derive editor + store palettes, verify contrast pairs (≤45m)
- [x] `docs/06-design-system.md`: type scale, spacing, radius,
      shadows, motion, layout widths (380px panel, 768/390 frames),
      component states (≤45m)
- [x] Tailwind v4 `@theme` tokens + base styles in `globals.css` (≤45m)
- [x] `next/font` setup: editor fonts + 4 store pairings (≤30m)
- [x] Design block appended to `AGENTS.md` (≤15m)
- [x] Optional `/styleguide` throwaway page (≤45m, first cut)
- [ ] **Gate 3:** user approves design system → Phase 4

## Milestone 3 — Scaffold + state (14–15 Dec)

- [x] `create-next-app` (App Router, TS strict, Tailwind v4) (≤30m)
      — pulled forward into Phase 3, verified by build
- [x] Lint/format config; scripts typecheck/lint/test/build (≤30m)
- [x] shadcn init + primitives: button/input/label/tabs/switch/
      select/popover/alert-dialog/badge (≤45m) — Slice 3 shell
      (button/tabs/badge/alert-dialog now; input/select/switch/
      popover arrive with their Slice 4 fields)
- [x] Types + zod schemas + defaults + mock products (≤45m)
- [x] Reducer + history wrapper + coalescing, unit tests (≤45m)
- [x] Persistence (draft/saved, dirty) + color/equality helpers,
      unit tests (≤45m) — hydration-safe provider hook lands with
      the Slice 3 shell that mounts it

## Milestone 4 — Editor shell + early deploy (15 Dec)

- [x] ThemeProvider wiring (load guard, save/discard API) (≤45m)
- [x] TopBar: Save/Discard/badge/`role=status`, device switch (≤45m)
- [x] SettingsPanel Radix Tabs shell + preview frame layout (≤30m)
- [x] **Deploy to Vercel + push `main`; verify live link (≤30m)**

## Milestone 5 — Forms + tabs (15 Dec)

- [x] `lib/form-config.ts` for all 5 tabs per §0.1 (≤45m)
- [x] DynamicField + text/textarea/number/toggle/select (≤45m)
- [x] ColorField (native picker + hex + swatches) (≤45m)
- [x] ImageField (URL + upload, ADR-011) (≤45m)
- [x] ListField (nav + social rows, add/edit/delete) (≤45m)
- [x] ProductPickerField + fontSelect + presets UI (≤45m)

## Milestone 6 — Preview (15 Dec)

- [x] StorefrontPreview: scoped vars, container, device widths (≤45m)
- [x] Announcement + Header (logo fallback, nav) (≤45m)
- [x] Hero (BG fallback, button) + Featured (min-count, empty) (≤45m)
- [x] Footer (social icons, copyright) (≤30m)
- [ ] **Must freeze (15 Dec evening):** every §0.1 field verified
      in browser; disabled sections vanish; reload persistence,
      save/discard cycle checked

## Milestone 7 — Bonus, in order (15–16 Dec)

- [x] Device-mode animation (motion, reduced-motion-safe) (≤30m)
      — CSS width/border-radius morph on existing tokens (see devlog)
- [x] Undo/redo UI buttons + Ctrl/Cmd+Z / Shift+Redo (≤30m)
- [x] Discard AlertDialog wired to saved snapshot (≤30m)
      — pulled forward into the Slice 3 shell
- [x] SectionOrderList: dnd-kit + up/down buttons (≤45m)
- [x] Presets apply (colors+font), export/import JSON (≤45m)
      — presets in Slice 4, export/import in Slice 7
- [x] Click-preview-to-edit (≤45m, cuttable)

## Milestone 7.5 — QA gate (done 14 Dec, before polish)

- [x] Selective pstack install (verification skills + principles, global)
- [x] Generate `.opencode/skills/verify-themely/` + feature map; prove on persistence journey
- [x] Playwright harness (pinned 1.65.1, cached Chromium) — desktop dogfood journey
- [x] Responsive (390/768) + axe WCAG scans per state (5 scans, 0 violations)
- [x] Findings QA-01…11 fixed (see `docs/07-qa-report.md`); specs 3/3 + unit 38/38 green
- [x] Maintain pass: feature-map Gotchas updated with proven lessons

## Milestone 8 — Polish + ship (16 Dec)

Load `better-accessibility` for the pass.

- [x] A11y pass: labels, focus rings, keyboard walk, contrast (≤45m)
      — axe 5 scans 0 violations + keyboard tasks in specs (QA gate);
      better-interface sweep incl. toggle visibility fix (QA-12)
- [x] Empty/error states, URL validation sweep, responsive editor (≤45m)
- [x] Full test suite + Lighthouse spot-check (≤30m)
- [x] Remove `/styleguide`; final build clean (≤15m)
- [x] README: setup, architecture/state + persistence explanation,
      design decisions, screenshots, bonus list, AI-use note (≤45m)
- [x] `06-interview-notes.md` completed from devlog (≤30m)
- [x] Public checks: GitHub repo public, Vercel logged-out (≤15m)
- [ ] **Submit Google Form (16 Dec afternoon, buffer before 23:59)**
      — links ready in README/final report; submission is the candidate's click
