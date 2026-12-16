"use client";

import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STORE_FONTS } from "@/lib/theme/defaults";
import type { StoreFontId } from "@/lib/theme/types";

export interface FontSelectFieldProps {
  label: string;
  help?: string;
  value: StoreFontId;
  storeName: string;
  onCommit: (value: StoreFontId) => void;
}

/** Font pairing picker with a live sample in the chosen pairing. */
export function FontSelectField({ label, help, value, storeName, onCommit }: FontSelectFieldProps) {
  const id = useId().replace(/:/g, "");
  const active = STORE_FONTS.find((f) => f.id === value) ?? STORE_FONTS[0];

  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select value={value} onValueChange={(v) => onCommit(v as StoreFontId)}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {STORE_FONTS.map((font) => (
              <SelectItem key={font.id} value={font.id}>
                <span
                  className="text-[15px]"
                  style={{ fontFamily: `var(${font.headingVar})` }}
                >
                  {font.label}
                </span>
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <div
        aria-hidden="true"
        className="rounded-control border border-border bg-surface-subtle px-3 py-2.5"
      >
        <p
          className="text-lg font-semibold"
          style={{ fontFamily: `var(${active.headingVar})` }}
        >
          {storeName || "Your store"}
        </p>
        <p className="text-[13px]" style={{ fontFamily: `var(${active.bodyVar})` }}>
          The new uniform for everyday — ৳1,450
        </p>
      </div>
      {help ? <FieldDescription>{help}</FieldDescription> : null}
    </Field>
  );
}
