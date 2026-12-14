import type { MouseEvent } from "react";
import { isSafeUrl } from "@/lib/theme/schema";

/** Link target for preview anchors: safe URLs pass, anything else inert. */
export function safePreviewHref(url: string): string {
  const v = url.trim();
  return v && isSafeUrl(v) ? v : "#";
}

/** Preview links never navigate the editor page away (Slice 7 wires clicks to settings). */
export function inertPreviewClick(event: MouseEvent) {
  event.preventDefault();
}
