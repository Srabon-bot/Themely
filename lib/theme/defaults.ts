import type {
  StoreFont,
  ThemeConfig,
  ThemePreset,
} from "./types";

/**
 * Default config, store font catalog, and presets.
 * Presets change colors + font only (content preserved, ADR-005
 * application rules in docs/02-architecture.md). Values mirror
 * docs/06-design-system.md §1–2 (measured contrasts there).
 */

export const STORE_FONTS: StoreFont[] = [
  {
    id: "editorial-serif",
    label: "Editorial serif",
    headingVar: "--font-playfair",
    bodyVar: "--font-inter",
  },
  {
    id: "minimal-sans",
    label: "Minimal sans",
    headingVar: "--font-manrope",
    bodyVar: "--font-inter",
  },
  {
    id: "modern-geometric",
    label: "Modern geometric",
    headingVar: "--font-poppins",
    bodyVar: "--font-inter",
  },
  {
    id: "soft-rounded",
    label: "Soft rounded",
    headingVar: "--font-quicksand",
    bodyVar: "--font-dm-sans",
  },
];

export function getStoreFont(id: ThemeConfig["fontId"]): StoreFont {
  // STORE_FONTS is a non-empty literal; [0] is the editorial fallback.
  const fallback: StoreFont = STORE_FONTS[0]!;
  return STORE_FONTS.find((font) => font.id === id) ?? fallback;
}

/**
 * Five vibes, not five recolors (docs/06 v2 briefs, ADR-019):
 * each changes palette, paper, type voice, shapes, image ratio,
 * hero/header layouts, footer tone, and density together.
 * Contrast pairs are locked by presets.test.ts (AA on both).
 */
export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "maroon-heritage",
    label: "Maroon Heritage",
    primary: "#7e1d3a",
    secondary: "#c9a227",
    fontId: "editorial-serif",
    heroImageUrl:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=1600&auto=format&fit=crop",
    style: {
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
    },
  },
  {
    id: "monochrome-gallery",
    label: "Monochrome Gallery",
    primary: "#111827",
    secondary: "#e5e7eb",
    fontId: "minimal-sans",
    heroImageUrl:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1600&auto=format&fit=crop",
    style: {
      paper: "#ffffff",
      ink: "#141414",
      buttonRadius: "2px",
      cardRadius: "0px",
      cardImageRatio: "1/1",
      headingCase: "none",
      headingTracking: "-0.02em",
      heroLayout: "centered",
      headerLayout: "centered",
      footerTone: "light",
      density: "airy",
      heroImageTreatment: "grayscale",
    },
  },
  {
    id: "street-bold",
    label: "Street Bold",
    primary: "#c2410c",
    secondary: "#bef264",
    fontId: "modern-geometric",
    heroImageUrl:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1600&auto=format&fit=crop",
    style: {
      paper: "#fff6e5",
      ink: "#141414",
      buttonRadius: "999px",
      cardRadius: "18px",
      cardImageRatio: "1/1",
      headingCase: "uppercase",
      headingTracking: "-0.01em",
      heroLayout: "stacked",
      headerLayout: "split",
      footerTone: "dark",
      density: "dense",
      heroImageTreatment: "none",
    },
  },
  {
    id: "blush-soft",
    label: "Blush Soft",
    primary: "#6d5ca8",
    secondary: "#f3eaf7",
    fontId: "soft-rounded",
    heroImageUrl:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop",
    style: {
      paper: "#fbf8ff",
      ink: "#141414",
      buttonRadius: "999px",
      cardRadius: "24px",
      cardImageRatio: "4/5",
      headingCase: "none",
      headingTracking: "-0.01em",
      heroLayout: "centered",
      headerLayout: "split",
      footerTone: "light",
      density: "airy",
      heroImageTreatment: "none",
    },
  },
  {
    id: "midnight-jewel",
    label: "Midnight Jewel",
    primary: "#d4af37",
    secondary: "#0f766e",
    fontId: "minimal-sans",
    heroImageUrl:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1600&auto=format&fit=crop",
    style: {
      paper: "#0d1526",
      ink: "#f5f0e6",
      buttonRadius: "6px",
      cardRadius: "8px",
      cardImageRatio: "4/5",
      headingCase: "uppercase",
      headingTracking: "0.06em",
      heroLayout: "flipped",
      headerLayout: "centered",
      footerTone: "primary",
      density: "normal",
      heroImageTreatment: "none",
    },
  },
];

/** Fresh deep copy each call so callers can mutate safely. */
export function createDefaultThemeConfig(): ThemeConfig {
  // Non-empty literal above; [0] is the Maroon Heritage preset by design.
  const editorial: ThemePreset = THEME_PRESETS[0]!;
  return {
    storeName: "Vestia",
    colors: {
      primary: editorial.primary,
      secondary: editorial.secondary,
    },
    fontId: editorial.fontId,
    style: { ...editorial.style },
    announcement: {
      enabled: true,
      text: "Free delivery over ৳2,000 · New season drop",
    },
    header: {
      logoUrl: "",
      navItems: [
        { id: "nav-home", label: "Home", url: "#" },
        { id: "nav-shop", label: "Shop", url: "#featured" },
        { id: "nav-story", label: "Our story", url: "#footer" },
        { id: "nav-contact", label: "Contact", url: "#footer" },
      ],
    },
    hero: {
      enabled: true,
      heading: "The new uniform for every day",
      subheading:
        "Versatile clothing and accessories in breathable fabrics — designed in Dhaka to mix, match, and last beyond one season.",
      backgroundImageUrl: editorial.heroImageUrl,
      buttonText: "Shop new arrivals",
      buttonUrl: "#featured",
    },
    featured: {
      enabled: true,
      heading: "New season picks",
      productCount: 4,
      selectedProductIds: [
        "essential-crew-tees",
        "tailored-straight-jeans",
        "summer-floral-dress",
        "canvas-backpack",
      ],
    },
    footer: {
      description:
        "Vestia makes everyday clothing and accessories in small batches — honest fabrics, fair prices, and free exchanges within 7 days.",
      socialLinks: [
        { id: "social-facebook", platform: "facebook", url: "https://facebook.com" },
        { id: "social-instagram", platform: "instagram", url: "https://instagram.com" },
      ],
      copyrightText: "© 2026 Vestia. All rights reserved.",
    },
    sectionOrder: ["hero", "featured"],
  };
}

/**
 * Apply a preset's colors + font + style + hero photo (content preserved).
 * A previously uploaded hero photo is cleared: the preset photo is
 * the starting image, editable afterwards like any other field.
 */
export function applyPreset(
  config: ThemeConfig,
  preset: ThemePreset,
): ThemeConfig {
  return {
    ...config,
    colors: { primary: preset.primary, secondary: preset.secondary },
    fontId: preset.fontId,
    style: { ...preset.style },
    hero: {
      ...config.hero,
      backgroundImageUrl: preset.heroImageUrl,
      backgroundImageDataUrl: undefined,
    },
  };
}
