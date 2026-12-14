"use client";

import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export interface NumberFieldProps {
  label: string;
  help?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onCommit: (value: number) => void;
}

export function NumberField({ label, help, value, min, max, step = 1, onCommit }: NumberFieldProps) {
  const id = useId().replace(/:/g, "");
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const n = Number(e.currentTarget.value);
          if (!Number.isFinite(n)) return;
          onCommit(Math.min(max, Math.max(min, Math.round(n))));
        }}
      />
      {help ? <FieldDescription>{help}</FieldDescription> : null}
    </Field>
  );
}
