# Themely — Theme Customizer

**Live demo:** https://themely-steel.vercel.app · **Repository:** https://github.com/Srabon-bot/Themely

Themely is a theme-customizer for an ecommerce store (frontend assessment for QubeGrid): edit settings in the left panel, see every change instantly in the live storefront preview on the right. No backend — mock data and browser storage only, as the brief requires.

## Screenshots

![Themely editor on desktop](docs/screenshots/desktop-loaded.png)

![Mobile preview frame](docs/screenshots/device-mobile.png) ![Tablet preview frame](docs/screenshots/device-tablet.png)

## Features

- **Panel tabs:** General (store name, primary/secondary colors, font selection) · Header (logo URL/upload, navigation items, show/hide announcement bar + text) · Hero Section (heading, subheading, background image, button text/URL, enable/disable) · Featured Products (heading, display count, product selection from 8, enable/disable) · Footer (description, social links, copyright).
- **Live preview:** Desktop/Tablet/Mobile frames, instant updates with no refresh, disabled sections disappear, colors restyle dynamically via scoped CSS variables.
- **All six bonuses:** undo/redo (buttons + Ctrl+Z/Ctrl+Shift+Z, per-field coalescing; Ctrl+S saves) · drag-and-drop section reorder with keyboard/button alternatives · local image-upload preview · reusable dynamic form renderer · smooth device-frame transitions · confirmation dialog before discarding.
- **Extras:** five style presets, JSON backup/export + restore/import (with confirmation), click-preview-to-edit, Help popover (shortcuts + glossary). Header/footer are intentionally fixed frame (only hero ↔ featured reorder), as in real theme editors.

## Quick start

Prerequisites: Node.js 20+ (developed on Node 24) and npm. No env vars or accounts needed.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start   # production
npm test           # 43 Vitest unit tests
npm run typecheck  # strict TS (next typegen && tsc --noEmit)
npm run lint       # ESLint (Next + TypeScript)
```

Reload the page at any point — your draft is restored from local storage.

## Architecture & state management

```
app/                 Server layout (fonts), page, icon.svg favicon, Tailwind v4 globals
components/editor/   ThemeProvider, TopBar, SettingsPanel, tabs/, fields/,
                     PresetGallery, SectionOrderList, ThemeDataControls, ThemelyMark
components/preview/  StorefrontPreview + Announcement/Header/Hero/Featured/Footer,
                     ProductCard, VestiaMark, safe-link
components/ui/       shadcn/ui (Radix) primitives, restyled to Themely tokens
lib/theme/           types, zod schema, defaults/presets, mock products,
                     reducer + history, persistence, color, image-file, shortcuts
lib/form-config.ts   Declarative field definitions for all five tabs
types/               Form-renderer type definitions
assets/              Logo system: logo-concepts/ (briefs, 3 concepts/brand) +
                     logo-final/ (Panel T + Woven V production masters)
.opencode/skills/    verify-themely browser-QA skill (feature map + recipes)
docs/                Requirements, architecture, ADRs, plan, devlog,
                     design system (07), QA report (08), screenshots/
requirements.md      The assessment brief, extracted verbatim from the DOCX
```

**State.** One typed `useReducer` in context (`ThemeProvider`) owns the whole `ThemeConfig`; field components dispatch `field/set` actions and the pure reducer validates every value with zod first, so invalid colors/URLs never enter state. Undo/redo is a hand-written `{past, present, future}` wrapper — rapid edits to one field coalesce into a single undo step (timestamps ride inside actions, keeping the reducer pure and testable), discrete actions always push their own step, and Discard replaces with history cleared so discarded work can't be resurrected.

**Persistence.** Draft autosaves to `themely-theme-draft-v1` (300ms debounce, flushed on `pagehide`/tab-hide so a fast reload never loses an edit); `themely-theme-saved-v1` changes only on **Save changes**. The status badge is a deep-equal draft-vs-saved check and also explains restored drafts, unreadable stored drafts, and updates saved in another tab. Loading is hydration-safe (`useSyncExternalStore`: server renders defaults, then the zod-parsed stored config swaps in; an unreadable draft is kept aside under a backup key before defaults load, never silently overwritten). Only the present config is persisted, never history.

**Forms, theming, devices.** Tabs are pure config rendered by one `DynamicField` (new field = config entry + reducer case). Store colors/fonts live only as `--store-*` variables on the preview wrapper, with text-on-primary computed from WCAG luminance; the frame animates between fluid/768px/390px and sections respond via explicit `@min-[48rem]`/`@min-[64rem]` container variants (Tailwind's named container scale differs — a QA finding). Uploads downscale to a persisted data-URL; unsafe URLs are rejected and broken images fall back to designed tiles. Detail: [`docs/02-architecture.md`](docs/02-architecture.md) · decisions: [`docs/03-decisions.md`](docs/03-decisions.md).

## Design decisions

- Calm light editor: neutral greys aligned to qubegrid.com's live system cues, one teal accent (`#0E7C66`), Geist + DM Sans, hairline borders, soft shadows, no gradients/glass. The preview storefront is a separate fictional clothing & accessories brand, “Vestia” (৳ pricing), so it reads as a real shop.
- Accessibility is architectural: Radix primitives, labelled controls, visible focus, keyboard alternatives for every drag, reduced-motion support. Spec: [`docs/07-design-system.md`](docs/07-design-system.md).

