# Persistence, save and discard

Edits autosave as a draft in browser storage; Save snapshots it; Discard (confirmed) reverts to the snapshot. Undo/redo cover the edit history with button and keyboard entry points.

## Sub-features

- `persist-draft` restores unsaved edits after reload with an "Unsaved changes" badge.
- `persist-save` clears the dirty badge and survives reload as the saved state.
- `persist-discard` reverts draft to saved snapshot behind a confirmation dialog; discarded work cannot be undone back.
- `persist-history` undo/redo via buttons and Ctrl/Cmd shortcuts (native undo wins inside text fields).

## How to get to it (user POV)

- Top bar: `Undo` / `Redo` icon buttons, `Discard`, `Save changes`, and the save-status badge.
- Keyboard: Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z, Ctrl+Y (outside form fields).

## Driving it with playwright-cli

Preconditions:

- Baseline state; badge reads "All changes saved".

- **Draft reload.** Rename the store. Badge reads "Unsaved changes". Reload the page: the new name is still in the textbox and preview, badge still unsaved. `localstorage-list` shows `themely-theme-draft-v1` containing it.
- **Discard.** Choose `Discard`: a dialog ("Discard unsaved changes?") appears with initial focus on `Keep editing`. Cancel with Escape — draft intact. Reopen, choose `Discard changes` — name reverts to the saved value, badge clears, and Undo now does nothing (discarded work is not resurrectable).
- **Save.** Edit again, choose `Save changes`: badge becomes "All changes saved", `themely-theme-saved-v1` matches the draft, and reload keeps both states consistent.
- **History.** Make two discrete edits (toggle + text). Click `Undo` twice — both revert in order; `Redo` reapplies. Focus the preview (outside inputs) and press Ctrl+Z / Ctrl+Shift+Z — same behaviour. Focus a textbox and press Ctrl+Z — only the text undoes, theme state unchanged.
- **Proof.** Screenshots: dialog open, unsaved vs saved badge states (`persistence-*`); record `localstorage-list` output beside them.

## Gotchas

- Draft writes debounce ~300ms but flush on `pagehide`/tab-hide (QA-02): an immediate reload still preserves the edit — assert storage after reload without waiting out the debounce.
- First paint renders defaults (server snapshot) before the stored draft swaps in; assert post-hydration state via the textbox value, not instant text.
- Storage is origin-scoped to the dev port: changing ports strands previous drafts by design.
