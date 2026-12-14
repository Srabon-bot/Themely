# Themely — Theme Customizer

**Live demo:** https://themely-steel.vercel.app  
**Repository:** https://github.com/Srabon-bot/Themely

Themely is a theme-customization interface for an ecommerce store,
built as a frontend assessment for QubeGrid. A merchant edits
settings in the left panel — across General, Header, Hero Section,
Featured Products, and Footer tabs — and sees every change reflected
instantly in a live storefront preview on the right, in Desktop,
Tablet, and Mobile frames. There is no backend: everything runs on
mock data and browser storage, exactly as the brief requires.

## Screenshots

![Themely editor on desktop](docs/screenshots/desktop-loaded.png)

![Mobile preview frame](docs/screenshots/device-mobile.png) ![Tablet preview frame](docs/screenshots/device-tablet.png)

![Discard confirmation dialog](docs/screenshots/discard-dialog.png) ![Color picker popover](docs/screenshots/color-popover.png)

## Features

**Required by the brief**

- Two-pane dashboard: settings panel left, live preview right, no page refresh on any edit.
- **General** — store name, primary/secondary colors, font selection (4 loaded pairings).
- **Header** — logo URL, navigation items (add/edit/delete), show/hide announcement bar (+ editable text).
- **Hero Section** — heading, subheading, background image URL, button text/URL, enable/disable.
- **Featured Products** — heading, display count, product selection from a predefined list of 8, enable/disable.
- **Footer** — description, social media links (platform + URL), copyright text.
- Desktop and Mobile preview modes (Tablet included), disabled sections disappear, colors restyle the storefront dynamically via scoped CSS variables.
- Next.js App Router, React + TypeScript (strict), Tailwind CSS, reusable components, typed interfaces, React Hooks state.

**Bonus challenges (all six implemented)**

- Undo/redo — buttons and Ctrl/Cmd+Z / Shift+Z / Ctrl+Y, with per-field edit coalescing.
- Drag-and-drop section reordering (hero ↔ featured) with keyboard grip controls and ↑/↓ button alternatives. Header, announcement, and footer are fixed frame, like real theme editors.
- Image upload preview from the local file picker (no upload API) for logo and hero background.
- Reusable dynamic form renderer — tabs are data (`lib/form-config.ts`), new field = config entry.
- Smooth device-frame transitions (320ms morph, instant under reduced motion).
- Confirmation dialog before discarding changes, wired to a Shopify-style Save/Discard model.

Extras beyond the brief: style presets, JSON export/import, click-preview-to-edit, editable announcement text.

## Quick start

Prerequisites: Node.js 20+ (developed on Node 24) and npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build && npm run start` | Production build / serve |
| `npm test` | Vitest unit tests (43 tests: reducer, history, persistence, presets/contrast, color, URLs, shortcuts, image validation) |
| `npm run typecheck` | `next typegen && tsc --noEmit` (strict) |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript) |

No environment variables, accounts, or backend services are needed. Open the app, edit any field, and watch the preview; reload the page and your draft is restored.

## Architecture & state management

```
app/            Server layout (next/font variables), page shell, globals (Tailwind v4 tokens)
components/
  editor/       ThemeProvider, TopBar, SettingsPanel, tabs/, fields/, PresetGallery,
                SectionOrderList (dnd-kit), ThemeDataControls
  preview/      StorefrontPreview + Announcement/Header/Hero/Featured/Footer/ProductCard
  ui/           shadcn/ui (Radix) primitives, restyled to Themely design tokens
lib/
  theme/        types, zod schema, defaults/presets/fonts, mock products,
                reducer + history, persistence, color, equality, image-file, shortcuts
  form-config.ts  Declarative field definitions for all five tabs
