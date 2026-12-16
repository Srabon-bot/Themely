"use client";

import { useId, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { normalizeHex, readableTextColor } from "@/lib/theme/color";
import { cn } from "cn";

const SWATCHES = [
  "#0e7c66",
  "#1e4d3b",
  "#2f5bff",
  "#111827",
  "#c2410c",
  "#c08a3e",
  "#6d5ca8",
  "#b3261e",
  "#e5e7eb",
  "#ffffff",
] as const;

export interface ColorFieldProps {
  label: string;
  help?: string;
  /** Committed #rrggbb value. */
  value: string;
  onCommit: (hex: string) => void;
}

/**
 * Color editor: swatch popover (origin-aware) with preset swatches
 * and a native picker, plus a synced hex field. Invalid hex keeps
 * the committed value and preview untouched, with an announced error.
 */
export function ColorField({ label, help, value, onCommit }: ColorFieldProps) {
  const uid = useId().replace(/:/g, "");
  const id = `field-${uid}`;
  const helpId = `${id}-help`;
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const [reverted, setReverted] = useState(false);

  // External changes (preset, undo, import) resync the draft.
  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  const normalized = normalizeHex(draft);
  const invalid = normalized === null;
  const selected = value.toLowerCase();

  function commit(raw: string) {
    const hex = normalizeHex(raw);
    setDraft(raw);
    setReverted(false);
    if (hex) onCommit(hex);
  }

  return (
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex gap-2">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="w-24 shrink-0 justify-start gap-2 px-2"
              aria-label={`${label}, current value ${value}. Choose a color`}
            >
              <span
                aria-hidden="true"
                className="size-5 shrink-0 rounded-[5px] border border-black/10"
                style={{ backgroundColor: value }}
              />
              <span className="font-mono text-xs tabular-nums">{value.toLowerCase()}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-60">
            <div
              className="grid grid-cols-5 gap-2"
              role="group"
              aria-label={`${label} preset swatches`}
            >
              {SWATCHES.map((hex) => {
                const isSelected = hex.toLowerCase() === selected;
                return (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Use color ${hex}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      setDraft(hex);
                      onCommit(hex);
                    }}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-control border border-black/10 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none",
                      isSelected && "ring-2 ring-accent ring-offset-2 ring-offset-surface",
                    )}
                    style={{ backgroundColor: hex }}
                  >
                    {isSelected ? (
                      <Check
                        aria-hidden="true"
                        className="size-4"
                        style={{ color: readableTextColor(hex) }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
              <label htmlFor={`${id}-native`} className="text-[13px] font-medium text-ink">
                Custom color
              </label>
              <input
                id={`${id}-native`}
                type="color"
                value={value}
                aria-label={`${label} custom color picker`}
                onChange={(e) => commit(e.currentTarget.value)}
                className="h-9 w-14 cursor-pointer rounded-control border border-input-border bg-surface p-0.5"
              />
            </div>
          </PopoverContent>
        </Popover>
        <Input
          id={id}
          type="text"
          value={draft}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={invalid || undefined}
          aria-describedby={helpId}
          aria-label={`${label} hex value`}
          className="font-mono tabular-nums"
          onChange={(e) => commit(e.currentTarget.value)}
          onBlur={() => {
            if (!normalizeHex(draft)) {
              setDraft(value);
              setReverted(true);
            }
          }}
        />
      </div>
      <FieldDescription id={helpId} className={cn(invalid && "text-danger-strong")}>
        {invalid
          ? "Enter a valid hex color, for example #1E4D3B."
          : reverted
            ? "Reverted to last valid value."
            : help}
      </FieldDescription>
    </Field>
  );
}
