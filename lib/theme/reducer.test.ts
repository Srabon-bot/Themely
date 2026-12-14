import { describe, expect, it } from "vitest";
import { applyPreset, createDefaultThemeConfig, THEME_PRESETS } from "./defaults";
import {
  createHistoryState,
  themeHistoryReducer,
  type ThemeAction,
} from "./reducer";
import type { ThemeConfig } from "./types";

function setup() {
  return createHistoryState(createDefaultThemeConfig());
}

function setField(
  overrides: Partial<Extract<ThemeAction, { type: "field/set" }>>,
): ThemeAction {
  return {
    type: "field/set",
    tab: "general",
    field: "storeName",
    value: "New Store",
    at: 1000,
    ...overrides,
  };
}

describe("field/set", () => {
  it("applies a valid text edit and pushes history", () => {
    const s0 = setup();
    const s1 = themeHistoryReducer(s0, setField({ value: "Rina's" }));
    expect(s1.present.storeName).toBe("Rina's");
    expect(s1.past).toHaveLength(1);
    expect(s1.past[0]?.storeName).toBe(s0.present.storeName);
  });

  it("preserves spaces while typing a multi-word store name", () => {
    let s = setup();
    s = themeHistoryReducer(s, setField({ value: "Rina ", coalesceKey: "storeName", at: 1000 }));
    s = themeHistoryReducer(s, setField({ value: "Rina Boutique", coalesceKey: "storeName", at: 1200 }));
    expect(s.present.storeName).toBe("Rina Boutique");
  });

  it("normalizes 3-digit and uppercase hex colors", () => {
    const s0 = setup();
    const s1 = themeHistoryReducer(
      s0,
      setField({ field: "primaryColor", value: "#ABC", coalesceKey: "c" }),
    );
    expect(s1.present.colors.primary).toBe("#aabbcc");
    const s2 = themeHistoryReducer(
      s1,
      setField({
        field: "primaryColor",
        value: "#A1B2C3",
        coalesceKey: "c",
        at: 1200,
      }),
    );
    expect(s2.present.colors.primary).toBe("#a1b2c3");
  });

  it("ignores invalid colors and unsafe URLs without touching state", () => {
    const s0 = setup();
    expect(themeHistoryReducer(s0, setField({ field: "primaryColor", value: "red-ish" }))).toBe(s0);
    expect(
      themeHistoryReducer(
        s0,
        setField({ tab: "header", field: "logoUrl", value: "javascript:alert(1)" }),
      ),
    ).toBe(s0);
  });

  it("clamps selection to known products, deduped in order", () => {
    const s0 = setup();
    const s1 = themeHistoryReducer(
      s0,
      setField({
        tab: "featured",
        field: "selectedProductIds",
        value: ["essential-crew-tees", "nope", "essential-crew-tees", "round-sunglasses"],
      }),
    );
    expect(s1.present.featured.selectedProductIds).toEqual([
      "essential-crew-tees",
      "round-sunglasses",
    ]);
  });

  it("accepts a new social link with an empty URL but rejects a bare scheme", () => {
    const s0 = setup();
    const item = { id: "social-new", platform: "tiktok" as const, url: "" };
    const s1 = themeHistoryReducer(
      s0,
      setField({ tab: "footer", field: "socialLinks", value: [...s0.present.footer.socialLinks, item] }),
    );
    expect(s1.present.footer.socialLinks).toHaveLength(3);
    // Regression: seeding a new link with url "https://" failed the
    // safe-URL schema (no host) and silently rejected the whole add.
    expect(
      themeHistoryReducer(
        s0,
        setField({
          tab: "footer",
          field: "socialLinks",
          value: [...s0.present.footer.socialLinks, { ...item, url: "https://" }],
        }),
      ),
    ).toBe(s0);
  });

  it("rejects out-of-range product counts", () => {
    const s0 = setup();
    expect(
      themeHistoryReducer(
        s0,
        setField({ tab: "featured", field: "productCount", value: 99 }),
      ),
    ).toBe(s0);
  });
});

