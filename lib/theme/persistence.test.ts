import { describe, expect, it } from "vitest";
import { createDefaultThemeConfig } from "./defaults";
import {
  DRAFT_STORAGE_KEY,
  loadThemeConfig,
  parseStoredThemeConfig,
  saveThemeConfig,
  serializeThemeConfig,
} from "./persistence";

function fakeStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    map,
  };
}

describe("persistence", () => {
  it("round-trips a valid config", () => {
    const config = createDefaultThemeConfig();
    const storage = fakeStorage();
    expect(saveThemeConfig(storage, DRAFT_STORAGE_KEY, config)).toBe(true);
    expect(loadThemeConfig(storage, DRAFT_STORAGE_KEY)).toEqual(config);
  });

  it("returns null for absent, malformed, or schema-invalid data", () => {
    expect(parseStoredThemeConfig(null)).toBeNull();
    expect(parseStoredThemeConfig("not json {")).toBeNull();
    expect(parseStoredThemeConfig(JSON.stringify({ storeName: "x" }))).toBeNull();
    expect(
      parseStoredThemeConfig(
        JSON.stringify({ ...createDefaultThemeConfig(), colors: { primary: "blue", secondary: "#fff" } }),
      ),
    ).toBeNull();
  });

  it("survives throwing storage (quota / unavailable)", () => {
    const throwing = {
      getItem: () => { throw new Error("blocked"); },
      setItem: () => { throw new Error("quota"); },
    };
    expect(loadThemeConfig(throwing, DRAFT_STORAGE_KEY)).toBeNull();
    expect(saveThemeConfig(throwing, DRAFT_STORAGE_KEY, createDefaultThemeConfig())).toBe(false);
  });

  it("serializes to parseable JSON text", () => {
    const config = createDefaultThemeConfig();
    expect(parseStoredThemeConfig(serializeThemeConfig(config))).toEqual(config);
  });
});
