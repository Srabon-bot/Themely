# Themely verification map

Maintained source for verifying Themely's user-facing behaviour.
Read this index before driving the app, then use the matching
feature file as the recipe.

## Baseline preconditions

- Launch the production build on port 3100 (see `../SKILL.md`
  Launch) and pass Doctor. Never drive a server this run did not
  start.
- Harness: `/tmp/opencode/qa` with `@playwright/test@1.65.1`
  (`npx playwright cli …`), cached Chromium 1255.
- Start each journey from the default config: clear both
  `themely-theme-*` localStorage keys, reload, confirm the save
  badge reads "All changes saved" and the preview store is
  "Aranya Handloom".
- `/styleguide` is throwaway scaffolding — excluded from proof.

## Driving conventions

- Start every recipe from the baseline state unless its
  preconditions say otherwise.
- Snapshot before acting; act on fresh refs; snapshot after.
  Prefer role + accessible name over CSS/coordinates.
- Type like a user for evidence flows; verify side effects
  (storage keys, downloaded files, preview DOM), not just pixels.
- Restore defaults (reload with cleared storage) after a mutation
  journey. Never delete proof artifacts during cleanup.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the
  final screen.
- UI proof includes an ARIA snapshot and a screenshot with the
  editor identity visible.
- Record the feature ID and entry point used with every artifact.
- Report an unreachable path with the attempted command and the
  unmet precondition; do not report a skipped entry point as
  verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph, then
exactly four H2 sections in order: `Sub-features`,
`How to get to it (user POV)`, `Driving it with playwright-cli`,
`Gotchas`. Implementation details stay out; name only user paths,
stable handles, required state, commands, and observable proof.

## Features

- [General settings](./general.md) — presets, store name, colors (incl. invalid hex), font pairings.
- [Header](./header.md) — announcement toggle/text, logo URL/upload fallback, nav CRUD.
- [Hero section](./hero.md) — enable/disable, copy, background image, button text/URL.
- [Featured products](./featured.md) — heading, display count, product picker, empty state.
- [Footer](./footer.md) — description, social link CRUD, copyright.
- [Preview devices](./preview-devices.md) — Desktop/Tablet/Mobile frames, container reflow, click-to-edit.
- [Persistence, save and discard](./persistence.md) — draft reload, Save, confirmed Discard, undo/redo + shortcuts.
- [Order and theme data](./reorder-data.md) — drag/keyboard/button reorder, export/import JSON.
