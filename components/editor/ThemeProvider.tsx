"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  useSyncExternalStore,
  type Dispatch,
  type ReactNode,
} from "react";
import { createDefaultThemeConfig } from "@/lib/theme/defaults";
import { deepEqual } from "@/lib/theme/equality";
import {
  CORRUPT_DRAFT_BACKUP_KEY,
  DRAFT_STORAGE_KEY,
  SAVED_STORAGE_KEY,
  loadThemeConfig,
  parseStoredThemeConfig,
  saveThemeConfig,
} from "@/lib/theme/persistence";
import {
  createHistoryState,
  themeHistoryReducer,
  type ThemeAction,
} from "@/lib/theme/reducer";
import { getHistoryShortcut, isEditableTarget } from "@/lib/theme/shortcuts";
import type { TabId, ThemeConfig } from "@/lib/theme/types";

/**
 * Client state owner (Slice 3): reducer + history, hydration-safe
 * mount load, debounced draft persistence, saved snapshot,
 * Save/Discard (ADR-005/006). Field components dispatch through
 * `dispatchField`, which stamps coalescing metadata.
 */
export interface ThemeContextValue {
  config: ThemeConfig;
  savedConfig: ThemeConfig;
  isLoaded: boolean;
  isDirty: boolean;
  storageError: boolean;
  /** Stored draft existed but could not be parsed; defaults loaded (F36). */
  draftCorrupt: boolean;
  /** A previous unsaved draft was restored on load (F15). */
  draftRestored: boolean;
  /** Another tab saved a newer draft, loaded here (F37). */
  externalUpdate: boolean;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  dispatchTheme: Dispatch<ThemeAction>;
  dispatchField: (
    tab: TabId,
    field: string,
    value: unknown,
    coalesceKey?: string,
  ) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  save: () => void;
  discard: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}

/*
 * One-time localStorage snapshot via useSyncExternalStore: the
 * server/hydration snapshot is empty (defaults render first, no
 * mismatch), then React swaps in the parsed client snapshot.
 * Cached at module scope so getSnapshot identity stays stable;
 * our own writes go through save()/the persist effect, not this
 * snapshot; cross-tab writes arrive via the storage listener (F37).
 */
interface LoadSnapshot {
  draft: ThemeConfig | null;
  saved: ThemeConfig | null;
  corrupt: boolean;
}

const EMPTY_LOAD: LoadSnapshot = { draft: null, saved: null, corrupt: false };
const DEFAULT_SAVED_FALLBACK: ThemeConfig = createDefaultThemeConfig();
let loadCache: LoadSnapshot | null = null;

function getLoadSnapshot(): LoadSnapshot {
  if (!loadCache) {
    const storage = window.localStorage;
    const rawDraft = storage.getItem(DRAFT_STORAGE_KEY);
    const draft = parseStoredThemeConfig(rawDraft);
    const corrupt = rawDraft !== null && draft === null;
    if (corrupt) {
      // Keep the unreadable bytes aside before autosave overwrites them.
      try {
        storage.setItem(CORRUPT_DRAFT_BACKUP_KEY, rawDraft);
      } catch {
        // Best effort only; the editor still loads from defaults.
      }
    }
    loadCache = {
      draft,
      saved: loadThemeConfig(storage, SAVED_STORAGE_KEY),
      corrupt,
    };
  }
  return loadCache;
}

function getServerLoadSnapshot(): LoadSnapshot {
  return EMPTY_LOAD;
}

