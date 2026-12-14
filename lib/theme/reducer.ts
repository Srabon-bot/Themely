import { z } from "zod";
import { normalizeHex } from "./color";
import { deepEqual } from "./equality";
import { MOCK_PRODUCT_IDS } from "./mock-products";
import {
  dataUrlSchema,
  movableSectionSchema,
  navItemSchema,
  parseThemeConfig,
  safeUrlSchema,
  socialLinkSchema,
  storeFontIdSchema,
} from "./schema";
import type {
  MovableSectionId,
  TabId,
  ThemeConfig,
} from "./types";

/**
 * Pure theme reducer + history wrapper (ADR-004/006).
 * No clocks, storage, or DOM in here: timestamps travel in actions
 * (`at`) so coalescing is deterministic under test.
 */

export type ThemeAction =
  | {
      type: "field/set";
      tab: TabId;
      field: string;
      value: unknown;
      /** Same-key edits within the window merge into one undo step. */
      coalesceKey?: string;
      at: number;
    }
  | {
      type: "config/replace";
      config: ThemeConfig;
      history: "push" | "clear";
    }
  | {
      type: "section/reorder";
      order: MovableSectionId[];
      at: number;
    }
  | { type: "history/undo" }
  | { type: "history/redo" };

export interface HistoryState {
  past: ThemeConfig[];
  present: ThemeConfig;
  future: ThemeConfig[];
  lastCoalesceKey: string | null;
  lastAt: number;
}

export const HISTORY_LIMIT = 100;
export const COALESCE_WINDOW_MS = 800;

export function createHistoryState(present: ThemeConfig): HistoryState {
  return { past: [], present, future: [], lastCoalesceKey: null, lastAt: 0 };
}

const booleanSchema = z.boolean();
const textSchema = (max: number) => z.string().max(max);

function parseHexField(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return normalizeHex(value);
}

function parseSectionOrder(value: unknown): MovableSectionId[] | null {
  const parsed = z.array(movableSectionSchema).length(2).safeParse(value);
  if (!parsed.success) return null;
  if (new Set(parsed.data).size !== parsed.data.length) return null;
  return parsed.data;
}

/**
 * Apply one field edit to a cloned config. Returns the original
 * reference when the value is invalid, so callers can detect no-ops.
 */
function applyFieldSet(
  config: ThemeConfig,
  tab: TabId,
  field: string,
  value: unknown,
): ThemeConfig {
  const next = structuredClone(config);

  switch (tab) {
    case "general": {
      if (field === "storeName") {
        // No trim transform: trimming per keystroke would eat the
        // space between words while typing. Display trims instead.
        const r = z.string().max(60).safeParse(value);
        if (!r.success) return config;
        next.storeName = r.data;
      } else if (field === "primaryColor") {
        const hex = parseHexField(value);
        if (!hex) return config;
        next.colors.primary = hex;
      } else if (field === "secondaryColor") {
        const hex = parseHexField(value);
        if (!hex) return config;
        next.colors.secondary = hex;
      } else if (field === "fontId") {
        const r = storeFontIdSchema.safeParse(value);
        if (!r.success) return config;
        next.fontId = r.data;
      } else {
        return config;
      }
      return next;
    }
    case "header": {
      if (field === "announcementEnabled") {
        const r = booleanSchema.safeParse(value);
        if (!r.success) return config;
        next.announcement.enabled = r.data;
      } else if (field === "announcementText") {
        const r = textSchema(140).safeParse(value);
        if (!r.success) return config;
        next.announcement.text = r.data;
      } else if (field === "logoUrl") {
        const r = safeUrlSchema.safeParse(value);
        if (!r.success) return config;
        next.header.logoUrl = r.data;
      } else if (field === "logoDataUrl") {
        if (value === null) {
          delete next.header.logoDataUrl;
        } else {
          const r = dataUrlSchema.safeParse(value);
          if (!r.success) return config;
          next.header.logoDataUrl = r.data;
        }
      } else if (field === "navItems") {
        const r = z.array(navItemSchema).max(12).safeParse(value);
        if (!r.success) return config;
        next.header.navItems = r.data;
      } else {
        return config;
      }
      return next;
    }
    case "hero": {
      if (field === "enabled") {
        const r = booleanSchema.safeParse(value);
        if (!r.success) return config;
        next.hero.enabled = r.data;
      } else if (field === "heading") {
        const r = textSchema(120).safeParse(value);
        if (!r.success) return config;
        next.hero.heading = r.data;
      } else if (field === "subheading") {
        const r = textSchema(240).safeParse(value);
        if (!r.success) return config;
        next.hero.subheading = r.data;
      } else if (field === "backgroundImageUrl") {
        const r = safeUrlSchema.safeParse(value);
        if (!r.success) return config;
        next.hero.backgroundImageUrl = r.data;
      } else if (field === "backgroundImageDataUrl") {
        if (value === null) {
          delete next.hero.backgroundImageDataUrl;
        } else {
          const r = dataUrlSchema.safeParse(value);
          if (!r.success) return config;
          next.hero.backgroundImageDataUrl = r.data;
        }
      } else if (field === "buttonText") {
        const r = textSchema(40).safeParse(value);
        if (!r.success) return config;
        next.hero.buttonText = r.data;
      } else if (field === "buttonUrl") {
        const r = safeUrlSchema.safeParse(value);
        if (!r.success) return config;
        next.hero.buttonUrl = r.data;
      } else {
        return config;
      }
      return next;
    }
    case "featured": {
      if (field === "enabled") {
        const r = booleanSchema.safeParse(value);
        if (!r.success) return config;
        next.featured.enabled = r.data;
      } else if (field === "heading") {
        const r = textSchema(80).safeParse(value);
        if (!r.success) return config;
        next.featured.heading = r.data;
      } else if (field === "productCount") {
        const r = z.number().int().min(0).max(8).safeParse(value);
        if (!r.success) return config;
        next.featured.productCount = r.data;
      } else if (field === "selectedProductIds") {
        const r = z
          .array(z.string().min(1).max(64))
          .max(8)
          .safeParse(value);
        if (!r.success) return config;
        const known = new Set(MOCK_PRODUCT_IDS);
        next.featured.selectedProductIds = [
          ...new Set(r.data.filter((id) => known.has(id))),
        ];
      } else {
        return config;
      }
      return next;
    }
    case "footer": {
      if (field === "description") {
        const r = textSchema(300).safeParse(value);
        if (!r.success) return config;
        next.footer.description = r.data;
      } else if (field === "socialLinks") {
        const r = z.array(socialLinkSchema).max(12).safeParse(value);
        if (!r.success) return config;
        next.footer.socialLinks = r.data;
      } else if (field === "copyrightText") {
        const r = textSchema(120).safeParse(value);
        if (!r.success) return config;
        next.footer.copyrightText = r.data;
      } else {
        return config;
      }
      return next;
    }
    default:
      return config;
  }
}

