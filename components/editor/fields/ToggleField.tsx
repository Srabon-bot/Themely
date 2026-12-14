"use client";

import { useId } from "react";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

export interface ToggleFieldProps {
  label: string;
  help?: string;
  checked: boolean;
  onCommit: (value: boolean) => void;
}

export function ToggleField({ label, help, checked, onCommit }: ToggleFieldProps) {
  const id = useId().replace(/:/g, "");
  return (
    <Field orientation="horizontal" className="min-h-10 items-center">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {help ? <FieldDescription>{help}</FieldDescription> : null}
      </FieldContent>
      <Switch id={id} checked={checked} onCheckedChange={onCommit} />
    </Field>
  );
}
