# 02 — Architecture

Status: Phase 2 draft for STOP-gate approval. Drives Phase 4 slices.
A11y requirements fold in the `better-accessibility` skill (loaded
14 Dec 2026): native elements first, `focus-visible` rings, keyboard
paths for every pointer interaction (incl. drag, WCAG 2.5.7),
labelled controls, announcing errors/status, reduced motion.

## Folder structure

```
app/
  layout.tsx          Server: fonts (next/font variables), metadata
  page.tsx            Server shell rendering <ThemeEditor/>
  globals.css         Tailwind v4 @theme editor tokens + base styles
components/
  editor/
    ThemeEditor.tsx       Shell: provider + layout (topbar/panel/preview)
    ThemeProvider.tsx     Client: context, reducer, history, persistence
    TopBar.tsx            Save / Discard / dirty badge / device switch
    SettingsPanel.tsx     Radix Tabs shell over the 5 tab panels
    SectionOrderList.tsx  dnd-kit reorder of movable sections
    PresetGallery.tsx     General-tab presets (colors + font)
    tabs/                 GeneralTab, HeaderTab, HeroTab,
                          FeaturedTab, FooterTab (thin, config-driven)
    fields/               DynamicField switch + TextField, ColorField,
                          ToggleField, SelectField, NumberField,
                          ListField, ProductPickerField, ImageField
  preview/
    StorefrontPreview.tsx Scoped CSS-variable wrapper + container frame
    AnnouncementBar.tsx  Header.tsx  HeroSection.tsx
    FeaturedProducts.tsx ProductCard.tsx  Footer.tsx
  ui/                   shadcn primitives (button, input, label, tabs,
                          switch, select, popover, alert-dialog, badge)
lib/
  theme/
    types.ts            ThemeConfig and sub-types, StoreFont, Product
    schema.ts           zod schemas (config, fields, safe URLs, hex)
    defaults.ts         Default config, presets, store font catalog
    mock-products.ts    ~8 predefined products (৳, images + fallback)
    reducer.ts          Pure theme reducer + history wrapper
    persistence.ts      Versioned localStorage load/save (draft/saved)
    color.ts            Hex normalisation, luminance, contrast text
    equality.ts         Deep-equal for ThemeConfig (dirty check)
    image-file.ts       Upload validation + downscale to data-URL
  form-config.ts        Tab/group/field definitions for the renderer
hooks/
  (provider-adjacent hooks only if a component earns one; prefer
   context + pure lib functions over hook sprawl)
types/
  form.ts               FieldDef discriminated union
docs/                   00-research … 06-design-system, this file
```

## Types (`lib/theme/types.ts`)

```ts
export type StoreFontId =
  | "editorial-serif" | "minimal-sans"
  | "modern-geometric" | "soft-rounded"; // catalog fixed in Phase 3

export interface NavItem   { id: string; label: string; url: string }
export type SocialPlatform =
  | "facebook" | "instagram" | "x" | "youtube" | "tiktok" | "website";
export interface SocialLink { id: string; platform: SocialPlatform; url: string }

export interface ThemeConfig {
  storeName: string;
  colors: { primary: string; secondary: string };
  fontId: StoreFontId;
  announcement: { enabled: boolean; text: string };
  header: { logoUrl: string; logoDataUrl?: string; navItems: NavItem[] };
  hero: {
    enabled: boolean; heading: string; subheading: string;
    backgroundImageUrl: string; backgroundImageDataUrl?: string;
    buttonText: string; buttonUrl: string;
  };
  featured: {
    enabled: boolean; heading: string;
    productCount: number; selectedProductIds: string[];
  };
  footer: { description: string; socialLinks: SocialLink[];
            copyrightText: string };
  /** Movable middle sections only (ADR-010). Frame sections fixed. */
  sectionOrder: Array<"hero" | "featured">;
}
```

