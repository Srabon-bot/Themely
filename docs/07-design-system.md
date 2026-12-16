# 07 — Design system (Phase 3)

Status: Phase 3 draft for STOP-gate approval. Revised 14 Dec 2026
(Option A): neutral palette aligned to system cues observed on
qubegrid.com (live-site inspection; no logo, copy, or assets taken),
deep-teal accent retained as Themely's own identity (ADR-017).
Inputs:
`opencode-design-prompt.md` (local, never committed), approved
`docs/02-architecture.md` / `docs/03-decisions.md`, `requirements.md`.
Skills loaded: `frontend-design`, `emil-design-eng`,
`better-colors`, `better-typography` (plus `better-accessibility`
from Phase 2). The missing `design-system.md`/`tokens.json` audit
files are superseded (ADR-016) — nothing here claims to be measured
from qubegrid.com. Warning/danger/success values below are defined
here and contrast-verified by computation (script, 14 Dec 2026),
not copied from any audit.

Design stance, in one line: a calm, light, warm-neutral merchant
editor (Shopify-editor *behaviour*, own identity) with one deep-teal
accent, hairline borders and soft long shadows; the preview
storefront is a separate, believable fictional Bangladeshi
clothing & accessories shop (“Vestia”, ৳ prices) whose colors/fonts come only from the
user's scoped store variables. No gradients, no glassmorphism, no
emoji icons, Lucide only, sentence-case labels (no all-caps
eyebrows), no numbered-marker decoration.

## 1. Palette

### Editor tokens (Tailwind `@theme`, semantic names)

Components reference semantic tokens only (`bg-app`, `text-ink`,
`border-border`, `bg-accent`) — never hex literals and never a
hue-named token such as `--color-primary`.

| Token | Hex | Role |
|---|---|---|
| `--color-app` | `#FAFAF9` | App background behind panel/canvas |
| `--color-canvas` | `#F2F2F0` | Preview canvas well |
| `--color-surface` | `#FFFFFF` | Panel, cards, popovers, inputs |
| `--color-surface-subtle` | `#F7F7F5` | Grouped rows, hover wash |
| `--color-surface-hover` | `#F2F2F0` | Hover on subtle rows |
| `--color-ink` | `#141414` | Primary text |
| `--color-ink-secondary` | `#5E5E5E` | Secondary text, help text |
| `--color-ink-muted` | `#6E6E6A` | Captions, placeholders |
| `--color-accent` | `#0E7C66` | The one accent: primary action, active tab, focus ring |
| `--color-accent-hover` | `#0A5F4F` | Accent hover |
| `--color-accent-active` | `#084C3F` | Accent pressed |
| `--color-accent-strong` | `#0B5C4B` | Accent text on `--color-accent-soft` |
| `--color-accent-soft` | `#E4F0EB` | Active-tab fill, selected rows, badges |
| `--color-border` | `#E8E8E4` | Hairline dividers (decorative separation) |
| `--color-border-strong` | `#D8D8D2` | Card boundaries on tinted grounds |
| `--color-input-border` | `#8F8875` | Input boundaries (meaningful, ≥3:1) |
| `--color-input-border-hover` | `#7C7663` | Input hover boundary |
| `--color-danger` | `#B3261E` | Destructive solid, error icon/border |
| `--color-danger-strong` | `#9E2018` | Error text |
| `--color-danger-bg` | `#FEF3F2` | Error tint background |
| `--color-danger-border` | `#E5A49D` | Error tint boundary |
| `--color-warning-text` | `#7C5200` | Warning/dirty text |
| `--color-warning-bg` | `#FFF6DB` | Dirty/unsaved badge background |
| `--color-warning-border` | `#E3C26F` | Warning boundary |
| `--color-success` | `#146C43` | Saved/status solid |
| `--color-success-strong` | `#125C39` | Success text |
| `--color-success-bg` | `#EAF4EE` | Success tint background |
| `--color-overlay` | `rgb(10 10 10 / 0.44)` | Dialog scrim (never behind text) |