types/          form field-definition types
docs/           Research, requirements, architecture, ADRs, plan, devlog, QA report
.opencode/skills/verify-themely/   The repo's own browser-verification skill + feature map
```

**State.** A single typed `useReducer` held in context (`ThemeProvider`) owns the whole `ThemeConfig`. Field components dispatch `field/set` actions; the pure reducer validates every value with zod before applying it, so invalid URLs/colors can never enter state. Undo/redo is a hand-written `{past, present, future}` wrapper around the reducer: rapid edits to one field coalesce into a single undo step (timestamps travel inside actions, keeping the reducer pure and deterministic under test), while discrete actions (toggles, list edits, presets, imports) always push their own step. Discard uses a history-clearing replace, so discarded work can never be resurrected by Undo.

**Persistence.** Two versioned localStorage keys: `themely-theme-draft-v1` autosaves the working draft (300ms debounce, flushed synchronously on `pagehide`/tab-hide so a fast reload never loses the last edit), and `themely-theme-saved-v1` changes only when the merchant clicks **Save changes**. The badge (“Unsaved changes” / “All changes saved”) is a deep-equal comparison of draft vs saved. Hydration is safe: the server renders defaults, then a `useSyncExternalStore` snapshot swaps in the zod-parsed stored config — corrupt storage falls back to defaults field-by-field, never a crash. Only the present config is persisted, never undo history.

**Dynamic forms.** Each tab is declared as groups of field definitions (text, textarea, color, toggle, select, number, image, list, product picker, font select, presets, section order, theme data). `DynamicField` renders the matching control — including a color field with swatch popover + native picker + validated hex input, and URL fields that hold a local draft so intermediate typing (e.g. half of `https://…`) never reaches the store.

**Theming.** Store colors and fonts never touch `:root` or editor tokens. The preview wrapper sets `--store-primary`, `--store-secondary`, `--store-font-heading/body`, and a `--store-on-*` text color computed from WCAG luminance (every preset primary measures ≥5.1:1 with its computed text color). Editor colors are semantic Tailwind tokens; the accent is Themely teal `#0E7C66`.

**Device preview.** The frame animates between fluid Desktop, 768px Tablet, and 390px Mobile widths. Storefront sections respond to the *frame* via container queries — explicit `@min-[48rem]` / `@min-[64rem]` variants, because Tailwind v4's named container breakpoints are a compact 28rem/32rem scale (a QA finding; see `docs/08-qa-report.md`).

**Images.** User-supplied logo/hero URLs render as plain `<img>` with designed fallbacks (initials tile, solid hero panel), untrusted schemes (`javascript:` etc.) are rejected at the schema boundary, and uploads are downscaled on a canvas to a data-URL that persists locally (session-only preview if it exceeds the cap).

Full rationale lives in [`docs/02-architecture.md`](docs/02-architecture.md) and the ADR log in [`docs/03-decisions.md`](docs/03-decisions.md).

## Design decisions

