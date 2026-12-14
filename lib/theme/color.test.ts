import { describe, expect, it } from "vitest";
import { contrastRatio, normalizeHex, readableTextColor, relativeLuminance } from "./color";
import { THEME_PRESETS } from "./defaults";

describe("normalizeHex", () => {
  it("expands 3-digit hex and lowercases", () => {
    expect(normalizeHex("#ABC")).toBe("#aabbcc");
    expect(normalizeHex("A1B2C3")).toBe("#a1b2c3");
    expect(normalizeHex("#0e7c66")).toBe("#0e7c66");
  });
  it("rejects invalid values", () => {
    expect(normalizeHex("#ab")).toBeNull();
    expect(normalizeHex("#gggggg")).toBeNull();
    expect(normalizeHex("")).toBeNull();
  });
});

describe("luminance + contrast", () => {
  it("black is 0 and white is 1", () => {
    expect(relativeLuminance("#000000")).toBeCloseTo(0);
    expect(relativeLuminance("#ffffff")).toBeCloseTo(1);
  });
  it("black on white is 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21);
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21);
  });
  it("brand teal passes AA with white text", () => {
    expect(contrastRatio("#ffffff", "#0e7c66")).toBeGreaterThanOrEqual(4.5);
  });
});

describe("readableTextColor", () => {
  it("picks white on dark, ink on light", () => {
    expect(readableTextColor("#111827")).toBe("#ffffff");
    expect(readableTextColor("#e5e7eb")).toBe("#141414");
    expect(readableTextColor("#c08a3e")).toBe("#141414");
  });
  it("every preset primary has an AA-readable text color", () => {
    // Jewel's gold primary correctly picks ink text, not white.
    for (const preset of THEME_PRESETS) {
      const onPrimary = readableTextColor(preset.primary);
      expect(contrastRatio(onPrimary, preset.primary)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
