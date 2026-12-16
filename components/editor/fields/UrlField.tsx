"use client";

import { useId, useState } from "react";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { isSafeUrl } from "@/lib/theme/schema";
import { cn } from "cn";

export interface UrlFieldProps {
  label: string;
  help?: string;
  value: string;
  placeholder?: string;
  onCommit: (value: string) => void;
}

/**
 * URL input with a local draft: intermediate typing (e.g. the
 * first characters of https://) stays in the draft and never
 * reaches the store; only safe URLs commit, so persisted state
 * always validates. Invalid drafts revert on blur.
 */
export function UrlField({ label, help, value, placeholder, onCommit }: UrlFieldProps) {
  const id = useId().replace(/:/g, "");
  const helpId = `${id}-help`;
  const [draft, setDraft] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const [reverted, setReverted] = useState(false);

  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  const invalid = draft.trim() !== "" && !isSafeUrl(draft);

  return (
    <Field data-invalid={invalid || undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type="text"
        value={draft}
        placeholder={placeholder}
        spellCheck={false}
        autoComplete="off"
        aria-invalid={invalid || undefined}
        aria-describedby={helpId}
        className="font-mono text-base sm:text-[13px]"
        onChange={(e) => {
          const v = e.currentTarget.value;
          setDraft(v);
          setReverted(false);
          if (isSafeUrl(v)) onCommit(v);
        }}
        onBlur={() => {
          if (!isSafeUrl(draft)) {
            setDraft(value);
            setReverted(true);
          }
        }}
      />
      <FieldDescription id={helpId} className={cn(invalid && "text-danger-strong")}>
        {invalid
          ? "Use a URL starting with http://, https://, or / — the preview keeps the last valid link."
          : reverted
            ? "Reverted to last valid link."
            : help}
      </FieldDescription>
    </Field>
  );
}
