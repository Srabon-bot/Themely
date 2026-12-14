# Hero section

Hero controls the top storefront section: visibility, heading, subheading, background image, and call-to-action button text/link.

## Sub-features

- `hero-toggle` enables/disables the section (absent from preview DOM when off).
- `hero-copy` edits heading and subheading.
- `hero-image` accepts a background URL or upload with a designed fallback.
- `hero-cta` edits button text and URL (safe schemes only).

## How to get to it (user POV)

- Choose the `Hero Section` tab in the icon rail.

## Driving it with playwright-cli

Preconditions:

- Baseline state; hero visible in preview with default copy.

- **Copy edits.** Replace `Heading` and `Subheading`; both update in the preview on commit. Type character-by-character for one edit to prove live updates.
- **Toggle off/on.** Toggle `Enable hero section` off — the hero heading leaves the preview DOM entirely. Toggle back on and confirm the same copy returns (settings retained while hidden).
- **Broken background.** Set `Background image` URL to `https://invalid.example/hero.jpg`. The photo side shows the solid fallback tile; copy side contrast is unchanged.
- **Upload.** Upload a photo to `Upload image`; preview photo changes and persists across reload (small file).
- **Button URL.** Type `javascript:alert(1)` into `Button URL` — it never commits (error text; preview link stays inert). Then commit `https://example.com/shop` and confirm the preview button carries that href but clicking never leaves the editor.
- **Proof.** Screenshots: hero disabled, fallback tile, uploaded photo (`hero-*`).

## Gotchas

- The photo never sits under text by design — judge contrast on the copy side (secondary ground), not over the image.
- Hidden ≠ deleted: toggling off must keep heading/button values for when it is re-enabled.
- URL drafts revert on blur when invalid; assert the committed value in the textbox after blur, not the draft.
- Judge the default hero photo by screenshot, not URL: `object-cover` crops differently in the tall hero panel vs product cards (QA-06 replaced two unsuitable defaults).
