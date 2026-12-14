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

export interface ThemeConfig {
  storeName: string;
  colors: {
    primary: string;
    secondary: string;
  };
  fontId: StoreFontId;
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
  id: "editorial" | "minimal" | "bold" | "soft-pastel";
  label: string;
  primary: string;
  secondary: string;
  fontId: StoreFontId;
}
