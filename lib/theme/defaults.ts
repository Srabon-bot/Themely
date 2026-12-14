import type {
  StoreFont,
  ThemeConfig,
  ThemePreset,
} from "./types";

/**
 * Default config, store font catalog, and presets.
 * Presets change colors + font only (content preserved, ADR-005
 * application rules in docs/02-architecture.md). Values mirror
 * docs/07-design-system.md §1–2 (measured contrasts there).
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
 * Five vibes, not five recolors (docs/07 v2 briefs, ADR-019):
 * each changes palette, paper, type voice, shapes, image ratio,
 * hero/header layouts, footer tone, and density together.
 * Contrast pairs are locked by presets.test.ts (AA on both).
 */
export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "heritage-loom",
    label: "Heritage Loom",
    primary: "#7e1d3a",
    secondary: "#c9a227",
    fontId: "editorial-serif",
    style: {
      paper: "#fffbf0",
      buttonRadius: "10px",
      cardRadius: "4px",
      cardImageRatio: "4/3",
      headingCase: "none",
      headingTracking: "-0.01em",
      heroLayout: "split",
      headerLayout: "split",
      footerTone: "primary",
      density: "normal",
    },
  },
  {
    id: "monochrome-gallery",
    label: "Monochrome Gallery",
    primary: "#111827",
    secondary: "#e5e7eb",
    fontId: "minimal-sans",
    style: {
      paper: "#ffffff",
      buttonRadius: "2px",
      cardRadius: "0px",
      cardImageRatio: "1/1",
      headingCase: "none",
      headingTracking: "-0.02em",
      heroLayout: "centered",
      headerLayout: "centered",
      footerTone: "light",
      density: "airy",
    },
  },
  {
    id: "street-bold",
    label: "Street Bold",
    primary: "#c2410c",
    secondary: "#facc15",
    fontId: "modern-geometric",
    style: {
      paper: "#fff6e5",
      buttonRadius: "999px",
      cardRadius: "18px",
      cardImageRatio: "1/1",
      headingCase: "uppercase",
      headingTracking: "-0.01em",
      heroLayout: "stacked",
      headerLayout: "split",
      footerTone: "dark",
      density: "dense",
    },
  },
  {
    id: "blush-soft",
    label: "Blush Soft",
    primary: "#9d4e6b",
    secondary: "#f9e8ee",
    fontId: "soft-rounded",
    style: {
      paper: "#fff9fb",
      buttonRadius: "999px",
      cardRadius: "24px",
      cardImageRatio: "4/5",
      headingCase: "none",
      headingTracking: "-0.01em",
      heroLayout: "centered",
      headerLayout: "split",
      footerTone: "light",
      density: "airy",
    },
  },
  {
    id: "midnight-jewel",
    label: "Midnight Jewel",
    primary: "#1e3a5f",
    secondary: "#d4af37",
    fontId: "minimal-sans",
    style: {
      paper: "#f4f6fb",
      buttonRadius: "6px",
      cardRadius: "8px",
      cardImageRatio: "4/5",
      headingCase: "uppercase",
      headingTracking: "0.06em",
      heroLayout: "flipped",
      headerLayout: "centered",
      footerTone: "primary",
      density: "normal",
    },
  },
];

/** Fresh deep copy each call so callers can mutate safely. */
export function createDefaultThemeConfig(): ThemeConfig {
  // Non-empty literal above; [0] is the Heritage Loom preset by design.
  const editorial: ThemePreset = THEME_PRESETS[0]!;
  return {
    storeName: "Aranya Handloom",
    colors: {
      primary: editorial.primary,
      secondary: editorial.secondary,
    },
    fontId: editorial.fontId,
    style: { ...editorial.style },
    announcement: {
      enabled: true,
      text: "Free delivery over ৳2,000 · Handloom festival week",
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
      heading: "Woven stories, dyed by hand",
      subheading:
        "Jamdani and khadi from Narayanganj looms, in small batches — fair to weavers, made to last.",
      backgroundImageUrl:
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1600&auto=format&fit=crop",
      buttonText: "Shop the weave",
      buttonUrl: "#featured",
    },
    featured: {
      enabled: true,
      heading: "This week's loom picks",
      productCount: 4,
      selectedProductIds: [
        "jamdani-three-piece",
        "khadi-stole",
        "sylhet-green-tea",
        "nakshikantha-throw",
      ],
    },
    footer: {
      description:
        "Aranya Handloom works directly with weaver families in Narayanganj and Sylhet tea gardens.",
      socialLinks: [
        { id: "social-facebook", platform: "facebook", url: "https://facebook.com" },
        { id: "social-instagram", platform: "instagram", url: "https://instagram.com" },
      ],
      copyrightText: "© 2026 Aranya Handloom. All rights reserved.",
    },
    sectionOrder: ["hero", "featured"],
  };
}

/** Apply a preset's colors + font + style to a config (content preserved). */
export function applyPreset(
  config: ThemeConfig,
  preset: ThemePreset,
): ThemeConfig {
  return {
    ...config,
    colors: { primary: preset.primary, secondary: preset.secondary },
    fontId: preset.fontId,
    style: { ...preset.style },
  };
}
