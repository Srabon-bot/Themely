"use client";

import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "cn";

export interface TextareaFieldProps {
  label: string;
  help?: string;
  value: string;
  placeholder?: string;
  /** Schema cap; shows a counter so the limit is never a silent wall (F11). */
  maxLength?: number;
  onCommit: (value: string) => void;
}

export function TextareaField({ label, help, value, placeholder, maxLength, onCommit }: TextareaFieldProps) {
  const id = useId().replace(/:/g, "");
  const helpId = `${id}-help`;
  const atLimit = maxLength !== undefined && value.length >= maxLength;
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-describedby={help || maxLength !== undefined ? helpId : undefined}
        onChange={(e) => onCommit(e.currentTarget.value)}
      />
      {help || maxLength !== undefined ? (
        <FieldDescription
          id={helpId}
          className={cn(atLimit && "font-medium text-warning-text")}
        >
          {help ? `${help} ` : ""}
          {maxLength !== undefined ? (
            <span className="tabular-nums">
              {value.length}/{maxLength}
            </span>
          ) : null}
        </FieldDescription>
      ) : null}
    </Field>
  );
}