Exactly one filled action per view carries the accent (Save in the
top bar; confirm in dialogs). Peers stay neutral. Status is never
color-alone: dirty always pairs the warning tint with dot + text
("Unsaved changes"), saved pairs success tint with dot + text.

### Measured contrast (computed, WCAG 2.2)

| Pair | Ratio | Requirement |
|---|---|---|
| ink on surface/app | 18.42 / 17.64 : 1 | 4.5:1 text ✅ |
| ink-secondary on surface/app | 6.48 / 6.21 : 1 | 4.5:1 ✅ |
| ink-muted on surface/subtle | 5.12 / 4.77 : 1 | 4.5:1 ✅ |
| white on accent (`#0E7C66`) | 5.13 : 1 | 4.5:1 button text ✅ |
| white on accent-hover | 7.60 : 1 | ✅ |
| accent-strong on accent-soft | 6.79 : 1 | ✅ |
| white on danger | 6.54 : 1 | ✅ |
| danger-strong on danger-bg | 7.22 : 1 | ✅ |
| warning-text on warning-bg / white | 6.35 / 6.85 : 1 | ✅ |
| white on success | 6.45 : 1 | ✅ |
| input-border on surface/app | 3.53 / 3.38 : 1 | 3:1 UI boundary (1.4.11) ✅ |
| accent ring on app | 4.91 : 1 | 3:1 focus (1.4.11) ✅ |
| border hairline on surface | 1.35 : 1 | Decorative only — never the sole cue for a control |

### Store defaults and presets

Store colors are separate from editor tokens. At runtime they exist
only as `--store-primary`, `--store-secondary`,
`--store-on-primary` (computed), `--store-on-secondary` (computed),
`--store-font-heading`, `--store-font-body`, `--store-bg`,
`--store-button-radius`, `--store-card-radius`, and
`--store-heading-case` on the preview wrapper (ADR-007/019). The
storefront ink (`#141414`) and card surface (`#FFFFFF`) stay fixed
across presets so every preset keeps AA pairings; paper, shapes,
case, layouts, and footer tone vary per preset (v2 direction
briefs below, designed with frontend-design + taste-skill dials +
Impeccable critique; ui-ux-pro-max palette searches were run and
rejected as too generic for these briefs — palettes instead ground
in QubeGrid's niche-led templates (Vellora/Optica/Kairo/Bella/
Stride), BD handloom references, and 2026 preset-system patterns
(Concourse/Masthead dimensions tables).
`on-primary`/`on-secondary` below is whichever of white/ink the
luminance helper computes — measured here to prove a passing
choice exists for every preset:

**V2 direction briefs** (one signature per preset; anti-default
review per frontend-design: no renamed recolors — each changes
palette, paper, type voice, shapes, image ratio, hero/header
layout, footer tone, and density together):

- **Maroon Heritage** (default) — deep maroon + antique gold on
  ivory; Playfair serif formality, sharp tailored cards, maroon
  footer. Signature: old-money tailoring — heritage craft without
  commerce chrome. (Renamed from "Heritage Loom" Dec 2026 when the
  demo store became Vestia clothing & accessories.)
- **Monochrome Gallery** — black/white/pure-white silence;
  centered logo over nav, square everything, wide air, light
  footer. Signature: negative space does the selling.
- **Street Bold** — burnt orange + acid butter on sand;
  uppercase Poppins, pill buttons, chunky cards, photo-first
  stacked hero, dense grid. Signature: broadsheet loudness.
- **Blush Soft** — rose-plum on blush pink-white; Quicksand
  roundness everywhere (24px cards, tall 4:5 images), centered
  hero, light footer. Signature: softness as the brand.
- **Midnight Jewel** — navy + champagne on cool white;
  uppercase wide-tracked Manrope, centered header, flipped
  split hero, navy footer. Signature: jewellery-case restraint.

