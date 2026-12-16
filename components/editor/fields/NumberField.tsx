"use client";

import { useId, useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "cn";

export interface NumberFieldProps {
  label: string;
  help?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onCommit: (value: number) => void;
}

/**
 * Local-draft number input (F39): clearing the field is allowed
 * (nothing commits until a finite number is typed), and typing
 * past the bounds announces the clamp instead of silently snapping.
 */
export function NumberField({ label, help, value, min, max, step = 1, onCommit }: NumberFieldProps) {
  const id = useId().replace(/:/g, "");
  const helpId = `${id}-help`;
  const [draft, setDraft] = useState(String(value));
  const [prevValue, setPrevValue] = useState(value);
  const [clamped, setClamped] = useState(false);

  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(String(value));
    // Keep the clamp notice when this sync is the echo of our own
    // clamped commit (draft still out of range); clear it for
    // genuinely external changes (undo/preset/import).
    const cur = Number(draft);
    const draftOutOfRange =
      draft.trim() !== "" && Number.isFinite(cur) && (cur < min || cur > max);
    if (!draftOutOfRange) setClamped(false);
  }

  const parsed = draft.trim() === "" ? null : Number(draft);
  const outOfRange =
    parsed !== null && Number.isFinite(parsed) && (parsed < min || parsed > max);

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
        value={draft}
        aria-describedby={helpId}
        aria-invalid={outOfRange || undefined}
        onChange={(e) => {
          const raw = e.currentTarget.value;
          setDraft(raw);
          const n = Number(raw);
          if (raw.trim() === "" || !Number.isFinite(n)) {
            setClamped(false);
            return;
          }
          const next = Math.min(max, Math.max(min, Math.round(n)));
          setClamped(next !== n);
          onCommit(next);
        }}
        onBlur={() => {
          setDraft(String(value));
          setClamped(false);
        }}
      />
      <FieldDescription
        id={helpId}
        className={cn((outOfRange || clamped) && "font-medium text-warning-text")}
      >
        {outOfRange || clamped
          ? `Use a number from ${min} to ${max}.`
          : help}
      </FieldDescription>
    </Field>
  );
}
