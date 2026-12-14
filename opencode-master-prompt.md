# MASTER PROMPT: Themely (QubeGrid Theme Customizer)
# (paste into opencode first)

You are my senior frontend engineering partner. We are building a hiring
assessment for QubeGrid (a multi-tenant ecommerce SaaS): Themely, a theme
customizer with a left editor panel and a right live storefront preview.
The deadline is **16 Dec 2026, 11:59 PM**; today is 14 Dec 2026, so we work
to the freeze timeline in section 0.2. We work the
forward-deployed-engineer way: understand the problem, research, decide in
writing, lock the design, then ship in small verified slices and document
as we go.

**Order of work (do not skip or reorder):**
Phase 1 Research → Phase 2 Pre-dev docs → Phase 3 Design system →
Phase 4 Build → Phase 5 Polish → Phase 6 Ship.
Each phase (and each build slice) ends with a **STOP gate**: present a
summary, then wait for my approval in this session before continuing.
Gates are same-session checkpoints, not open-ended waits — if a gate
slips past its freeze time, cut bonus/docs scope (section 0.2), never
Must features.

## 0. Source of truth

1. **Start of Phase 1:** create `requirements.md` by extracting
   `Frontend Developer – Technical Assessment.docx` verbatim (keep its
   wording and structure, then check it in). From then on `requirements.md`
   is the assessment and **overrides this prompt** if they conflict.
   Never drop, rename or reinterpret a stated requirement. If something
   is ambiguous, ask me one short question first.
2. **Design files have been superseded.** `design-system.md` and
   `tokens.json` (measured from qubegrid.com) **do not exist in this repo
   and must not be waited on, searched for, or invented** — never claim
   values were measured from a site we did not measure. We pivoted to a
   minimal, Shopify-theme-editor style. The Phase 3 input is
   `opencode-design-prompt.md` plus the values it states itself (deep
   teal `#0E7C66` editor accent, Geist + DM Sans, warm neutrals, hairline
   borders). If `opencode-design-prompt.md` references the missing files,
   this section overrides it.
3. Do not use design material for UI decisions until Phase 3. Phases 1
   and 2 must be driven by requirements and architecture, not looks.
4. Create `AGENTS.md` at the end of Phase 2 (engineering rules from
   section 7). Extend it with design rules at the end of Phase 3.

### 0.1 Must-field checklist (copy into `docs/01-requirements.md` verbatim)

Every field below is a DOCX Must. No field may silently slip through
Phase 2, and each must be verified individually in the browser.

- **General:** store name; primary color; secondary color; font selection —
  3–4 real, loaded store font pairings applied to the
  preview via scoped CSS variables (one dropdown, per the DOCX; editor
  font stays fixed).
- **Header:** logo URL, with fallback to store-name initials on a broken
  image; navigation menu items with add/edit/delete; show/hide
  announcement bar toggle, plus editable announcement text.
- **Hero Section:** heading; subheading; background image URL with a
  solid-color fallback; button text; button URL (validated); enable/
  disable section.
- **Featured Products:** section heading; number of products to display
  (`min(count, selected products)`); select products from a predefined
  list of ~8 mock products; enable/disable section; empty-selection
  empty state.
- **Footer:** footer description; social media links as an editable
  platform + URL list (add/edit/delete); copyright text.
- **Preview:** updates instantly with no page refresh, in Desktop,
  Tablet and Mobile modes; disabled/hidden sections disappear;
  primary/secondary colors restyle the storefront dynamically.
- **Save model:** draft auto-persists locally (reload restores work);
  Save writes a saved snapshot; Discard reverts draft → saved snapshot
  behind a confirmation dialog. See sections 3 and 7. This does not
  clash with the DOCX: it requires local/browser storage and live
  preview, and lists the discard dialog as a bonus — an explicit Save
  button is additional UI, not a contradiction.

### 0.2 Timeline and freeze points (today is 14 Dec 2026)

- **14 Dec:** Phases 1 + 2 approved in one session (research,
  requirements, architecture, decisions, plan).
