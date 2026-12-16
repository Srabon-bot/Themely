"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import { inertPreviewClick, safePreviewHref } from "./safe-link";
import { VestiaMark } from "./VestiaMark";

function storeInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "S";
  return words
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

/**
 * Storefront header: logo (Woven V mark for the Vestia brand,
 * initials fallback for any other store name — ADR-021) + nav
 * (ADR-010 fixed frame). Below the 48rem container breakpoint
 * the nav collapses behind a burger disclosure (ADR-020).
 */
export function Header() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const displayName = config.storeName.trim() || "Your store";
  const mobileNavId = useId().replace(/:/g, "");
  const [logoError, setLogoError] = useState(false);
  const [prevLogoSrc, setPrevLogoSrc] = useState<string | null>(null);
  const logoSrc = config.header.logoDataUrl ?? config.header.logoUrl ?? null;

  if (logoSrc !== prevLogoSrc) {
    setPrevLogoSrc(logoSrc);
    setLogoError(false);
  }

  // Close the mobile menu when the frame widens past the breakpoint.
  // Driven by the header's own width (ResizeObserver), never the
  // editor viewport — preview layout follows the container (F49).
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry && entry.contentRect.width >= 768) setMenuOpen(false);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      data-preview-section="header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className="sticky top-0 z-10 border-b px-5 py-3.5"
      style={{
        fontFamily: `var(${font.bodyVar})`,
        backgroundColor: "color-mix(in srgb, var(--store-bg) 95%, transparent)",
        borderColor: "color-mix(in srgb, currentColor 10%, transparent)",
      }}
    >
      <div
        className={
          config.style.headerLayout === "centered"
            ? "flex flex-col items-center gap-1 px-10 text-center @min-[48rem]:gap-2 @min-[48rem]:px-0"
            : "flex flex-col gap-1 @min-[48rem]:flex-row @min-[48rem]:items-center @min-[48rem]:justify-between @min-[48rem]:gap-4"
        }
      >
        <p
          className={`flex min-w-0 items-center gap-2.5 ${
            config.style.headerLayout === "centered" ? "w-full justify-center" : ""
          }`}
        >
          {logoSrc && !logoError ? (
            // eslint-disable-next-line @next/next/no-img-element -- user-supplied logo URL (ADR-013)
            <img
              src={logoSrc}
              alt=""
              onError={() => setLogoError(true)}
              className="h-9 w-auto max-w-36 shrink-0 rounded-control object-contain"
            />
          ) : config.storeName.trim().toLowerCase() === "vestia" ? (
            <span
              aria-hidden="true"
              className="flex shrink-0 items-center"
              style={{ color: "var(--store-primary)" }}
            >
              <VestiaMark className="h-9 w-auto" />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
              style={{
                backgroundColor: "var(--store-primary)",
                color: "var(--store-on-primary)",
                fontFamily: `var(${font.headingVar})`,
              }}
            >
              {storeInitials(config.storeName)}
            </span>
          )}
          <span
            className="truncate text-lg font-semibold"
            style={{
              color: "var(--store-primary)",
              fontFamily: `var(${font.headingVar})`,
            }}
          >
            {displayName}
          </span>
        </p>

        <nav
          aria-label={`${displayName} pages`}
          className={`editor-scroll -mr-1 hidden max-w-full items-center gap-5 overflow-x-auto py-1 whitespace-nowrap @min-[48rem]:flex ${
            config.style.headerLayout === "centered" ? "justify-center" : "@min-[48rem]:max-w-[55%]"
          }`}
        >
          {config.header.navItems
            .filter((item) => item.label.trim())
            .map((item) => (
            <a
              key={item.id}
              href={safePreviewHref(item.url)}
              onClick={inertPreviewClick}
              tabIndex={-1}
              style={{ color: "color-mix(in srgb, currentColor 82%, transparent)" }}
              className="text-[13px] font-medium transition-opacity duration-150 hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      <button
        ref={menuButtonRef}
        type="button"
        aria-expanded={menuOpen}
        aria-controls={mobileNavId}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen((open) => !open)}
        className="absolute top-3 right-4 flex size-9 items-center justify-center rounded-control transition-opacity duration-150 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent @min-[48rem]:hidden"
      >
        {menuOpen ? (
          <X aria-hidden="true" className="size-5" />
        ) : (
          <Menu aria-hidden="true" className="size-5" />
        )}
      </button>

      {menuOpen ? (
        <nav
          id={mobileNavId}
          aria-label="Mobile navigation"
          className="mt-3 flex flex-col border-t pt-2 @min-[48rem]:hidden"
          style={{ borderColor: "color-mix(in srgb, currentColor 12%, transparent)" }}
        >
          {config.header.navItems
            .filter((item) => item.label.trim())
            .map((item) => (
            <a
              key={item.id}
              href={safePreviewHref(item.url)}
              tabIndex={-1}
              onClick={(e) => {
                inertPreviewClick(e);
                setMenuOpen(false);
              }}
              style={{ color: "color-mix(in srgb, currentColor 85%, transparent)" }}
              className="px-1 py-2.5 text-sm font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
