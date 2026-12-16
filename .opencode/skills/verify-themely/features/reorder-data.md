# Section order and theme data

Merchants can reorder the hero/featured sections (drag, keyboard, or buttons) and export/import the whole theme as JSON.

## Sub-features

- `order-drag` reorders via the grip handle (pointer or keyboard sensors).
- `order-buttons` reorders via up/down buttons (single-pointer alternative).
- `data-export` downloads the current draft as `themely-theme.json`.
- `data-import` validates, confirms, then applies an imported file as an undoable edit; invalid files change nothing.

## How to get to it (user POV)

- General tab → `Section order` group (grip handles labelled `Drag to reorder …`, `Move … up/down` buttons).
- General tab → `Theme data` group (`Download theme backup` / `Restore from theme file`).

## Driving it with playwright-cli

Preconditions:

- Baseline order: hero above featured products in the preview.
- A known-good export file ready to import (produce one via Export first).

- **Button reorder.** Choose `Move Featured Products up`. In the preview DOM the featured heading now precedes the hero heading; the up button for the first row and down button for the last row are disabled.
- **Keyboard reorder.** Focus the `Drag to reorder Hero Section` grip, press Space to lift, ArrowDown, Space to drop. Order swaps; a screen-reader announcement of the move is made by the dnd live region.
- **Pointer drag.** Drag a grip handle to the other row's position with mouse down/move/up. Order matches the button result.
- **Export.** Choose `Download theme backup`; a download `themely-theme.json` arrives. Read it back: it parses as JSON and contains the current store name/colors.
- **Import.** Change the store name, then restore the exported file via `Restore from theme file` and confirm in the `Replace the current theme?` dialog (`Replace theme`). The exported state returns, badge shows unsaved, and Undo (or the notice's `Undo import` action) reverts the import.
- **Invalid import.** Import a text file that is not theme JSON. An error notice appears naming the first problem (…Nothing was changed) and the current config is untouched, verified by textbox + storage read-back. Cancelling the confirmation dialog also changes nothing — assert both paths.
- **Proof.** Screenshots: swapped order, import success/error notices (`reorder-data-*`); keep the exported JSON as an artifact.

## Gotchas

- Header, announcement, and footer are fixed frame — absence of handles for them is correct (ADR-010), not a missing feature.
- Reorder is instant and undoable as one history step; a drag that lands back on its origin changes nothing.
- Import replaces the whole draft (including saved-snapshot divergence): always assert the post-import badge and use Undo to recover if the file was wrong.