| Preset | Primary / Secondary / Paper | Font | Buttons / Cards (ratio) | Hero / Header / Footer / Case | Computed on-primary · Ink on secondary |
|---|---|---|---|---|---|
| **Maroon Heritage** | `#7E1D3A` / `#C9A227` / `#FFFBF0` | editorial-serif | 10px / 4px (4:3) | split / split / primary / normal −0.01em | white 9.89:1 ✅ · 7.62:1 ✅ |
| **Monochrome Gallery** | `#111827` / `#E5E7EB` / `#FFFFFF` | minimal-sans | 2px / 0px (1:1) | centered / centered / light / normal −0.02em | white 17.74:1 ✅ · 13.53:1 ✅ |
| **Street Bold** | `#C2410C` / `#BEF264` / `#FFF6E5` | modern-geometric | pill / 18px (1:1) | stacked / split / dark / **uppercase** −0.01em | white 5.18:1 ✅ · 14.10:1 ✅ |
| **Blush Soft** | `#6D5CA8` / `#F3EAF7` / `#FBF8FF` | soft-rounded | pill / 24px (4:5) | centered / split / light / normal −0.01em | white 5.61:1 ✅ · 15.72:1 ✅ |
| **Midnight Jewel** | `#D4AF37` / `#0F766E` / `#0D1526` (dark) | minimal-sans | 6px / 8px (4:5) | flipped / centered / primary / **uppercase** +0.06em | ink 8.76:1 ✅ · white-on-secondary 5.47:1 ✅ |

V2.1 (ADR-020): hues separated (lime vs gold, lilac vs maroon),
Jewel went truly dark (paper `#0D1526`, ink `#F5F0E6` via
`--store-ink`), Gallery hero photo is grayscale-treated, and
each preset carries its own hero photo whose material/palette
matches the vibe (knitwear rail, monochrome rack, court
sneakers, pink brushes, pearl necklace — chosen by screenshot).

Density: Gallery/Blush = airy, Heritage/Midnight = normal,
Street = dense. Presets apply colors + font + full style object
(content preserved), as an undoable draft change (ADR-005/019).
Style fields live in `ThemeConfig.style` (schema-defaulted for
pre-v2 drafts) so manual color/font edits after applying a preset
keep its shapes/layouts — presets are starting points, not locks.

## 2. Typography

Editor (loaded via `next/font`, variables on `<html>`):

| Role | Family | Size / line-height | Weight | Tracking |
|---|---|---|---|---|
| Top bar / panel title | Geist | 15px / 1.35 | 500 | −0.02em |
| Display (styleguide, empty states) | Geist | 20px / 1.25 | 500 | −0.025em |
| Body, labels | DM Sans | 14px / 1.5 | 400 (labels 500) | 0 |
| Body sm / help text | DM Sans | 13px / 1.45 | 400 | 0 |
| Caption | DM Sans | 12px / 1.4 | 400 | 0 |
| Inputs | DM Sans | 16px <sm, 14px ≥sm / 1.4 | 400 | 0 (iOS zoom rule) |
| Mono (hex, prices in editor) | Geist Mono | 12.5px / 1.4 | 400 + `tabular-nums` | 0 |

Headings ≥24px take −0.01…−0.02em; body wraps at ≥1.4 line-height;
long storefront copy caps at ~65ch with `text-wrap: pretty`.
Headings balance (`text-wrap: balance`), paragraphs never.
Weights below 18px are 400+; all faces/weights we render are loaded
(Geist variable; DM Sans 400/500/700).

Store pairings (catalog ids fixed in `02-architecture.md`):

| Id | Heading | Body |
|---|---|---|
| `editorial-serif` | Playfair Display 600/700 | Inter 400/500/600 |
| `minimal-sans` | Manrope 600/700/800 | Inter 400/500/600 |
| `modern-geometric` | Poppins 600/700 | Inter 400/500/600 |
| `soft-rounded` | Quicksand 600/700 | DM Sans 400/500/700 |

