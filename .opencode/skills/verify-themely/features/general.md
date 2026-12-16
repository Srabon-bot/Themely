# General settings

General lets a merchant start from a style preset, rename the store, change primary/secondary colors (with validation), and pick the storefront font pairing — all reflected instantly in the preview.

## Sub-features

- `general-presets` applies preset colors + font without touching content.
- `general-store-name` renames the store in top bar and preview header.
- `general-colors` commits valid hex/natives/swatches and rejects invalid hex without preview change.
- `general-fonts` switches the loaded font pairing and previews it live.

## How to get to it (user POV)

- Choose the `General` tab in the icon rail (default active tab on load).

## Driving it with playwright-cli

Preconditions:

- Baseline state (see `./README.md`); General tab active.

- **Preset apply.** Snapshot, then click the `Bold` preset button. The preset shows pressed state, the preview primary becomes `#c2410c`, and the save badge reads "Unsaved changes".
- **Store name.** Type a multi-word name character by character into the `Store name` textbox (e.g. `Rina Boutique`). The top-bar subtitle and preview header follow, spaces intact.
- **Invalid hex.** Clear the `Primary color hex value` textbox and type `not-a-color`. An error description appears, the field is invalid, and the preview primary is unchanged. Blur reverts the draft to the committed value.
- **Valid hex.** Type `#1E4D3B`. The preview primary updates on the committed keystrokes.
- **Swatch popover.** Open the primary swatch button (`Primary color, current value …`). A popover with preset swatches and a native `Custom color` input appears; choosing a swatch marks it pressed with a check and updates the preview.
- **Font pairing.** Open the `Font selection` select and choose `Minimal sans`. The sample line and the whole preview switch to Manrope/Inter.
- **Proof.** Screenshot the popover open state and the post-change General tab (artifacts under the run dir, named `general-*`).

## Gotchas

- Typing a store name with spaces is the regression case for per-keystroke trimming — assert the rendered name, not the draft.
- The hex field commits on every valid keystroke; assert preview colour stability mid-type for invalid text.
- Preset buttons toggle via `aria-pressed`; a preset matching current colors+font+style reads pressed on load (Maroon Heritage).
- Presets apply the full style object (paper, radii, image ratio, heading case/tracking, hero/header layouts, footer tone, density) — assert computed styles (CTA/card radius, heading transform), not just colors (QA-03/ADR-019).
