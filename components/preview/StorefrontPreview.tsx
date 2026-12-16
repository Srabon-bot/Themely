"use client";

import type { CSSProperties, MouseEvent } from "react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { readableTextColor } from "@/lib/theme/color";
import type { TabId } from "@/lib/theme/types";
import { getStoreFont } from "@/lib/theme/defaults";
import { AnnouncementBar } from "./AnnouncementBar";
import { FeaturedProducts } from "./FeaturedProducts";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroSection } from "./HeroSection";

/**
 * Storefront preview (Slice 5): scoped store variables on the
 * wrapper (ADR-007); layout responds to this frame via container
 * queries, not the editor viewport (ADR-009). Fixed frame order:
 * announcement → header → movable hero/featured → footer
 * (ADR-010); disabled sections are absent from the DOM.
 * Sections use explicit @min-[48rem]/@min-[64rem] container
 * variants: Tailwind v4's named container breakpoints (@md/@lg)
 * are a compact 28rem/32rem scale, not the viewport scale (QA
 * finding: tablet frame incorrectly got desktop columns).
 */
const PREVIEW_TABS: Record<string, TabId> = {
  header: "header",
  hero: "hero",
  featured: "featured",
  footer: "footer",
};

export function StorefrontPreview() {
  const { config, setActiveTab } = useTheme();

  // Click-preview-to-edit (bonus): clicking a section jumps the
  // panel to that section's tab. Mouse enhancement only — tabs
  // remain the keyboard path; preview links stay inert.
  function handlePreviewClick(event: MouseEvent<HTMLDivElement>) {
    const section = (event.target as HTMLElement).closest(
      "[data-preview-section]",
    );
    const tab = section?.getAttribute("data-preview-section");
    const mapped = tab ? PREVIEW_TABS[tab] : undefined;
    if (mapped) setActiveTab(mapped);
  }
  const font = getStoreFont(config.fontId);
  const onPrimary = readableTextColor(config.colors.primary);
  const onSecondary = readableTextColor(config.colors.secondary);

  const vars = {
    "--store-primary": config.colors.primary,
    "--store-secondary": config.colors.secondary,
    "--store-on-primary": onPrimary,
    "--store-on-secondary": onSecondary,
    "--store-font-heading": `var(${font.headingVar})`,
    "--store-font-body": `var(${font.bodyVar})`,
    "--store-bg": config.style.paper,
    "--store-button-radius": config.style.buttonRadius,
    "--store-card-radius": config.style.cardRadius,
    "--store-heading-case": config.style.headingCase,
    "--store-heading-tracking": config.style.headingTracking,
    "--store-ink": config.style.ink,
    backgroundColor: "var(--store-bg)",
    color: "var(--store-ink)",
  } as CSSProperties;

  return (
    <div
      style={vars}
      onClick={handlePreviewClick}
      tabIndex={0}
      role="region"
      aria-label="Storefront preview"
      className="editor-scroll h-full overflow-y-auto [container-type:inline-size]"
    >
      {config.announcement.enabled ? <AnnouncementBar /> : null}
      <Header />
      <main>
        {config.sectionOrder.map((section) =>
          section === "hero" ? (
            config.hero.enabled ? <HeroSection key="hero" /> : null
          ) : config.featured.enabled ? (
            <FeaturedProducts key="featured" />
          ) : null,
        )}
      </main>
      <Footer />
    </div>
  );
}
