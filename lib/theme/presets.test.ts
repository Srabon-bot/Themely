import { describe, expect, it } from "vitest";
import { contrastRatio, readableTextColor } from "./color";
import {
  applyPreset,
  createDefaultThemeConfig,
  THEME_PRESETS,
} from "./defaults";
import { parseThemeConfig } from "./schema";

describe("THEME_PRESETS v2", () => {
  it("has five presets with distinct primary colors", () => {
    expect(THEME_PRESETS).toHaveLength(5);
    expect(new Set(THEME_PRESETS.map((p) => p.primary)).size).toBe(5);
  });

  it("every preset passes AA for its computed text colors", () => {
    for (const preset of THEME_PRESETS) {
      const onPrimary = readableTextColor(preset.primary);
      const onSecondary = readableTextColor(preset.secondary);
      expect(
        contrastRatio(onPrimary, preset.primary),
        `${preset.label} primary`,
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(onSecondary, preset.secondary),
        `${preset.label} secondary`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("applyPreset sets colors, font, and full style, preserving content", () => {
    const base = createDefaultThemeConfig();
    const street = THEME_PRESETS.find((p) => p.id === "street-bold");
    if (!street) throw new Error("street-bold preset missing");
    const applied = applyPreset(base, street);
    expect(applied.colors).toEqual({
      primary: street.primary,
      secondary: street.secondary,
    });
    expect(applied.fontId).toBe(street.fontId);
    expect(applied.style).toEqual(street.style);
    expect(applied.hero.backgroundImageUrl).toBe(street.heroImageUrl);
    expect(applied.hero.backgroundImageDataUrl).toBeUndefined();
    expect(applied.storeName).toBe(base.storeName);
    expect(applied.hero.heading).toBe(base.hero.heading);
  });

  it("migrates pre-v2 configs without style to the heritage defaults", () => {
    const legacy: Record<string, unknown> = { ...createDefaultThemeConfig() };
    delete legacy.style;
    const parsed = parseThemeConfig(legacy);
    expect(parsed).not.toBeNull();
    expect(parsed?.style).toEqual(THEME_PRESETS[0]?.style);
  });

  it("default config matches the first preset exactly", () => {
    const config = createDefaultThemeConfig();
    const first = THEME_PRESETS[0];
    if (!first) throw new Error("no presets");
    expect(config.colors.primary).toBe(first.primary);
    expect(config.colors.secondary).toBe(first.secondary);
    expect(config.fontId).toBe(first.fontId);
    expect(config.style).toEqual(first.style);
  });
});
