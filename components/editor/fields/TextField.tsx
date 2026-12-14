"use client";

import { useId } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export interface TextFieldProps {
  label: string;
  help?: string;
  value: string;
  placeholder?: string;
  onCommit: (value: string) => void;
}

export function TextField({ label, help, value, placeholder, onCommit }: TextFieldProps) {
  const id = useId().replace(/:/g, "");
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onCommit(e.currentTarget.value)}
      />
      {help ? <FieldDescription>{help}</FieldDescription> : null}
    </Field>
  );
}
