"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import type { SocialPlatform } from "@/lib/theme/types";
import { inertPreviewClick, safePreviewHref } from "./safe-link";

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  x: "X",
  youtube: "YouTube",
  tiktok: "TikTok",
  website: "Website",
};

/**
 * Footer (fixed frame bottom): description, social pill links
 * (Lucide v1 ships no brand icons — text pills stay unambiguous),
 * copyright. Dark ink ground with primary hover accents.
 */
export function Footer() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const tone = config.style.footerTone;
  const toneStyle: CSSProperties = {
    fontFamily: `var(${font.bodyVar})`,
    ...(tone === "primary"
      ? { backgroundColor: "var(--store-primary)", color: "var(--store-on-primary)" }
      : tone === "light"
        ? { backgroundColor: "var(--store-bg)", color: "var(--store-ink)" }
        : { backgroundColor: "#141414", color: "#fafaf9" }),
  };
  const muted = (pct: number): CSSProperties => ({
    color: `color-mix(in srgb, currentColor ${pct}%, transparent)`,
  });

  return (
    <footer
      data-preview-section="footer"
      className="px-5 pt-10 pb-6 @min-[48rem]:px-10"
      style={toneStyle}
    >
      <div className="grid gap-8 @min-[48rem]:grid-cols-[1.2fr_1fr]">
        <div>
          <p
            className="text-xl font-semibold"
            style={{ fontFamily: `var(${font.headingVar})` }}
          >
            {config.storeName.trim() || "Your store"}
          </p>
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed" style={muted(72)}>
            {config.footer.description}
          </p>
        </div>
        <div>
          <p className="text-[13px] font-medium" style={muted(72)}>
            Follow us
          </p>
          {config.footer.socialLinks.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {config.footer.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={safePreviewHref(link.url)}
                    onClick={inertPreviewClick}
                    tabIndex={-1}
                    aria-label={`${config.storeName.trim() || "Your store"} on ${PLATFORM_LABELS[link.platform]}`}
                    style={{ borderColor: "color-mix(in srgb, currentColor 25%, transparent)" }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 hover:border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      tone === "light"
                        ? "focus-visible:outline-[var(--store-primary)]"
                        : "focus-visible:outline-white"
                    } ${
                      tone === "primary"
                        ? "hover:bg-white/15"
                        : "hover:bg-(--store-primary) hover:text-(--store-on-primary)"
                    }`}
                  >
                    {PLATFORM_LABELS[link.platform]}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm" style={muted(72)}>
              No social links yet.
            </p>
          )}
        </div>
      </div>
      <p
        className="mt-8 border-t pt-4 text-xs"
        style={{ ...muted(72), borderColor: "color-mix(in srgb, currentColor 15%, transparent)" }}
      >
        {config.footer.copyrightText}
      </p>
    </footer>
  );
}
