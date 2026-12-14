"use client";

import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export interface TextareaFieldProps {
  label: string;
  help?: string;
  value: string;
  placeholder?: string;
  onCommit: (value: string) => void;
}

export function TextareaField({ label, help, value, placeholder, onCommit }: TextareaFieldProps) {
  const id = useId().replace(/:/g, "");
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onCommit(e.currentTarget.value)}
      />
      {help ? <FieldDescription>{help}</FieldDescription> : null}
    </Field>
  );
}
