# DESIGN-SYSTEM PROMPT (send at Phase 3, after architecture is approved)

We have reached Phase 3 of the master prompt. Now lock the design system before any feature UI is built.

## Inputs (read all before writing anything)
- `design-system.md` and `tokens.json` (measured from qubegrid.com) and any audit docs in the repo.
- `docs/02-architecture.md` and `docs/03-decisions.md` (the approved architecture).
- `requirements.md`.

## Goal
A calm, light, **Shopify-theme-editor-style** editor UI with its own identity, which could sit naturally inside a multi-tenant SaaS merchant dashboard. The sample storefront inside the preview is a separate design: a believable fictional Bangladeshi handloom and tea brand (৳ prices) that looks like a real shop.

## Rules
- Derive the system from the docs. Take structure and feel (warm neutrals, Geist + DM Sans, hairline borders, soft long shadows, tight heading tracking, restrained motion), but do **not** copy QubeGrid's or Shopify's logos, names, copy or images.
- Editor accent: deep teal `#0E7C66` unless I say otherwise (QubeGrid's blue `#2F5BFF` is the alternative).
- Store colors are separate from editor colors. The user's primary and secondary colors apply only through CSS variables scoped to the preview wrapper, never `:root`.
- No gradients, glassmorphism, emoji icons, or generic AI-template looks. Lucide icons only.
- Treat values in the audit marked "inferred" (warning, error colors) as suggestions and verify contrast (WCAG AA).

## Deliverables
1. `docs/07-design-system.md` covering: palette (editor and store defaults), type scale per breakpoint, spacing, radius, shadows, motion, layout (top bar, icon rail, 380px panel, preview frame, Desktop / Tablet / Mobile widths), and component rules (buttons, inputs, tabs, toggles, color picker, cards, dialogs, empty and error states) with hover, focus, disabled and keyboard states.
2. A short list of 3 to 4 store presets (for example Editorial, Minimal, Bold, Soft pastel) with primary, secondary and font.
3. Tailwind v4 tokens in `app/globals.css`, `next/font` setup, and base styles. No feature components yet.
4. A design block appended to `AGENTS.md`: use tokens only (never hardcode hex), one accent, depth via hairline plus soft shadow, every interactive element needs hover, focus-visible, disabled and keyboard states, respect `prefers-reduced-motion`.
5. A small throwaway style-guide page (`/styleguide`) showing the tokens, type scale, buttons, inputs and a sample card so I can review the look. Remove it before shipping unless I say to keep it.

## Commits
Conventional Commits, one logical change each, for example `docs(design): add design system spec`, `style(tokens): add tailwind theme tokens`, `chore(fonts): load geist and dm sans`. Run typecheck, lint and build before each commit.

## Finish
Summarize the key design decisions in 8 bullets, tell me how to view the style-guide page, then **STOP** and wait for my approval.
