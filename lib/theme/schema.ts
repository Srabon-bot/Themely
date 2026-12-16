import { z } from "zod";
import type { ThemeConfig } from "./types";

/**
 * Runtime validation for ThemeConfig. Used for persisted state,
 * imports, and every field.set reaching the reducer (ADR-012/013).
 * Unknown keys are stripped on parse so newer/older payloads load.
 */

export const hexColorSchema = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Expected a #rrggbb color");

/** http(s), root-relative, fragment, or empty — never javascript: etc. */
export function isSafeUrl(value: string): boolean {
  const v = value.trim();
  if (v === "" || v.startsWith("#")) return true;
  if (v.startsWith("/") && !v.startsWith("//")) return true;
  try {
    const url = new URL(v);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export const safeUrlSchema = z
  .string()
  .max(2048)
  .refine(isSafeUrl, "URL must start with http://, https://, or /");

export const navItemSchema = z.object({
  id: z.string().min(1).max(64),
  label: z.string().max(40),
  url: safeUrlSchema,
});

export const socialPlatformSchema = z.enum([
  "facebook",
  "instagram",
  "x",
  "youtube",
  "tiktok",
  "website",
]);

export const socialLinkSchema = z.object({
  id: z.string().min(1).max(64),
  platform: socialPlatformSchema,
  url: safeUrlSchema,
});

export const dataUrlSchema = z
  .string()
  .regex(/^data:image\//, "Expected an image data URL")
  .max(800_000);

export const storeFontIdSchema = z.enum([
  "editorial-serif",
  "minimal-sans",
  "modern-geometric",
  "soft-rounded",
]);

export const movableSectionSchema = z.enum(["hero", "featured"]);

export const radiusSchema = z.string().regex(/^\d+px$/, "Expected a px radius");

export const themeStyleSchema = z.object({
  paper: hexColorSchema,
  ink: hexColorSchema,
  buttonRadius: radiusSchema,
  cardRadius: radiusSchema,
  cardImageRatio: z.enum(["4/3", "1/1", "4/5"]),
  headingCase: z.enum(["none", "uppercase"]),
  headingTracking: z.string().max(8),
  heroLayout: z.enum(["split", "stacked", "centered", "flipped"]),
  headerLayout: z.enum(["split", "centered"]),
  footerTone: z.enum(["dark", "primary", "light"]),
  density: z.enum(["airy", "normal", "dense"]),
  heroImageTreatment: z.enum(["none", "grayscale"]),
});

/** Maroon Heritage style — fills in when a pre-v2 draft has no style. */
export const DEFAULT_THEME_STYLE = {
  paper: "#fffbf0",
  ink: "#141414",
  buttonRadius: "10px",
  cardRadius: "4px",
  cardImageRatio: "4/3",
  headingCase: "none",
  headingTracking: "-0.01em",
  heroLayout: "split",
  headerLayout: "split",
  footerTone: "primary",
  density: "normal",
  heroImageTreatment: "none",
} as const;

export const themeConfigSchema = z.object({
  storeName: z.string().max(60),
  colors: z.object({
    primary: hexColorSchema,
    secondary: hexColorSchema,
  }),
  fontId: storeFontIdSchema,
  style: themeStyleSchema.default({ ...DEFAULT_THEME_STYLE }),
  announcement: z.object({
    enabled: z.boolean(),
    text: z.string().max(140),
  }),
  header: z.object({
    logoUrl: safeUrlSchema,
    logoDataUrl: dataUrlSchema.optional(),
    navItems: z.array(navItemSchema).max(12),
  }),
  hero: z.object({
    enabled: z.boolean(),
    heading: z.string().max(120),
    subheading: z.string().max(240),
    backgroundImageUrl: safeUrlSchema,
    backgroundImageDataUrl: dataUrlSchema.optional(),
    buttonText: z.string().max(40),
    buttonUrl: safeUrlSchema,
  }),
  featured: z.object({
    enabled: z.boolean(),
    heading: z.string().max(80),
    productCount: z.number().int().min(0).max(8),
    selectedProductIds: z.array(z.string().min(1).max(64)).max(8),
  }),
  footer: z.object({
    description: z.string().max(300),
    socialLinks: z.array(socialLinkSchema).max(12),
    copyrightText: z.string().max(120),
  }),
  sectionOrder: z
    .array(movableSectionSchema)
    .length(2)
    .refine((order) => new Set(order).size === order.length, {
      message: "sectionOrder must contain each movable section once",
    }),
});

/** Parse unknown input into a ThemeConfig, or null if invalid. */
export function parseThemeConfig(value: unknown): ThemeConfig | null {
  const result = themeConfigSchema.safeParse(value);
  return result.success ? result.data : null;
}
