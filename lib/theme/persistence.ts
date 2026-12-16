import { parseThemeConfig } from "./schema";
import type { ThemeConfig } from "./types";

/**
 * Versioned localStorage persistence for the draft + saved-snapshot
 * model (ADR-005). Pure string/storage-boundary helpers only: DOM
 * access stays in the client provider (Slice 3), which also owns
 * the hydration-safe mount-load sequence. Only `present` configs
 * are ever persisted — never undo history.
 */

export const DRAFT_STORAGE_KEY = "themely-theme-draft-v1";
export const SAVED_STORAGE_KEY = "themely-theme-saved-v1";
/** Raw bytes of an unreadable draft, kept aside before autosave overwrites (F36). */
export const CORRUPT_DRAFT_BACKUP_KEY = "themely-theme-draft-corrupt-v1";

type StorageLike = Pick<Storage, "getItem" | "setItem">;

/** Parse a stored JSON string; null on any failure (caller falls back). */
export function parseStoredThemeConfig(
  raw: string | null,
): ThemeConfig | null {
  if (!raw) return null;
  try {
    return parseThemeConfig(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

export function serializeThemeConfig(config: ThemeConfig): string {
  return JSON.stringify(config);
}

/** Load + validate a config from storage; null if absent/invalid. */
export function loadThemeConfig(
  storage: StorageLike,
  key: string,
): ThemeConfig | null {
  try {
    return parseStoredThemeConfig(storage.getItem(key));
  } catch {
    return null;
  }
}

/**
 * Persist a config. Returns false instead of throwing when storage
 * is unavailable or full (quota) — the caller keeps the in-memory
 * state and surfaces the failure, never crashes the editor.
 */
export function saveThemeConfig(
  storage: StorageLike,
  key: string,
  config: ThemeConfig,
): boolean {
  try {
    storage.setItem(key, serializeThemeConfig(config));
    return true;
  } catch {
    return false;
  }
}