Persisted uploads: `logoDataUrl` / `backgroundImageDataUrl` hold a
downscaled `data:` URL when storage allows (ADR-011); preview source
resolution is data-URL → URL field → fallback. All other fields are
plain JSON. zod `ThemeConfigSchema` validates the whole config on
load/import; per-field schemas validate single edits.

## State flow

```
control change
  → DynamicField dispatches { type:"field/set", tab, field, value,
                              coalesceKey?, at }
  → ThemeProvider dispatch (client boundary)
  → history wrapper (coalesce / push / clear — see below)
  → pure themeReducer (zod-validates the field value, returns next)
  → { past, present, future } present = ThemeConfig
  → Context consumers re-render in the same commit:
       SettingsPanel (controlled values) +
       StorefrontPreview (scoped vars, sections, fonts)
  → effect (post-commit, debounced 300ms, loaded-guard):
       persist present → draft key
```

Actions (discriminated union, all carry no functions):

- `field/set` — one field in one tab section; `tab`+`field` name the
  path, the reducer's per-section handlers apply the zod-checked value.
- `config/replace { config, history: "push" | "clear" }` — presets
  (push; colors+font only, content preserved), import (push, after
  zod parse), initial load and Discard (clear).
- `history/undo` / `history/redo` — wrapper-level only.
- `section/reorder { order }` — movable list only.

**History + coalescing.** Internal state is
`{ past: ThemeConfig[]; present: ThemeConfig; future: ThemeConfig[];
lastCoalesceKey: string | null; lastAt: number }` (never persisted).
The wrapper coalesces `field/set` actions with the same
`coalesceKey` (e.g. `hero.heading`, `colors.primary`) arriving
within 800 ms: `present` updates but no new `past` entry is pushed,
so one undo = one finished field edit. Discrete actions (toggles,
list add/remove, reorder, replace-push) always push and clear the
coalescing key. `at` travels in the action (caller-supplied
timestamp) so the reducer stays pure and tests are deterministic.
Undo/redo swap `present` with `past`/`future` ends. Discard and
initial load use `history:"clear"` — undo cannot resurrect
discarded or pre-load state.

**Provider responsibilities** (`ThemeProvider`, the only client
component that owns state):

- `useReducer` with defaults; mount effect loads draft + saved
  configs (zod-parsed, defaults on any failure), then flips a
  loaded flag. The persistence effect is guarded by that flag so
  defaults never overwrite stored state on first paint.
- `savedConfig` in `useState` (outside the reducer/history).
  `isDirty = !deepEqual(present, savedConfig)`.
- `save()`: write present → saved key, set `savedConfig = present`.
- `discard()`: dispatch `config/replace` (clear) with `savedConfig`;
  draft effect then persists the reverted config.

## Dynamic form renderer

Tabs are data, not hand-built forms. `lib/form-config.ts` declares,
per tab, an ordered list of groups, each with field definitions:

```ts
type FieldDef =
  | { kind: "text";     section: TabId; field: string; label: string;
      placeholder?: string; multiline?: boolean }
  | { kind: "color";    section; field; label; swatches: string[] }
  | { kind: "toggle";   section; field; label }
  | { kind: "select";   section; field; label;
      options: { value: string; label: string }[] }
  | { kind: "number";   section; field; label; min; max; step }
  | { kind: "image";    section; field; label; uploadKind: "logo" | "hero" }
  | { kind: "list";     list: "navItems" | "socialLinks"; label }
  | { kind: "productPicker"; label }
  | { kind: "fontSelect"; label }
```

`DynamicField` switches on `kind`, reads the value from context by
path, and dispatches `field/set` (lists dispatch the whole new array
with a per-row/per-field `coalesceKey`). Tab components map config →
groups → fields; adding a field is a config entry, not JSX. Color
fields keep transient hex text in local component state and commit
only valid `#rrggbb`; URLs commit raw text (preview falls back
safely) with an inline `aria-describedby` hint when the scheme is
unsafe. List rows expose label/URL inputs, platform select (social),
and a labelled remove button per row (accessible name starts with the
visible "Remove" text, e.g. `Remove navigation item Home`).

## Scoped theming to the preview

