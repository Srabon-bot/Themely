# Header settings

Header controls the announcement bar, logo, and navigation menu items shown at the top of the storefront preview.

## Sub-features

- `header-announcement` shows/hides the bar and edits its text.
- `header-logo` accepts a logo URL or a local upload. Fallback when no/failed image: the Woven V mark while the store name is Vestia (ADR-021), the initials tile for any other name.
- `header-nav` adds, edits, and removes navigation items shown in the preview header.

## How to get to it (user POV)

- Choose the `Header` tab in the icon rail.

## Driving it with playwright-cli

Preconditions:

- Baseline state; preview announcement visible with default text.

- **Toggle + text.** Toggle `Show announcement bar` off — the bar leaves the preview DOM. Toggle on and replace `Announcement text`; the preview bar text follows.
- **Broken logo URL.** Type `https://invalid.example/logo.png` into the `Logo URL` textbox character by character. The header falls back to the Woven V mark (default Vestia name; initials tile after a rename) — no broken-image icon — and the store name remains readable.
- **Logo upload.** Upload a small PNG to the `Upload logo` file input (via the adjacent label). The preview header swaps to the uploaded image; reload the page and confirm it persists (data-URL in the draft).
- **Nav CRUD.** `Add navigation item`, type a label + URL into the new row (`Navigation item N label` / `… URL`), confirm it appears in the preview nav; edit the label; remove it with its labelled remove button and confirm it disappears.
- **Proof.** Screenshots: announcement off/on, broken-logo fallback, nav row mid-edit (`header-*`).

## Gotchas

- URL fields hold a local draft: unsafe schemes (e.g. `javascript:`) never commit and show an inline error; the last valid URL stays in the preview.
- An upload that exceeds the persistence cap previews for the session only, with a warning notice — reload and it is gone by design (ADR-011); assert the notice, not persistence.
- Preview nav links are inert: clicking them must not navigate away from the editor.
- The Woven V fallback is name-conditional (ADR-021): rename the store and it swaps to the initials tile; rename back to Vestia and it returns. Its color is `--store-primary`, so it recolors per preset (Jewel: champagne on navy).