function subscribeNoop(): () => void {
  return () => {};
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    themeHistoryReducer,
    null,
    () => createHistoryState(createDefaultThemeConfig()),
  );
  const loadSnapshot = useSyncExternalStore(
    subscribeNoop,
    getLoadSnapshot,
    getServerLoadSnapshot,
  );
  const [savedOverride, setSavedOverride] = useState<ThemeConfig | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [externalUpdate, setExternalUpdate] = useState(false);
  const configRef = useRef<ThemeConfig>(createDefaultThemeConfig());
  const [activeTab, setActiveTab] = useState<TabId>("general");
  const persistTimer = useRef<number | null>(null);
  const draftAppliedRef = useRef(false);

  const config = state.present;
  useEffect(() => {
    configRef.current = config;
  }, [config]);
  const isLoaded = loadSnapshot !== EMPTY_LOAD;
  const savedConfig =
    savedOverride ?? loadSnapshot.saved ?? DEFAULT_SAVED_FALLBACK;
  const draftRestored =
    loadSnapshot.draft !== null &&
    !deepEqual(loadSnapshot.draft, loadSnapshot.saved ?? DEFAULT_SAVED_FALLBACK);

  // Apply the persisted draft once, without entering history.
  // (Declared before the persist effect so the 300ms debounce
  // always sees the loaded config first.)
  useEffect(() => {
    if (loadSnapshot.draft && !draftAppliedRef.current) {
      draftAppliedRef.current = true;
      dispatch({
        type: "config/replace",
        config: loadSnapshot.draft,
        history: "clear",
      });
    }
  }, [loadSnapshot]);

  // Debounced draft autosave. Guarded by isLoaded so first-paint
  // defaults can never overwrite stored state before the load runs.
  // pagehide/visibility flush: a reload or tab close inside the
  // 300ms debounce window must not lose the last edit (QA finding).
  useEffect(() => {
    if (!isLoaded) return;
    const flush = () => {
      if (persistTimer.current !== null) {
        window.clearTimeout(persistTimer.current);
        persistTimer.current = null;
      }
      const ok = saveThemeConfig(window.localStorage, DRAFT_STORAGE_KEY, config);
      setStorageError(!ok);
    };
    persistTimer.current = window.setTimeout(flush, 300);
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      if (persistTimer.current !== null) {
        window.clearTimeout(persistTimer.current);
      }
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [config, isLoaded]);

  const dispatchField = useCallback(
    (tab: TabId, field: string, value: unknown, coalesceKey?: string) => {
      dispatch({ type: "field/set", tab, field, value, coalesceKey, at: Date.now() });
    },
    [],
  );

  const undo = useCallback(() => dispatch({ type: "history/undo" }), []);
  const redo = useCallback(() => dispatch({ type: "history/redo" }), []);

  const saveForShortcut = useCallback(() => {
    const ok = saveThemeConfig(window.localStorage, SAVED_STORAGE_KEY, configRef.current);
    if (ok) {
      setSavedOverride(structuredClone(configRef.current));
      setStorageError(false);
    } else {
      setStorageError(true);
    }
  }, []);

  // Keyboard shortcuts. History shortcuts are ignored while typing
  // in a form field so native text undo keeps working there;
  // Ctrl/Cmd+S saves from anywhere (F19). Keyboard actions are
  // instant (no animation per design rules).
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "s"
      ) {
        event.preventDefault();
        saveForShortcut();
        return;
      }
      if (isEditableTarget(event.target)) return;
      const shortcut = getHistoryShortcut(event);
      if (shortcut === "undo") {
        event.preventDefault();
        undo();
      } else if (shortcut === "redo") {
        event.preventDefault();
        redo();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [undo, redo, saveForShortcut]);

  // Cross-tab updates (F37): when another tab saves a newer draft,
  // load it here and flag it so the status badge explains the change.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== DRAFT_STORAGE_KEY || !event.newValue) return;
      const parsed = parseStoredThemeConfig(event.newValue);
      if (parsed && !deepEqual(parsed, configRef.current)) {
        dispatch({ type: "config/replace", config: parsed, history: "clear" });
        setExternalUpdate(true);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const save = useCallback(() => {
    const ok = saveThemeConfig(window.localStorage, SAVED_STORAGE_KEY, config);
    if (ok) {
      setSavedOverride(structuredClone(config));
      setStorageError(false);
    } else {
      setStorageError(true);
    }
  }, [config]);

  const discard = useCallback(() => {
    dispatch({ type: "config/replace", config: savedConfig, history: "clear" });
  }, [savedConfig]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      config,
      savedConfig,
      isLoaded,
      isDirty: !deepEqual(config, savedConfig),
      storageError,
      draftCorrupt: loadSnapshot.corrupt,
      draftRestored,
      externalUpdate,
      activeTab,
      setActiveTab,
      dispatchTheme: dispatch,
      dispatchField,
      undo,
      redo,
      canUndo: state.past.length > 0,
      canRedo: state.future.length > 0,
      save,
      discard,
    }),
    [
      config,
      savedConfig,
      isLoaded,
      storageError,
      loadSnapshot.corrupt,
      draftRestored,
      externalUpdate,
      activeTab,
      dispatchField,
      undo,
      redo,
      state.past.length,
      state.future.length,
      save,
      discard,
    ],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
