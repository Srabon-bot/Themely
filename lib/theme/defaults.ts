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

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "editorial",
    label: "Editorial",
    primary: "#1e4d3b",
    secondary: "#c08a3e",
    fontId: "editorial-serif",
  },
  {
    id: "minimal",
    label: "Minimal",
    primary: "#111827",
    secondary: "#e5e7eb",
    fontId: "minimal-sans",
  },
  {
    id: "bold",
    label: "Bold",
    primary: "#c2410c",
    secondary: "#fbe3c5",
    fontId: "modern-geometric",
  },
  {
    id: "soft-pastel",
    label: "Soft pastel",
    primary: "#6d5ca8",
    secondary: "#f6e7ef",
    fontId: "soft-rounded",
  },
];

/** Fresh deep copy each call so callers can mutate safely. */
export function createDefaultThemeConfig(): ThemeConfig {
  // Non-empty literal above; [0] is the Editorial preset by design.
  const editorial: ThemePreset = THEME_PRESETS[0]!;
  return {
    storeName: "Aranya Handloom",
    colors: {
      primary: editorial.primary,
      secondary: editorial.secondary,
    },
    fontId: editorial.fontId,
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
        "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=1600&auto=format&fit=crop",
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

/** Apply a preset's colors + font to a config (content preserved). */
export function applyPreset(
  config: ThemeConfig,
  preset: ThemePreset,
): ThemeConfig {
  return {
    ...config,
    colors: { primary: preset.primary, secondary: preset.secondary },
    fontId: preset.fontId,
  };
}
