# Footer settings

Footer controls the description, social media links, and copyright line at the bottom of the storefront preview.

## Sub-features

- `footer-text` edits description and copyright, rendered in the dark footer.
- `footer-social` adds/edits/removes platform links shown as pills.

## How to get to it (user POV)

- Choose the `Footer` tab in the icon rail.

## Driving it with playwright-cli

Preconditions:

- Baseline state; footer shows default description, 2 social pills, copyright.

- **Text edits.** Replace `Footer description` and `Copyright text`; both update in the preview footer.
- **Social CRUD.** `Add social link`, choose a platform in the `Social link N platform` select (e.g. TikTok), type its URL character by character. A matching pill appears in the preview footer. Change the platform — the pill label follows. Remove it via `Remove tiktok link`; the pill disappears.
- **Empty socials.** Remove all links: the footer shows "No social links yet." without breaking layout.
- **Proof.** Screenshots: footer after edits, empty-socials state (`footer-*`). Hover a pill: it fills with the primary color.

## Gotchas

- Social pills are text links (Lucide v1 has no brand icons): assert by platform label text and `aria-label` (`<Store> on <Platform>`), not by icon presence.
- Platform select is a Radix combobox — snapshot after opening it; refs from before opening are stale.
- Footer is fixed frame (not reorderable, not disableable) per ADR-010.
- New social rows seed an empty URL (QA-01): a bare `https://` fails the safe-URL schema and silently rejects the whole add — assert the row count after `Add social link`.