`StorefrontPreview` renders one wrapper `<div>` with inline CSS
custom properties and a Tailwind container:

```tsx
style={{
  "--store-primary": config.colors.primary,
  "--store-secondary": config.colors.secondary,
  "--store-on-primary": readableTextColor(config.colors.primary),
  "--store-font-heading": font.headingVar,   // next/font variable
  "--store-font-body": font.bodyVar,
}}
```

Nothing store-related touches `:root` or the editor's `@theme`
tokens. Device mode sets the frame width (Desktop: 100% up to a cap,
Tablet: 768px, Mobile: 390px, always `max-width:100%`) with a
transition; the inner canvas is `[container-type:inline-size]` and
storefront sections switch layout via container queries
(`@sm:`/`@md:`), so preview responsiveness follows the frame, not
the browser window. Store fonts load in the server root layout as
`next/font` CSS variables for every catalog pairing; only the
preview wrapper references the active pairing's variables.

Section frame order is fixed: announcement (if enabled) → header →
movable sections (`sectionOrder`: hero, featured; each rendered only
if its `enabled` flag is on) → footer. Hero/featured disabled =
absent from the DOM, not hidden.

## Product display rule

Visible products = `selectedProductIds` resolved against mock data,
in selection order, sliced to `min(productCount, selected.length)`.
Zero selected or zero count renders the empty state inside the
(possibly still-enabled) section.

## Images

- URL fields: plain `<img>` (arbitrary user URLs can't use
  `next/image` optimisation), `onError` → fallback UI (logo:
  store-name initials tile; hero: secondary-color block; product:
  initial tile with `role="img"` + product-name label).
- Uploads (ADR-011): file input accepts images; immediate preview
  uses `URL.createObjectURL`; then the file is downscaled on a
  canvas (max 1600px edge, JPEG 0.82 / PNG for transparency) and
  stored as the section's data-URL in the draft. If the result
  exceeds a size cap (~400 KB) or storage throws, keep the session
  object-URL preview and leave the persisted field untouched.
- URL safety: allow `http:`, `https:`, root-relative `/…`, and `#`
  placeholders for links; anything else (e.g. `javascript:`) is
  neutralised to `#` at render and flagged in the editor.

## Accessibility architecture (WCAG 2.2 AA targets)

- Native elements and Radix primitives first (`<button>`, `<a>`,
  real inputs); no `div onClick`, no positive `tabindex`, no ARIA
  where a native element exists.
- Radix Tabs keyboard model (arrows/Home/End, activation follows
  APG). Every input has a `<label>` sharing its hit target; errors
  use `aria-invalid` + `aria-describedby`; icon-only buttons get an
  `aria-label` starting with visible text; decorative images
  `alt=""`, product images carry the product name.
- Save/dirty status lives in a permanently-mounted `role="status"`
  live region (stable empty node, text updates via it); discard
  confirmation is Radix `AlertDialog` (focus moves in, returns to
  trigger, Escape cancels).
- `:focus-visible` rings from an editor token, ≥3:1 against adjacent
  colors (1.4.11); sticky top bar never covers the focused element
  (scroll padding on the panel scroller).
- Drag reorder ships with visible up/down buttons per movable
  section (single-pointer/keyboard alternative, WCAG 2.5.7) and
  ≥24px targets, aiming 40px on desktop.
- All animation (device width, section mount) is opt-in under
  `@media (prefers-reduced-motion: no-preference)`; opacity fades
  remain. Editor reflows at 320px; no `user-scalable=no`, inputs
  use 16px text to avoid iOS zoom.

## Testing and verification

- Vitest unit tests for reducer/history/coalescing, persistence
  parse-fallback, color contrast helper, deep-equal, and image-file
  validation (pure parts). No component/e2e tests before the
  15 Dec freeze (ADR-015).
- Scripts after scaffold: `typecheck`, `lint`, `test`, `build` —
  all must pass before every commit and at the Phase 5 gate.
- Each build slice ends with the user verifying in the browser.