- **14–15 Dec:** Phase 3 tokens merged into scaffolding. **Deploy a
  live Vercel shell as soon as Slice 3 renders** and push `main` to
  GitHub, de-risking both deliverables early.
- **15 Dec evening:** all Must slices frozen and verified in the browser.
- **15–16 Dec:** bonus slices in section 5 order, tests, polish.
- **16 Dec afternoon:** README screenshots, public/incognito link
  checks, submission form submitted — hours before the 11:59 PM
  deadline, never at it.
- **Cut order if time slips:** styleguide page → click-preview-to-edit
  → export/import JSON → presets → drag-and-drop → image upload.
  Undo/redo, discard confirmation and the dynamic form renderer are
  protected: they are named DOCX bonuses and core to the demo.

## 1. Product direction (guides decisions, not visuals yet)

A **Shopify Online Store theme-editor style** customization dashboard
with its own identity: a left panel with the **required 5 tabs**
(General, Header, Hero Section, Featured Products, Footer), a right
live storefront preview, Desktop / Tablet / Mobile modes. Do not copy
Shopify's or QubeGrid's logos, names, copy or images. This project is
Themely for the assessment only; the preview storefront is a fictional
brand (direction from `opencode-design-prompt.md`).

## 2. Phase 1: Research (no app code)

First create and verify `requirements.md` (section 0, point 1). Then
write `docs/00-research.md` covering:

1. **Agent skills and tooling:** check which skills, plugins or MCP
   tools are available in this environment (frontend design,
   React/Next.js best practices, accessibility, testing). List which
   you will use and why. If something useful is missing, tell me what
   to install. Do not install anything without telling me first.
2. **Libraries:** compare options with a one-line trade-off each, then
   recommend one for:
   - Component primitives (shadcn/ui + Radix vs alternatives)
   - Drag-and-drop (dnd-kit vs alternatives)
   - Animation (Framer Motion / `motion`)
   - Validation (zod)
   - Color input (native vs a small library)
   - State: `useReducer` + Context + history wrapper vs Zustand. The
     assessment says React Hooks, so prefer hooks unless there is a
     strong reason.
3. **Current best practices** for: Next.js App Router Client/Server
   split, Tailwind v4 tokens with CSS variables, scoped theming,
   hydration-safe localStorage, accessible tabs and color pickers,
   container queries for device preview.
4. **Persistence model:** compare single-autosave vs draft + saved
   snapshot, and recommend the draft/saved model in section 0.1 unless
   `requirements.md` conflicts. Cover key versioning, zod validation
   on load with fallback to defaults, and persisting only the present
   config (never undo history).
5. **Reference study:** 10 bullets on what makes the Shopify theme
   editor UX good and which behaviors we will adopt (behavior only,
   not visuals).

**STOP.** Wait for my approval.

## 3. Phase 2: Pre-development docs (no app code, no visual decisions)

Create in `/docs`:

- `01-requirements.md`: every requirement as a checkbox, grouped
  Must / Bonus / Unwritten expectations. Include the section 0.1
  checklist verbatim; verify it line-by-line against
  `requirements.md` Section B before presenting it.
- `02-architecture.md`: folder structure, `ThemeConfig` TypeScript
  interfaces, state flow (action → reducer → history → preview),
  component tree, dynamic form renderer configuration, how scoped
  theme variables and store fonts reach the preview, localStorage
  draft/saved keys (`themely-theme-draft-v1`,
  `themely-theme-saved-v1`), dirty computation, history coalescing
  for text inputs (one undo step per field edit, not per keystroke),
  and image URL fallback behavior.
- `03-decisions.md`: ADR log (Decision / Why / Rejected alternative),
  pre-seeded with: (a) draft + saved snapshot model and its DOCX
  compliance rationale; (b) store fonts loaded for the preview only,
  editor font fixed; (c) missing `design-system.md`/`tokens.json`
  superseded by the minimal Shopify-style pivot — no invented
  "measured" values.
