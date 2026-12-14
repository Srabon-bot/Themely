/**
 * Pure color helpers: normalisation, WCAG luminance/contrast, and
 * the readable-text computation for store primaries (ADR-007).
 */

export type HexColor = string;

/** Empty ink used for dark text on light store colors. */
export const INK_ON_LIGHT = "#141414";
export const WHITE = "#ffffff";

/** Accepts #rgb / #rrggbb, with or without '#'. Returns #rrggbb or null. */
export function normalizeHex(input: string): HexColor | null {
  const raw = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    const expanded = raw
      .split("")
      .map((ch) => ch + ch)
      .join("");
    return `#${expanded.toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return `#${raw.toLowerCase()}`;
  }
  return null;
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null;
}

function linearize(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/** WCAG 2.x relative luminance (0–1) for a #rrggbb color. */
export function relativeLuminance(hex: string): number {
  const normalized = normalizeHex(hex);
  if (!normalized) return 0;
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return (
    0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b)
  );
}

/** WCAG contrast ratio (1–21) between two #rrggbb colors. */
export function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Whichever of white/ink reads better on `background`.
 * Measured: every preset primary passes ≥5:1 with its winner
 * (docs/07-design-system.md).
 */
export function readableTextColor(background: string): HexColor {
  const onWhite = contrastRatio(WHITE, background);
  const onInk = contrastRatio(INK_ON_LIGHT, background);
  return onWhite >= onInk ? WHITE : INK_ON_LIGHT;
}
