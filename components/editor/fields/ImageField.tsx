"use client";

import { useEffect, useId, useState } from "react";
import { Upload, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  ImageFileError,
  processImageFile,
} from "@/lib/theme/image-file";
import { isSafeUrl } from "@/lib/theme/schema";
import { cn } from "cn";

export interface ImageFieldProps {
  label: string;
  help?: string;
  uploadLabel: string;
  urlValue: string;
  dataUrlValue?: string;
  onUrlChange: (url: string) => void;
  onDataUrlChange: (dataUrl: string | null) => void;
}

const PROBLEM_MESSAGES: Record<string, string> = {
  "not-image": "That file is not an image. Choose a JPG, PNG, or WebP file.",
  "too-large": "That file is larger than 15 MB. Choose a smaller image.",
  "decode-failed": "That image could not be read. Try a different file.",
};

/**
 * URL input + local upload (ADR-011): instant session preview via
 * object URL, then a downscaled data-URL persisted in the draft
 * when it fits; oversize images preview for the session only.
 */
export function ImageField({
  label,
  help,
  uploadLabel,
  urlValue,
  dataUrlValue,
  onUrlChange,
  onDataUrlChange,
}: ImageFieldProps) {
  const uid = useId().replace(/:/g, "");
  const inputId = `field-${uid}`;
  const fileId = `file-${uid}`;
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const [urlDraft, setUrlDraft] = useState(urlValue);
  const [prevUrlValue, setPrevUrlValue] = useState(urlValue);

  if (urlValue !== prevUrlValue) {
    setPrevUrlValue(urlValue);
    setUrlDraft(urlValue);
  }
  const urlInvalid = urlDraft.trim() !== "" && !isSafeUrl(urlDraft);
  const helpId = `${inputId}-help`;

  const src = dataUrlValue ?? objectUrl ?? (urlValue || null);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setImageError(false);
  }

  useEffect(() => {
    return () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [objectUrl]);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setNotice(null);
    try {
      const processed = await processImageFile(file);
      setObjectUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return processed.objectUrl;
      });
      if (processed.dataUrl) {
        onDataUrlChange(processed.dataUrl);
      } else if (processed.tooLarge) {
        setNotice(
          "Previewing for this session only — after resizing it is still too large to save in your browser.",
        );
      }
    } catch (err) {
      const problem =
        err instanceof ImageFileError ? err.problem : "decode-failed";
      setNotice(PROBLEM_MESSAGES[problem] ?? PROBLEM_MESSAGES["decode-failed"]);
    }
  }

  function clearUpload() {
    onDataUrlChange(null);
    setObjectUrl(null);
    setNotice(null);
  }

  return (
    <Field>
      <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          id={inputId}
          type="text"
          value={urlDraft}
          spellCheck={false}
          autoComplete="off"
          placeholder="https://… or /images/…"
          aria-label={`${label} URL`}
          aria-invalid={urlInvalid || undefined}
          aria-describedby={helpId}
          className="font-mono text-[13px]"
          onChange={(e) => {
            const v = e.currentTarget.value;
            setUrlDraft(v);
            if (isSafeUrl(v)) onUrlChange(v);
          }}
          onBlur={() => {
            if (!isSafeUrl(urlDraft)) setUrlDraft(urlValue);
          }}
        />
        <input
          id={fileId}
          type="file"
          accept="image/*"
          className="peer sr-only"
          aria-label={uploadLabel}
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            void handleFile(file);
          }}
        />
        <label
          htmlFor={fileId}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "shrink-0 cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
          )}
        >
          <Upload data-icon="inline-start" aria-hidden="true" className="size-4" />
          {uploadLabel}
        </label>
      </div>

      {src && !imageError ? (
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element -- local object URL / user URL, arbitrary source (ADR-013) */}
          <img
            src={src}
            alt=""
            onError={() => setImageError(true)}
            className="h-14 w-24 rounded-control border border-border object-cover"
          />
          {dataUrlValue ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearUpload}
            >
              <X data-icon="inline-start" aria-hidden="true" />
              Remove upload
            </Button>
          ) : null}
        </div>
      ) : null}

      {notice ? (
        <FieldDescription id={helpId} role="status" className="text-warning-text">
          {notice}
        </FieldDescription>
      ) : urlInvalid ? (
        <FieldDescription id={helpId} className="text-danger-strong">
          Use a URL starting with http://, https://, or / — the preview keeps
          the last valid image.
        </FieldDescription>
      ) : help ? (
        <FieldDescription id={helpId}>{help}</FieldDescription>
      ) : null}
    </Field>
  );
}