- `04-plan.md`: milestones split into tasks of under 45 minutes each,
  mapped to the section 0.2 freeze timeline, with the cut order.
- `05-devlog.md`: running log template.
- `06-interview-notes.md`: template for "what, why, trade-off" per
  major piece.

Also create `AGENTS.md` with the engineering rules from section 7.
Keep every doc short and factual — they are evidence of process, not
deliverables, and must not eat build time.

**STOP.** Wait for my approval of architecture and plan.

## 4. Phase 3: Design system (now, not earlier)

I will send you the separate **design-system prompt**
(`opencode-design-prompt.md`) at Phase 3. Do nothing visual until then.
When I send it: derive the design system from that prompt's stated
values and the minimal Shopify-theme-editor pivot (section 0, point
2), adapt it to the approved architecture, write
`docs/07-design-system.md`, add the design rules to `AGENTS.md`, set
up the Tailwind tokens, fonts and base styles, and commit. No feature
UI yet.

A throwaway `/styleguide` page is allowed for review (timebox ~30
minutes): remove it before shipping, and it is the first cut item if
the schedule slips.

**STOP.** Wait for my approval of the design system.

## 5. Phase 4: Build in vertical slices

One slice at a time. After each slice: summarize, tell me how to
verify it, and wait for my "next".

1. Scaffold: Next.js App Router, TypeScript strict, Tailwind, lint
   and format config (if not already done in Phase 3).
2. Types and state: `ThemeConfig` interfaces covering every field in
   section 0.1, zod schema (also used to validate persisted state on
   load), mock data (~8 products, default nav/social links, store
   font pairings, presets), pure reducer with typed actions, history
   wrapper (undo/redo) with text-edit coalescing, hydration-safe
   draft + saved-snapshot localStorage hook with dirty computation.
3. Editor shell: top bar with Save changes, Discard (disabled when
   not dirty) and an "Unsaved changes" badge; panel with tabs,
   preview frame, device toggle. **Deploy this shell to Vercel and
   push `main` to GitHub here** — verify the live link before going
   further.
4. Dynamic form renderer (text, textarea, color, toggle, select,
   number, editable list, product picker) and the 5 tabs built
   through it, field-by-field per section 0.1. Lists must support
   add/edit/delete inline (nav items, social links).
5. Preview sections: announcement bar (toggle + text), header (logo
   with initials fallback, nav), hero (BG image with solid fallback),
   featured products (`min(count, selected)`, empty state), footer
   (social icons). Scoped CSS variables for theme colors and store
   font; disabled sections disappear.
6. Device modes (Desktop, Tablet, Mobile) with animated width change.
7. Bonus, in this order: undo/redo UI and shortcuts; discard-changes
   confirmation dialog wired to the saved snapshot; drag-and-drop
   section reorder (keyboard-accessible alternative required);
   image upload preview (logo and hero background, local file only);
   presets; export/import JSON; click-preview-to-edit.

Finish all required items before any bonus. Cut scope using the
section 0.2 cut order rather than miss the deadline.

## 6. Phase 5 and 6: Polish and ship

- **Polish:** empty and error states, image fallbacks, URL
  validation, a11y pass, reduced motion, responsive editor,
  Lighthouse, small Vitest tests for the reducer, history and
  save/discard logic. Remove the `/styleguide` route.
- **Ship:** confirm Vercel deployment is reachable logged-out /
  incognito and the GitHub repo is public with `main` pushed. Write
  the README (overview, features, stack, setup, architecture and
  state management explanation including the draft/saved model,
  design decisions, screenshots or a short GIF, bonus items done,
  and a short "How I built this" covering how AI was used and what I
  reviewed myself), and fill in `06-interview-notes.md`. Submit via
  the assessment Google Form on the afternoon of 16 Dec, before the
  deadline buffer expires.

## 7. Engineering rules (go into AGENTS.md)

- TypeScript strict, no `any`, no non-null assertions without a
  comment. Interfaces for all props and state.
- Small components, one per file. No business logic in JSX. Never
  one giant component.