Store type scale by preview-frame container width:

| Role | <640px (Mobile frame) | 640–1023px (Tablet) | ≥1024px (Desktop) |
|---|---|---|---|
| Hero heading | 30px / 1.15 | 38px / 1.12 | 48px / 1.08, −0.01em |
| Section heading | 22px / 1.25 | 26px / 1.2 | 32px / 1.15 |
| Body | 15px / 1.55 | 16px / 1.55 | 16px / 1.6 |
| Product title | 14px / 1.4 500 | 15px / 1.4 500 | 15px / 1.4 500 |
| Price | 15px 600 `tabular-nums` everywhere | | |
| Button | 14px 600 sentence case | 15px 600 | 15px 600 |

## 3. Spacing, radius, shadows, motion

- **Spacing:** Tailwind 4px base scale only. Panel padding 16px,
  field vertical gap 16px (20px between groups), top bar 52px,
  card padding 16–20px, preview canvas padding 24px (16px <sm).
- **Radius tokens:** `--radius-control` 8px (inputs, buttons,
  selects, swatches 6px), `--radius-card` 12px, `--radius-dialog`
  12px, `--radius-frame` 12px desktop / 16px tablet / 20px mobile,
  badges full (`rounded-full`). Storefront CTA may be pill-shaped
  as brand design; editor controls never are.
- **Shadows (depth = hairline + soft long shadow):**
  `--shadow-panel`: `0 0 0 1px rgb(10 10 10 / .07), 0 2px 4px rgb(10 10 10 / .03), 0 16px 40px -20px rgb(10 10 10 / .12)`;
  `--shadow-popover`: `0 0 0 1px rgb(10 10 10 / .07), 0 4px 8px rgb(10 10 10 / .04), 0 16px 40px -12px rgb(10 10 10 / .16)`;
  `--shadow-dialog`: popover values at 1.2× alpha;
  `--shadow-frame`: `0 0 0 1px rgb(10 10 10 / .07), 0 2px 4px rgb(10 10 10 / .03), 0 30px 70px -20px rgb(10 10 10 / .14)`.
  Input focus halo: `--shadow-input-focus`: `0 0 0 4px rgb(14 124 102 / .12)`
  (teal at 12%, supplementing border + outline — never replacing them).
  Cards at rest: border only, no shadow.
