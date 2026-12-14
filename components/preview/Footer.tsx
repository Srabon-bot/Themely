"use client";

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

  return (
    <footer
      data-preview-section="footer"
      className="bg-[#141414] px-5 pt-10 pb-6 text-[#fafaf9] @min-[48rem]:px-10"
      style={{ fontFamily: `var(${font.bodyVar})` }}
    >
      <div className="grid gap-8 @min-[48rem]:grid-cols-[1.2fr_1fr]">
        <div>
          <p
            className="text-xl font-semibold"
            style={{ fontFamily: `var(${font.headingVar})` }}
          >
            {config.storeName}
          </p>
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-white/70">
            {config.footer.description}
          </p>
        </div>
        <div>
          <p className="text-[13px] font-medium text-white/50">Follow us</p>
          {config.footer.socialLinks.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-2">
              {config.footer.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={safePreviewHref(link.url)}
                    onClick={inertPreviewClick}
                    aria-label={`${config.storeName} on ${PLATFORM_LABELS[link.platform]}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] font-medium text-white/85 transition-colors duration-150 hover:border-transparent hover:bg-(--store-primary) hover:text-(--store-on-primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {PLATFORM_LABELS[link.platform]}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-white/50">No social links yet.</p>
          )}
        </div>
      </div>
      <p className="mt-8 border-t border-white/10 pt-4 text-xs text-white/50">
        {config.footer.copyrightText}
      </p>
    </footer>
  );
}
