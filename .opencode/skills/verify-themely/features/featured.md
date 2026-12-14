# Featured products

Featured products controls the product grid section: heading, how many selected products to display, and which predefined products are selected (in selection order).

## Sub-features

- `featured-toggle` enables/disables the section.
- `featured-count` clamps display to `min(count, selected)`.
- `featured-picker` tick/untick products; selection order is display order.
- `featured-empty` shows the empty state at zero selected or zero count.

## How to get to it (user POV)

- Choose the `Featured Products` tab in the icon rail.

## Driving it with playwright-cli

Preconditions:

- Baseline state (4 products selected, count 4).

- **Picker.** Untick `Essential crew-neck tees, 3-pack` via its `Show …` checkbox — it leaves the preview grid. Re-tick it — it appends last (selection order), proving order semantics.
- **Count clamp.** Set `Number of products to display` to `2` — exactly 2 cards render. Set it above the selected count — display stops at the selected count.
- **Empty state.** Set count `0` (or untick everything). The preview shows the dashed empty state ("No products to show yet") while the section heading remains.
- **Toggle.** Disable `Enable featured products` — the whole section incl. heading leaves the preview DOM; re-enable restores it with settings intact.
- **Proof.** Screenshots: 2-card grid, empty state (`featured-*`); pricing shows ৳ with tabular figures and compare-at strike where present.

## Gotchas

- The count field clamps to 0–8 on commit; typing beyond range settles at the bound — assert rendered card count, not the raw typed number.
- A product whose image fails renders an initial-letter tile, still labelled by its name heading — do not assert the photo URL.
- Unticking then re-ticking moves a product to the end; this is expected, not a reorder bug (section order is separate — see reorder-data).
