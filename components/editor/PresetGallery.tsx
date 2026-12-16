"use client";

import { Check } from "lucide-react";
import { readableTextColor } from "@/lib/theme/color";
import {
  applyPreset,
  getStoreFont,
  THEME_PRESETS,
} from "@/lib/theme/defaults";
import type { ThemeConfig, ThemePreset } from "@/lib/theme/types";
import { cn } from "cn";
import { useTheme } from "./ThemeProvider";

/** True when the config exactly matches a preset across every dimension. */
function isPresetApplied(config: ThemeConfig, preset: ThemePreset): boolean {
  return (
    config.colors.primary.toLowerCase() === preset.primary &&
    config.colors.secondary.toLowerCase() === preset.secondary &&
    config.fontId === preset.fontId &&
    config.style.paper === preset.style.paper &&
    config.style.buttonRadius === preset.style.buttonRadius &&
    config.style.cardRadius === preset.style.cardRadius &&
    config.style.cardImageRatio === preset.style.cardImageRatio &&
    config.style.headingCase === preset.style.headingCase &&
    config.style.headingTracking === preset.style.headingTracking &&
    config.style.heroLayout === preset.style.heroLayout &&
    config.style.headerLayout === preset.style.headerLayout &&
    config.style.footerTone === preset.style.footerTone &&
    config.style.density === preset.style.density
  );
}

/**
 * Style presets as mini-previews: each card is rendered on its own
 * paper, in its own heading font/case, with a shape-true button
 * sample — the difference is visible before applying (ADR-019).
 * Applying is an undoable draft edit; content is preserved.
 */
export function PresetGallery() {
  const { config, dispatchTheme } = useTheme();
  const font = (preset: ThemePreset) => getStoreFont(preset.fontId);

  return (
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Style presets">
      {THEME_PRESETS.map((preset, index) => {
        const selected = isPresetApplied(config, preset);
        const presetFont = font(preset);
        return (
          <button
            key={preset.id}
            type="button"
            aria-pressed={selected}
            onClick={() =>
              dispatchTheme({
                type: "config/replace",
                config: applyPreset(config, preset),
                history: "push",
              })
            }
            style={{ backgroundColor: preset.style.paper, color: preset.style.ink }}
            className={cn(
              "flex flex-col gap-2 overflow-hidden rounded-card p-3 text-left transition-shadow duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none",
              index === THEME_PRESETS.length - 1 &&
                "col-span-2 mx-auto w-[calc(50%-0.25rem)]",
              selected
                ? "ring-2 ring-accent ring-offset-2 ring-offset-surface"
                : "border border-black/10 hover:shadow-panel",
            )}
          >
            <span className="flex w-full items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-6 shrink-0 rounded-full border border-black/10"
                style={{ backgroundColor: preset.primary }}
              />
              <span
                aria-hidden="true"
                className="-ml-3 size-6 shrink-0 rounded-full border border-black/10"
                style={{ backgroundColor: preset.secondary }}
              />
              {selected ? (
                <Check aria-hidden="true" className="ml-auto size-4 text-accent" />
              ) : null}
            </span>
            <span
              aria-hidden="true"
              className="text-2xl leading-none font-semibold"
              style={{
                fontFamily: `var(${presetFont.headingVar})`,
                textTransform: preset.style.headingCase,
                letterSpacing: preset.style.headingTracking,
                color: preset.primary,
              }}
            >
              Aa
            </span>
            <span className="text-[13px] font-medium">{preset.label}</span>
            <span className="flex w-full items-center justify-between gap-2">
              <span
                aria-hidden="true"
                className="inline-flex px-2 py-1 text-[10px] font-semibold"
                style={{
                  backgroundColor: preset.primary,
                  color: readableTextColor(preset.primary),
                  borderRadius: preset.style.buttonRadius,
                  textTransform: preset.style.headingCase,
                }}
              >
                Shop
              </span>
              <span
                className="text-[11px]"
                style={{ color: "color-mix(in srgb, currentColor 72%, transparent)" }}
              >
                {presetFont.label}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