/** Base reducer over ThemeConfig (handles replace/field/reorder). */
export function themeReducer(
  config: ThemeConfig,
  action: ThemeAction,
): ThemeConfig {
  switch (action.type) {
    case "field/set":
      return applyFieldSet(config, action.tab, action.field, action.value);
    case "config/replace":
      return parseThemeConfig(action.config) ?? config;
    case "section/reorder": {
      const order = parseSectionOrder(action.order);
      if (!order) return config;
      return { ...config, sectionOrder: order };
    }
    case "history/undo":
    case "history/redo":
      return config;
  }
}

function pushHistory(
  state: HistoryState,
  present: ThemeConfig,
  lastCoalesceKey: string | null,
  lastAt: number,
): HistoryState {
  return {
    past: [...state.past, state.present].slice(-HISTORY_LIMIT),
    present,
    future: [],
    lastCoalesceKey,
    lastAt,
  };
}

/** History wrapper: undo/redo, replace semantics, coalescing. */
export function themeHistoryReducer(
  state: HistoryState,
  action: ThemeAction,
): HistoryState {
  switch (action.type) {
    case "history/undo": {
      const previous = state.past[state.past.length - 1];
      if (!previous) return state;
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
        lastCoalesceKey: null,
        lastAt: 0,
      };
    }
    case "history/redo": {
      const [next, ...rest] = state.future;
      if (!next) return state;
      return {
        past: [...state.past, state.present].slice(-HISTORY_LIMIT),
        present: next,
        future: rest,
        lastCoalesceKey: null,
        lastAt: 0,
      };
    }
    case "config/replace": {
      const next = themeReducer(state.present, action);
      if (deepEqual(next, state.present)) return state;
      if (action.history === "clear") {
        return createHistoryState(next);
      }
      return pushHistory(state, next, null, 0);
    }
    case "field/set":
    case "section/reorder": {
      const next = themeReducer(state.present, action);
      if (next === state.present || deepEqual(next, state.present)) {
        return state;
      }
      const coalesceKey =
        action.type === "field/set" ? action.coalesceKey : undefined;
      const withinWindow =
        action.at - state.lastAt >= 0 &&
        action.at - state.lastAt <= COALESCE_WINDOW_MS;
      if (
        coalesceKey &&
        state.lastCoalesceKey === coalesceKey &&
        withinWindow
      ) {
        return { ...state, present: next, lastAt: action.at };
      }
      return pushHistory(state, next, coalesceKey ?? null, action.at);
    }
  }
}