- **Motion tokens:** `--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1)`,
  `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
  Durations: press 120ms, hover/fade 150ms, popover/tab-select
  180ms, dialog 220ms, device-frame morph 320ms ease-in-out
  (movement on screen). UI stays <300ms except the frame morph.
  Buttons `active:scale-[0.97]` 120ms on transform only; popovers
  scale from 0.97 + fade with `transform-origin` at the trigger
  (Radix `--radix-popover-content-transform-origin`); never
  `scale(0)`, never `transition: all`, never ease-in. **Keyboard-
  initiated actions (undo/redo, tab arrows) do not animate.**
  Everything motion/geometry is wrapped in
  `@media (prefers-reduced-motion: no-preference)` or Motion's
  reduced-motion handling; under reduce: instant width snap,
  opacity fades only. Hover transforms gated behind
  `@media (hover: hover) and (pointer: fine)`.

## 4. Layout

Desktop (≥1024px editor viewport):

```
┌──────────────────────────────────────────────────────────────┐
│ TopBar 52px: logo+store name · dirty/status · [Discard]      │
│              [Save changes] · device segmented control       │
├──────────┬───────────────────────────────────────────────────┤
│ Icon rail│ SettingsPanel 380px total (rail 64 + fields 316)  │
│ 64px     │  scrolls independently                            │
│ General  ├───────────────────────────────────────────────────┤
│ Header   │ Preview canvas (bg-canvas, padding 24)            │
│ Hero     │   ┌─ frame: Desktop 100% ─ Tablet 768 ─ Mobile 390┤
│ Featured │   │  storefront scrolls inside the frame         │
│ Footer   │   └───────────────────────────────────────────────┘
└──────────┴───────────────────────────────────────────────────┘
```

| Region | Rule |
|---|---|
| Top bar | 52px, `surface`, hairline bottom border, sticky. Left: Themely wordmark + store name (sentence case). Right: status region, Discard (secondary), Save changes (the one accent fill), device segmented control. Wraps to two rows <640px. |
| Icon rail | 64px inside the 380px panel. Five tab buttons (Lucide icon 20px + 11px sentence-case label under it, min-height 56px). Active: accent-soft fill, accent-strong text, 3px left indicator. Radix Tabs `orientation="vertical"` semantics on desktop. |
| Settings panel | 380px total (340px at 1024–1279px, rail 56px). Fields scroll (316px column, padding 16px, `scroll-padding-top` = topbar so focused fields never hide under it). |
| Preview canvas | `bg-canvas`, centers the frame, padding 24px. Frame: `surface`, radius per mode, `--shadow-frame`, height = available viewport height; storefront scrolls inside (`overflow-y:auto`). |
| Device frames | Desktop `w-full` (internal min layout 1024 via container queries), Tablet `768px`, Mobile `390px`; all `max-w-full`; width transition 320ms ease-in-out (reduced-motion: none). |
| Narrow editor (<1024px) | Stacked: top bar, horizontal scrollable tab bar (same Radix tabs, labels visible), fields, then preview at `70dvh`. Nothing essential hidden; page scrolls vertically. |

## 5. Component rules

Every interactive element defines **hover, focus-visible,
disabled, and keyboard** behaviour. Focus is a 2px solid
`--color-accent` outline, offset 2px (inset variant inside the tab
rail), via `:focus-visible` only. Minimum target 24px, aim 40px
high on desktop rows.

- **Buttons** (36px high, px-3.5, 14px/500 DM Sans, radius-control):
  *Primary* accent solid / white text; hover accent-hover; active
  accent-active + `scale-[0.97]`; disabled 50% opacity,
  `not-allowed`. *Secondary* surface + border-strong + ink text;
  hover surface-subtle. *Ghost* transparent; hover surface-subtle
  (icon buttons: 36×36, `aria-label` from visible purpose, e.g.
  "Remove navigation item Home"). *Danger* danger solid / white
  text, only as dialog confirm. Native `<button>` semantics —
  Enter/Space free. Save is `disabled` when not dirty, with the
  adjacent status text ("All changes saved") carrying the reason;
  Discard likewise disabled when clean (never hidden).
- **Inputs / textarea / select / number:** surface bg,
  input-border, radius-control, height 36px (textarea auto,
  min 72px), px-2.5; hover border-input-hover; focus border-accent
  + `shadow-input-focus` halo + ring; error: danger border + `aria-invalid` + described-by
  message in danger-strong 13px with icon (never color alone);
  disabled: surface-subtle bg, ink-muted text. Labels 13px/500 ink
  above, help 12px ink-secondary below, gap 6px. Placeholder is
  never a label. Selects are Radix/native-styled with visible
  chevron; numbers use `tabular-nums` stepping.
- **Toggles (Switch):** 40×24 track, knob 18px; off = surface-subtle +
  input-border with a bordered/shadowed white knob (white-on-white
  was invisible — QA-12), on = accent + white knob; whole 40px row is the
  hit target with its label; Space toggles (Radix); disabled 50%.
- **Color picker:** 40×36 swatch button (native
  `<input type="color">` styled as the swatch, `aria-label` =
  "Primary color, current value #1E4D3B") + mono hex text field +
  preset swatch grid in a Radix popover (origin-aware, 180ms).
  Selected swatch gets ring **and** check icon (not color alone).
  Invalid hex: field error state, preview unchanged, message via
  `aria-describedby`. Esc closes popover, focus returns to swatch.
- **Tabs (icon rail):** as §4. Hover surface-subtle; active
  accent-soft/accent-strong + indicator; focus ring inset;
  arrow keys move (Radix), activation per APG; never disabled.
- **Device segmented control:** subtle-tray pill (radius-full,
  padding 3px), buttons 40×32 with Lucide Monitor/Tablet/Smartphone
  + visible "Desktop / Tablet / Mobile" text (DOCX labels exact);
  active = surface + shadow-sm + ink, inactive = ink-secondary;
  `aria-pressed` on native buttons; focus ring inside tray.
- **Badges/status:** dirty = warning-bg + warning-text + dot +
  text; saved = success-bg + success-strong + dot + text. Status
  text lives in a permanently mounted `role="status"` region.
- **Cards/groups:** surface, border hairline, radius-card, padding
  16px; group titles Geist 15px/600 −0.01em; description 13px
  ink-secondary. Selected product rows: accent-soft bg + check.
- **List rows (nav/social):** label + URL inputs inline (stack on
  narrow), platform select for social, remove ghost icon button
  36px; "Add item" secondary button with Plus icon stays below.
- **Dialogs (AlertDialog):** overlay token, centered panel
  max-width 400px, radius-dialog, padding 20px, `--shadow-dialog`;
  title Geist 16px/600, body 14px ink-secondary; actions row right:
  Cancel (secondary, initial focus) + Discard changes (danger).
  Esc = cancel; focus returns to trigger on close.
- **Popovers:** surface, border hairline, radius-card,
  `--shadow-popover`, origin-aware 180ms scale/fade from trigger.
- **Empty states:** dashed input-border, radius-card, padding 24px,
  centred icon (ink-muted), title 14px/500, body 13px
  ink-secondary, one secondary action. Used for zero selected
  products and zero nav/social items.
- **Error states:** inline field errors as above; import/upload
  failures use a danger-bg tint box (icon + 13px danger-strong
  text + dismiss button), announced via `role="status"` (polite)
  unless action-blocking, then `role="alert"`.
- **Storefront pieces (preview only, Phase 4):** primary buttons
  use `--store-primary` bg with computed `--store-on-primary`
  text (pill radius allowed as brand styling); cards surface +
  hairline + radius-card; announcement bar uses
  `--store-secondary` with computed on-secondary text; prices in
  ৳ with `tabular-nums`; images `object-cover`, product
  `alt` = product name, decorative hero `alt=""`.

## 6. Token implementation map

- `app/globals.css`: `@import "tailwindcss"` + `@theme` semantic
  tokens (§1 names), radius/shadow tokens (§3), fonts (§2), base
  styles (body `bg-app text-ink font-sans antialiased` on root,
  `::selection` accent-soft, panel thin-scroll utility,
  `scroll-padding-top: 64px` on scrollers). No dark mode in scope.
- `app/layout.tsx`: `next/font/google` variables — Geist
  (`--font-geist-sans`), Geist Mono (`--font-geist-mono`), DM Sans
  400/500/700 (`--font-dm-sans`), Playfair Display 600/700
  (`--font-playfair`), Inter 400/500/600/700 (`--font-inter`),
  Manrope 600/700/800 (`--font-manrope`), Poppins 600/700
  (`--font-poppins`), Quicksand 500/600/700 (`--font-quicksand`);
  `lang="en"`, `antialiased` once on `<html>`.
- Runtime store variables (`--store-*`) are set inline by
  `StorefrontPreview` only (ADR-007) — they are never defined in
  `globals.css` and never on `:root`.
- The throwaway `/styleguide` review page rendered these tokens,
  type scale, and component states during Phase 3; it was removed
  in Milestone 8 after review (evidence screenshots now live in
  `docs/screenshots/`). It was the only place preset hex literals
  appeared inline.
