"use client";

import { useState } from "react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import { inertPreviewClick, safePreviewHref } from "./safe-link";

function storeInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "S";
  return words
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");
}

/** Storefront header: logo (or initials fallback) + nav (ADR-010 fixed frame). */
export function Header() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const [logoError, setLogoError] = useState(false);
  const [prevLogoSrc, setPrevLogoSrc] = useState<string | null>(null);
  const logoSrc = config.header.logoDataUrl ?? config.header.logoUrl ?? null;

  if (logoSrc !== prevLogoSrc) {
    setPrevLogoSrc(logoSrc);
    setLogoError(false);
  }

  return (
    <header
      data-preview-section="header"
      className="sticky top-0 z-10 border-b border-black/5 bg-[#fffbf4]/95 px-5 py-3.5"
      style={{ fontFamily: `var(${font.bodyVar})` }}
    >
      <div
        className={
          config.style.headerLayout === "centered"
            ? "flex flex-col items-center gap-1 text-center @min-[48rem]:gap-2"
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
            {config.storeName}
          </span>
        </p>

        <nav
          aria-label={`${config.storeName} pages`}
          className={`editor-scroll -mr-1 flex max-w-full items-center gap-5 overflow-x-auto py-1 whitespace-nowrap ${
            config.style.headerLayout === "centered" ? "justify-center" : "@min-[48rem]:max-w-[55%]"
          }`}
        >
          {config.header.navItems.map((item) => (
            <a
              key={item.id}
              href={safePreviewHref(item.url)}
              onClick={inertPreviewClick}
              className="text-[13px] font-medium text-[#141414]/80 transition-colors hover:text-[#141414]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
