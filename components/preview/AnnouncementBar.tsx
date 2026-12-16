"use client";

import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";

/** Announcement bar (fixed frame top). Rendered only when enabled
 *  and carrying text — an empty enabled bar is an empty stripe (F12). */
export function AnnouncementBar() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  if (!config.announcement.text.trim()) return null;

  return (
    <div
      data-preview-section="header"
      className="px-4 py-2 text-center text-[13px] leading-snug"
      style={{
        backgroundColor: "var(--store-secondary)",
        color: "var(--store-on-secondary)",
        fontFamily: `var(${font.bodyVar})`,
      }}
    >
      {config.announcement.text}
    </div>
  );
}