**Presets v2 — five shops in one editor.** The first presets only swapped two colors, so every storefront looked like the same shop repainted. Treating this like a field build, we rebuilt them on a branch as full style systems — researched against QubeGrid's niche templates (fashion, eyewear, jewellery, streetwear), Bangladeshi handloom palettes, and modern preset systems that differ on layout, shapes, ratios, and density. Each preset now changes palette, paper, type voice, shapes, hero/header layouts, footer tone, density, and hero photo together (Maroon Heritage maroon/gold, Monochrome Gallery B&W, Street Bold acid-lime, Blush Soft lilac, Midnight Jewel dark navy/emerald), proven by a screenshot tour with computed-style and axe assertions per preset before merge (ADRs 019–020).

## Testing & QA

- **Unit (committed):** 43 Vitest tests — reducer/history/coalescing, persistence + quota tolerance, preset contrast locks, URL safety, shortcuts, image validation.
- **Browser QA gate:** the app was driven like a real user with Playwright (pinned 1.65.1) across every tab/field, uploads, reorder modes, export/import, persistence cycles, and responsive viewports; axe scans per state. Findings (11 on main + preset fixes on the branch) are documented with evidence in [`docs/08-qa-report.md`](docs/08-qa-report.md); the repo also commits the resulting [`verify-themely` skill](.opencode/skills/verify-themely/SKILL.md) for re-running verification (harness itself kept outside the repo).

### Final QA results

Final pass on the shipped build (14 Dec 2026):

- **Unit:** 43/43 pass. **Browser specs:** 4/4 pass (desktop dogfood incl. burger menu, persistence, responsive, five-preset tour) — 36 step screenshots reviewed.
- **Accessibility:** axe (WCAG 2.0/2.1 A+AA) 0 violations across 10 states (5 editor + 5 presets, incl. dark Jewel). **Console:** no page errors (only deliberate invalid-image probes).
- **Lighthouse** (local production build, single run): Performance **95**, Accessibility **100**, Best Practices **100**, SEO **100** — LCP 0.8s, CLS 0.001.

Health check on the final build (16 Dec 2026, after the Impeccable critique fixes):

- **DOCX audit:** every brief item (§A tabs, all §B fields, §C preview rules, bonuses, deliverables) verified present in code; `requirements.md` re-verified character-identical to the DOCX (2,777 chars).
- **Gate:** typecheck + lint clean, **43/43 unit tests**, production build clean.
- **Browser QA:** 18/18 Playwright specs (logo marks, critique-fix verifications incl. geometry re-measurement, Ctrl+S, import confirmation, blank-content fallbacks, overflow at 320/390/1440 = 0 offenders). **Axe: 0 violations, 0 incomplete** (29 rules pass). Impeccable detector re-scan (desktop + 390px): only the known `nested-cards` false positive remains.
- **Lighthouse** (local production, simulated mobile throttling): Performance **85**, Accessibility **100**, Best Practices **100**, SEO **100** — CLS 0, TBT 190ms; LCP 3.9s simulated is the remote hero photo under throttling.

## How I built this

I built Themely like a forward-deployed project: start from the merchant's workflow and the brief's hard constraints (no backend, provable state model, instant preview), ship a thin shell live early, then grow it in verified vertical slices — state core, shell, forms, preview, devices, bonuses — each browser-checked before the next. The riskiest unknowns (hydration-safe storage, scoped theming, drag reorder) surfaced while they were still cheap to change.

Then I dogfooded it like a customer: generated this repo's `verify-themely` skill, drove every flow, and root-caused what surfaced — a dead add-button from an invalid seed URL, a draft lost to a debounce race, desktop layout leaking onto tablet frames, toggles whose checked state never rendered. An AI coding agent (OpenCode) wrote most of the code and docs inside those gates; I owned the constraints, reviewed every slice, and made the final calls. Nothing here rests on “it compiled” — every claim traces to a commit, a test, or a screenshot, and I can walk through any decision in the ADR log.

## Scope & limitations

- Single demo store, client-only (per the brief): no auth/backend/multi-tenancy; production would scope config per store and publish on Save.
- Header, announcement bar, and footer are fixed frame; only hero/featured reorder.
- Imagery hot-links Unsplash with designed fallbacks if a URL fails.