describe("history + coalescing", () => {
  it("merges rapid same-field edits into one undo step", () => {
    let s = setup(); const original = s.present.storeName;
    s = themeHistoryReducer(s, setField({ value: "A", coalesceKey: "storeName", at: 1000 }));
    s = themeHistoryReducer(s, setField({ value: "AB", coalesceKey: "storeName", at: 1500 }));
    s = themeHistoryReducer(s, setField({ value: "ABC", coalesceKey: "storeName", at: 1700 }));
    expect(s.past).toHaveLength(1);
    expect(s.present.storeName).toBe("ABC");
    s = themeHistoryReducer(s, { type: "history/undo" });
    expect(s.present.storeName).toBe(original);
    s = themeHistoryReducer(s, { type: "history/redo" });
    expect(s.present.storeName).toBe("ABC");
  });

  it("starts a new undo step after the coalescing window", () => {
    let s = setup();
    s = themeHistoryReducer(s, setField({ value: "A", coalesceKey: "storeName", at: 1000 }));
    s = themeHistoryReducer(s, setField({ value: "B", coalesceKey: "storeName", at: 5000 }));
    expect(s.past).toHaveLength(2);
  });

  it("discrete actions always push and break coalescing", () => {
    let s = setup();
    s = themeHistoryReducer(s, setField({ value: "A", coalesceKey: "storeName", at: 1000 }));
    s = themeHistoryReducer(
      s,
      setField({ tab: "hero", field: "enabled", value: false, at: 1100 }),
    );
    expect(s.past).toHaveLength(2);
    s = themeHistoryReducer(s, setField({ value: "AB", coalesceKey: "storeName", at: 1200 }));
    expect(s.past).toHaveLength(3);
  });

  it("clears the redo stack on a new edit", () => {
    let s = setup();
    s = themeHistoryReducer(s, setField({ value: "A" }));
    s = themeHistoryReducer(s, { type: "history/undo" });
    expect(s.future).toHaveLength(1);
    s = themeHistoryReducer(s, setField({ value: "Other", at: 9000 }));
    expect(s.future).toHaveLength(0);
  });

  it("caps history at the limit", () => {
    let s = setup();
    for (let i = 0; i < 105; i += 1) {
      s = themeHistoryReducer(
        s,
        setField({ value: `Store ${i}`, coalesceKey: "storeName", at: i * 2000 }),
      );
    }
    expect(s.past).toHaveLength(100);
  });
});

describe("config/replace + reorder", () => {
  it("preset replace is undoable (push)", () => {
    let s = setup();
    const bold = THEME_PRESETS.find((p) => p.id === "street-bold");
    if (!bold) throw new Error("street-bold preset missing");
    const applied = applyPreset(s.present, bold);
    s = themeHistoryReducer(s, { type: "config/replace", config: applied, history: "push" });
    expect(s.present.colors.primary).toBe(bold.primary);
    expect(s.present.storeName).toBe("Vestia");
    s = themeHistoryReducer(s, { type: "history/undo" });
    expect(s.present.colors.primary).not.toBe(bold.primary);
  });

  it("discard-style replace (clear) cannot be undone", () => {
    let s = setup();
    s = themeHistoryReducer(s, setField({ value: "Unsaved work" }));
    const saved = createDefaultThemeConfig();
    s = themeHistoryReducer(s, { type: "config/replace", config: saved, history: "clear" });
    expect(s.past).toHaveLength(0);
    expect(s.future).toHaveLength(0);
    expect(themeHistoryReducer(s, { type: "history/undo" })).toBe(s);
    expect(s.present.storeName).toBe(saved.storeName);
  });

  it("rejects invalid replacement configs", () => {
    const s = setup();
    const bogus = { nope: true } as unknown as ThemeConfig;
    expect(
      themeHistoryReducer(s, { type: "config/replace", config: bogus, history: "clear" }),
    ).toBe(s);
  });

  it("reorders movable sections and rejects duplicates", () => {
    let s = setup();
    s = themeHistoryReducer(s, { type: "section/reorder", order: ["featured", "hero"], at: 1000 });
    expect(s.present.sectionOrder).toEqual(["featured", "hero"]);
    expect(
      themeHistoryReducer(s, { type: "section/reorder", order: ["hero", "hero"], at: 2000 }),
    ).toBe(s);
  });
});
