# Preview devices and click-to-edit

The preview frame morphs between Desktop, Tablet, and Mobile widths; the storefront reflows by frame (container) width, and clicking a preview section jumps the panel to its tab.

## Sub-features

- `preview-devices` switches frame width with an animated morph (instant under reduced motion).
- `preview-container` reflows hero/grid by frame width, not browser width.
- `preview-click-edit` maps section clicks to settings tabs.

## How to get to it (user POV)

- Use the `Desktop` / `Tablet` / `Mobile` segmented control above the preview frame on the canvas (labels always visible; below `lg` the canvas sticks to the viewport bottom while you scroll the form).
- Click any storefront section in the preview.

## Driving it with playwright-cli

Preconditions:

- Baseline state at a wide browser viewport (≥1440px); scroll the preview part-way to record its scroll position.

- **Morph.** Click `Mobile`: the frame animates to 390px, the caption reads "Mobile frame: 390px" (measured frame width, all modes), hero stacks (photo top), grid goes 2 columns. Screenshot mid-morph (~100ms after click) and settled.
- **Interrupt.** Click `Desktop`, then `Tablet` mid-animation: the frame retargets smoothly with no jump or freeze.
- **Container vs viewport.** At the wide viewport, resize the *browser* narrower: the editor stacks but the storefront keeps its frame-driven layout until the frame width itself crosses breakpoints.
- **Reduced motion.** Emulate reduced motion (`playwright-cli set-reduced-motion reduce` in a spec context / OS setting): device switches snap instantly with no width animation.
- **Click-to-edit.** Click the hero heading in the preview → `Hero Section` tab activates. Click the footer → `Footer` tab. Click the announcement bar → `Header` tab. Hovering a section shows an inset primary outline.
- **Proof.** Screenshots: three frame widths settled, one mid-morph (`devices-*`).

## Gotchas

- `playwright-cli resize` resizes the browser window, not the preview frame — use the device buttons for frame proof.
- Scroll position inside the preview must survive device switches; assert scrollTop before/after.
- Click-to-edit is a mouse enhancement only: sections are not focusable, and tabs remain the keyboard path — do not fail keyboard journeys for missing section focus.
- Tailwind v4 named container variants are a compact scale (@md=28rem, @lg=32rem), NOT viewport breakpoints — preview code uses `@min-[48rem]` / `@min-[64rem]`. Assert tablet grid columns = 3 (QA-03).
- Below 48rem the header nav collapses behind a burger button (`Open menu`/`Close menu`, `aria-expanded`): Escape closes from either the button or the panel and returns focus to the button; a link click closes too. The desktop nav row is hidden at narrow widths — assert the burger, not the row.