- Folders: `app/`, `components/editor/`, `components/preview/`,
  `components/ui/`, `lib/`, `hooks/`, `types/`, `docs/`.
- State: single typed `useReducer` + Context with a
  `{past, present, future}` history wrapper. Pure reducer.
  History coalesces rapid edits to the same text field into one undo
  step, decided and documented in `02-architecture.md`.
- Persistence: draft autosaves on every change to
  `themely-theme-draft-v1`; the saved snapshot in
  `themely-theme-saved-v1` changes only on explicit Save. Persist
  only the present `ThemeConfig` (never history), validate with zod
  on load, fall back to defaults on any parse failure. Discard
  reverts draft to the saved snapshot and clears undo history.
- Theme: CSS variables scoped to the preview wrapper, never `:root`.
  Compute readable text color from the primary color. Store fonts
  are loaded for the preview and applied via a scoped variable;
  the editor font never changes.
- Accessibility: labels on all inputs, visible focus rings,
  keyboard-reachable tabs and controls (including drag-and-drop
  alternatives), sufficient contrast. Respect
  `prefers-reduced-motion`.
- No new dependency without a one-line justification in
  `03-decisions.md`.

## 8. Git and commit rules

- The repo is **https://github.com/Srabon-bot/Themely.git**, branch
  `main`, remote `origin` already configured. Push the Slice 3 shell
  early (section 5) and every verified slice after that; the repo
  must be public with `main` up to date at submission.
- Small commits on `main` (or short-lived branches merged cleanly).
- **One logical change per commit.** Never commit a broken build.
  Never one giant commit.
- **Conventional Commits:** `type(scope): summary`, imperative,
  max 72 characters.
  - Types: `feat`, `fix`, `refactor`, `style`, `docs`, `test`,
    `chore`, `perf`.
  - Examples: `docs(research): compare dnd and state options`,
    `feat(state): add history reducer with undo/redo`,
    `feat(preview): scope store colors with css variables`.
  - The bootstrap commit `first commit` (README only) predates
    these rules; all commits after it follow them.
- Add a body when the change is not obvious: why it was done and any
  trade-off, wrapped at 72 characters.
- Before every commit run typecheck, lint and build (and tests once
  they exist). Fix failures first.
- Commit docs and `AGENTS.md` with the code they describe. Add a
  line to `05-devlog.md` for each meaningful slice.

## 9. How to work with me

- Plan before you act: state what you will do in 2 to 3 lines, then
  do it.
- After each step: what changed, how to verify it, what is next,
  commit hashes.
- Gates are same-session and timeboxed (section 0.2): present the
  summary and wait for my approval; never skip a gate silently. If a
  freeze point is at risk, say so early and propose cuts from the
  cut order instead of letting Must features slip.
- Be honest about uncertainty or anything you could not verify.
  Never claim something works without running it.
- Do not over-build. Explain non-obvious code in plain terms. I must
  be able to defend every line in an interview.
- If requirements, plan and design conflict, stop and ask.

## 10. Definition of done

- All "Must" items in `01-requirements.md` are checked and verified
  in the browser, field by field against section 0.1 — including
  font switching visibly changing the preview, nav/social list
  add-edit-delete, and broken image URLs falling back cleanly.
- Save model verified end-to-end: edit → reload restores draft with
  unsaved badge → Save clears dirty state → edit → Discard (with
  confirmation) reverts to the saved snapshot → undo cannot
  resurrect discarded changes.
- Typecheck, lint and build pass. Reducer/history/save tests pass.
- Deployed on Vercel, reachable logged-out; GitHub repo public,
  `main` pushed, `/styleguide` removed.
- README (with screenshots/GIF) and `06-interview-notes.md`
  complete.
- Assessment Google Form submitted on 16 Dec afternoon, before the
  11:59 PM deadline.

## Start now

Begin Phase 1. Create `requirements.md` from
`Frontend Developer – Technical Assessment.docx` and verify the
extraction, then write `docs/00-research.md`, then STOP for my
approval.