- Calm light editor in the spirit of modern merchant dashboards: neutral greys (aligned after inspecting qubegrid.com's live system cues), one teal accent, Geist + DM Sans, hairline borders, soft long shadows, no gradients or glass.
- The sample storefront is a separate design — a fictional clothing & accessories brand (“Vestia”, ৳ pricing) — so the preview reads as a real shop, not a wireframe. Five presets, each a different vibe (palette, paper, type, shapes, hero/header layouts, footer tone, density, and its own hero photo): Heritage Loom (default), Monochrome Gallery, Street Bold, Blush Soft, Midnight Jewel (dark).
- Accessibility is architectural, not patched on: Radix primitives for tabs/selects/dialogs/popovers, labelled controls, visible focus rings, keyboard alternatives for every drag, `role="status"` save announcements, reduced-motion support. See [`docs/07-design-system.md`](docs/07-design-system.md).

### Presets v2: five shops in one editor

The first presets only swapped two colors, so every storefront still looked like the same shop repainted. Treating this like a field build, we rebuilt them on a branch as full style systems — researched against QubeGrid's niche-led templates (fashion, eyewear, jewellery, streetwear), Bangladeshi handloom palettes, and modern preset systems (Concourse/Masthead) that differ on layout, shapes, ratios, and density, not just hue. Each preset now changes palette, paper, type voice, button/card shapes, image ratio, hero/header layouts, footer tone, and density together; hues were separated (acid lime, lilac, a truly dark champagne/emerald Jewel), each vibe got its own screenshot-chosen hero photo, and the mobile preview gained a burger menu. A five-preset screenshot tour with computed-style assertions and axe scans per preset proved the separation before merge — the result reads as five different shops from the same content, which is exactly what a theme picker is for (ADRs 019–020).

## Testing & QA

- **Unit (committed):** `npm test` — 43 Vitest tests for the reducer/history/coalescing, persistence parsing and quota tolerance, preset contrast locks, color contrast, URL safety, shortcuts, and image validation.
- **Browser QA gate:** before polish, the app was driven like a real user with Playwright (pinned 1.65.1) — full journeys across every tab/field, device frames, uploads, export/import, keyboard/mouse reorder, persistence cycles — plus axe WCAG scans (5 states, 0 violations). It found and fixed 11 issues (4 major), documented with screenshots in [`docs/08-qa-report.md`](docs/08-qa-report.md). The repo commits the resulting [`verify-themely` skill](.opencode/skills/verify-themely/SKILL.md) so any future agent can re-run the same verification; the throwaway harness itself was intentionally kept outside the repo.

### Final QA results

Final pass on the shipped build (14 Dec 2026; branch re-run after Presets v2):

- **Unit:** 43/43 Vitest tests pass (`npm test`), including a contrast lock over every preset palette.
- **Browser journeys:** 4/4 Playwright specs pass — full desktop dogfood (every tab/field, mobile burger menu, popovers, uploads, reorder by mouse/keyboard/buttons, export/import, click-to-edit), persistence cycle, responsive editor at 390px/768px with no horizontal overflow, and a five-preset tour asserting each vibe's paper, radii, heading case, and hero photo. 36 step screenshots captured and reviewed.
- **Accessibility:** axe (WCAG 2.0/2.1 A + AA) — 0 violations across 10 states (5 editor states + all 5 presets, incl. the dark Midnight Jewel).
- **Console/network:** no page errors; only failures are the deliberate invalid-image probes.
- **Lighthouse (local production build, single run):** Performance **95**, Accessibility **100**, Best Practices **100**, SEO **100** — LCP 0.8s, CLS 0.001, TBT 260ms. (Live main-branch run earlier: 98/100/100/100.)
- **Defects found & fixed by QA:** 11 on main (4 major) plus preset-gallery contrast and stacked-hero ordering on the branch — see [`docs/08-qa-report.md`](docs/08-qa-report.md).

## How I built this

I approached Themely the way a forward-deployed engineer would: embed in the merchant's workflow first, prototype against real constraints, and let evidence — not demos — close each loop.

**Start from the field constraints.** The brief's real problem isn't “make a settings page”; it's a store owner customizing their own live shop, under time pressure, with instant confidence that what they see is what publishes. So before any UI I extracted the requirements into a checklist, researched the stack against this environment, and locked the load-bearing decisions in writing (ADRs in `docs/03-decisions.md`): hooks-based reducer state instead of a store library, a Shopify-style draft/saved persistence model, config-driven forms, and container-query device frames — each with its rejected alternative recorded.

**Ship thin, then iterate in slices.** The shell went live on Vercel before any feature existed, then grew in vertical slices — state core, editor shell, forms, preview sections, device morph, bonuses — each verified in a real browser before the next began. That kept the riskiest unknowns (hydration-safe storage, scoped theming, drag reorder) in front of me while they were still cheap to change.

**Dogfood like the customer, fix at the root.** For the QA gate I generated this repo's own `verify-themely` skill and drove the app as a merchant would: every tab, invalid inputs, broken images, reloads, keyboard-only paths. It surfaced 11 defects the builds never could — a dead “add” button, a draft lost to a debounce race, tablet frames taking desktop layout from the wrong breakpoint scale, toggles whose checked state never rendered. Each was reproduced first, root-caused, fixed, and re-proven (see `docs/08-qa-report.md`).

**AI with handrails.** An AI coding agent (OpenCode, Muse Ember) wrote most of the code and docs inside those gates; I owned the constraints, reviewed every slice, and made the final calls. Nothing ships on “it compiled” — every claim in this repo traces to a commit, a test, or a screenshot, and I can walk through any decision in the ADR log.

## Scope & limitations

- Single demo store, client-only: no auth, backend, or multi-tenancy (per the brief). A production version would scope `ThemeConfig` per store and publish on Save.
- Header, announcement bar, and footer are intentionally fixed frame; only hero/featured reorder.
- Product/hero imagery hot-links Unsplash with designed fallbacks if a URL ever fails.
