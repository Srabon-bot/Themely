# AGENTS.md — Themely working rules

Rules for any agent working in this repo. Source of truth order:
`requirements.md` (assessment, overrides everything) →
`docs/01-requirements.md` → `docs/02-architecture.md` →
`docs/03-decisions.md` → `docs/04-plan.md`. Phase order and gates
live in the master prompt (kept local); docs 00–07 in `docs/`
record the resulting decisions.

## Never commit

- The assessment DOCX and the two agent prompt files
  (`opencode-*.md` at repo root). They are gitignored and
  untracked on purpose (ADR-001). If they ever show in
  `git status`, stop — do not stage them. `requirements.md` is
  the committed form of the DOCX.

## Workflow

- Work one slice at a time (≤45m tasks in `docs/04-plan.md`).
  After each slice: summarize, state how to verify, STOP for
  approval before the next phase/slice.
- Conventional Commits, one logical change per commit, ≤72-char
  subject, body when non-obvious. Branch `main`, remote `origin`
  (Themely). Push after each verified slice.
- Before every commit: `npm run typecheck && npm run lint &&
  npm run test && npm run build` (once scaffolded). Never commit
  a broken build.
- Append a line to `docs/05-devlog.md` per meaningful slice, and
  record any new dependency or structural choice as an ADR in
  `docs/03-decisions.md` *before* using it.
- Docs ship with the code they describe. Keep docs short/factual.

## Code rules

- TypeScript strict. No `any`. No non-null assertions without a
  comment explaining why. Interfaces for all props/state/config.
- Small components, one per file. No business logic in JSX.
  Never one giant component. Folders:
  `app/`, `components/editor/`, `components/preview/`,
  `components/ui/`, `lib/theme/`, `types/`, `docs/` (see
  `docs/02-architecture.md` for the full tree).
- Pure logic (reducer, persistence parsing, color, equality,
  image validation) lives in `lib/` with unit tests — no DOM,
  no clocks, no storage access inside reducers. Timestamps are
  passed in actions.
- Package manager is npm (Node 24). No new dependency without a
  one-line justification ADR.

## State, persistence, theming

- Single typed `useReducer` + Context with a
  `{past, present, future}` history wrapper. History coalesces
  same-field edits (ADR-006); undo/redo never resurrect discarded
  changes (Discard clears history).
- Draft autosaves to `themely-theme-draft-v1`; the saved snapshot
  `themely-theme-saved-v1` changes only on explicit Save. Persist
  only the present `ThemeConfig` — never history. Validate with
  zod on load/import; fall back to defaults on any failure.
- Store colors/fonts are CSS variables scoped to the preview
  wrapper — never `:root`, never editor tokens. Readable text on
  the primary color is computed (luminance helper), not picked.
- Preview layout responds to container queries on the frame;
  editor layout responds to viewport media queries. Never mix.

## Accessibility (WCAG 2.2 AA)

- Native elements and Radix primitives first. No `div onClick`,
  no positive `tabindex`, no ARIA where a native element exists.
- Every input has a real `<label>` sharing its hit target.
  Errors: `aria-invalid` + `aria-describedby` + inline text.
  Icon-only buttons: `aria-label` starting with visible text.
  Decorative images `alt=""`; informative images describe content.
- `:focus-visible` rings from a token, ≥3:1 vs adjacent colors;
  never `outline: none` without a verified replacement. Focused
  elements must not hide under the sticky top bar.
- Every pointer interaction has a keyboard path — including drag
  reordering (visible up/down buttons). Targets ≥24px, aim 40px.
- Status (saved/dirty) announces via a permanently mounted
  `role="status"` region. Dialogs trap and restore focus.
- Motion is opt-in under `prefers-reduced-motion: no-preference`.
  Editor reflows at 320px; inputs 16px; no `user-scalable=no`.

## Design rules (locked in `docs/07-design-system.md`, Phase 3)

- Tokens only in feature components: no hardcoded hex/rgb/oklch
  literals. Editor colors are semantic Tailwind tokens
  (`bg-app`, `text-ink`, `bg-accent`, …) from `app/globals.css`
  `@theme`; the throwaway `/styleguide` is the sole exception and
  is removed before shipping.
- One accent: deep teal `--color-accent` `#0E7C66`. Exactly one
  filled accent action per view; peers stay neutral. Editor
  colors and store colors are separate systems — store
  primary/secondary/fonts exist only as `--store-*` variables on
  the preview wrapper, never `:root`, never editor tokens.
- Depth = hairline border + soft long shadow (tokens in
  `docs/07-design-system.md` §3). No gradients, no glassmorphism,
  no emoji icons. Lucide icons only.
- Every interactive element defines hover, `:focus-visible`
  (2px accent ring, offset 2px), disabled, and keyboard
  behaviour. Buttons get a 120ms `scale-[0.97]` press; popovers
  are origin-aware; keyboard-initiated actions never animate.
- Motion respects `prefers-reduced-motion` (movement opt-in,
  opacity fades only), stays under 300ms except the 320ms
  device-frame morph, and animates transform/opacity/width only.
- Type: Geist (headings) + DM Sans (body/inputs 16px <sm, 14px
  ≥sm) + Geist Mono (hex/prices, tabular). Sentence-case labels;
  headings ≥24px take −0.01em…−0.02em tracking.
- Status is never color-alone (dot + text + tint). Dialogs trap
  and restore focus; the save/dirty status uses a permanent
  `role="status"` region.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
