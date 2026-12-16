/**
 * ThemeConfig — the single source of truth for the editor state.
 * Field-for-field mapping of requirements.md §B (see
 * docs/01-requirements.md and docs/02-architecture.md).
 */

export type TabId =
  | "general"
  | "header"
  | "hero"
  | "featured"
  | "footer";

export type StoreFontId =
  | "editorial-serif"
  | "minimal-sans"
  | "modern-geometric"
  | "soft-rounded";

/** Middle sections the user can reorder (ADR-010). Frame stays fixed. */
export type MovableSectionId = "hero" | "featured";

export interface NavItem {
  id: string;
  label: string;
  url: string;
}

export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "x"
  | "youtube"
  | "tiktok"
  | "website";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  url: string;
}

/**
 * Structural style dimensions a preset controls beyond colors/font
 * (ADR-019): paper ground, corner radii, image ratio, heading
 * treatment, hero/header layouts, footer tone, spacing density.
 * Stored resolved values (CSS strings) so preview components just
 * consume variables; schema-defaulted for pre-v2 drafts.
 */
export interface PresetStyle {
  paper: string;
  /** Storefront text ink (dark presets invert this; ADR-020). */
  ink: string;
  buttonRadius: string;
  cardRadius: string;
  cardImageRatio: "4/3" | "1/1" | "4/5";
  headingCase: "none" | "uppercase";
  headingTracking: string;
  heroLayout: "split" | "stacked" | "centered" | "flipped";
  headerLayout: "split" | "centered";
  footerTone: "dark" | "primary" | "light";
  density: "airy" | "normal" | "dense";
  /** CSS filter treatment for the hero photo (e.g. grayscale gallery). */
  heroImageTreatment: "none" | "grayscale";
}

export interface ThemeConfig {
  storeName: string;
  colors: {
    primary: string;
    secondary: string;
  };
  fontId: StoreFontId;
  style: PresetStyle;
  announcement: {
    enabled: boolean;
    text: string;
  };
  header: {
    logoUrl: string;
    /** Downscaled data-URL from a local upload (ADR-011), if any. */
    logoDataUrl?: string;
    navItems: NavItem[];
  };
  hero: {
    enabled: boolean;
    heading: string;
    subheading: string;
    backgroundImageUrl: string;
    /** Downscaled data-URL from a local upload (ADR-011), if any. */
    backgroundImageDataUrl?: string;
    buttonText: string;
    buttonUrl: string;
  };
  featured: {
    enabled: boolean;
    heading: string;
    /** Clamped at render: min(productCount, selected.length). */
    productCount: number;
    selectedProductIds: string[];
  };
  footer: {
    description: string;
    socialLinks: SocialLink[];
    copyrightText: string;
  };
  sectionOrder: MovableSectionId[];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  /** Price in BDT (whole taka). */
  price: number;
  compareAtPrice?: number;
  tag?: string;
  imageUrl: string;
}

export interface StoreFont {
  id: StoreFontId;
  label: string;
  /** next/font CSS variable names from app/layout.tsx. */
  headingVar: string;
  bodyVar: string;
}

export interface ThemePreset {
  id:
    | "maroon-heritage"
    | "monochrome-gallery"
    | "street-bold"
    | "blush-soft"
    | "midnight-jewel";
  label: string;
  primary: string;
  secondary: string;
  fontId: StoreFontId;
  style: PresetStyle;
  /** Hero photo whose palette/material fits this vibe (ADR-020). */
  heroImageUrl: string;
}
