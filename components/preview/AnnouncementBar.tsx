"use client";

import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";

/** Announcement bar (fixed frame top). Rendered only when enabled. */
export function AnnouncementBar() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);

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
