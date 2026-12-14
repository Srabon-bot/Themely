"use client";

import { Check } from "lucide-react";
import { applyPreset, THEME_PRESETS } from "@/lib/theme/defaults";
import { cn } from "cn";
import { useTheme } from "./ThemeProvider";

/**
 * Style presets: apply primary + secondary + font pairing only
 * (content preserved), as an undoable draft edit.
 */
export function PresetGallery() {
  const { config, dispatchTheme } = useTheme();

  return (
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Style presets">
      {THEME_PRESETS.map((preset) => {
        const selected =
          config.colors.primary.toLowerCase() === preset.primary &&
          config.colors.secondary.toLowerCase() === preset.secondary &&
          config.fontId === preset.fontId;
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
            className={cn(
              "flex flex-col gap-2 rounded-card border bg-surface p-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
              selected
                ? "border-accent ring-1 ring-accent"
                : "border-border hover:border-border-strong hover:bg-surface-subtle",
            )}
          >
            <span className="flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="size-6 rounded-full border border-black/10"
                style={{ backgroundColor: preset.primary }}
              />
              <span
                aria-hidden="true"
                className="-ml-3 size-6 rounded-full border border-black/10"
                style={{ backgroundColor: preset.secondary }}
              />
              {selected ? (
                <Check aria-hidden="true" className="ml-auto size-4 text-accent" />
              ) : null}
            </span>
            <span className="text-[13px] font-medium text-ink">{preset.label}</span>
            <span className="font-mono text-[11px] text-ink-muted">{preset.fontId}</span>
          </button>
        );
      })}
    </div>
  );
}
