"use client";

import { useId, useState } from "react";
import { Download, Upload } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldDescription } from "@/components/ui/field";
import { parseThemeConfig } from "@/lib/theme/schema";
import { cn } from "cn";
import { useTheme } from "./ThemeProvider";

type Notice = { kind: "success" | "error"; text: string } | null;

/**
 * Export/import theme JSON. Export downloads the current draft;
 * import validates with zod before replacing (undoable, ADR-005).
 */
export function ThemeDataControls() {
  const { config, dispatchTheme } = useTheme();
  const uid = useId().replace(/:/g, "");
  const fileId = `theme-import-${uid}`;
  const [notice, setNotice] = useState<Notice>(null);

  function handleExport() {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "themely-theme.json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setNotice({ kind: "success", text: "Exported themely-theme.json." });
  }

  async function handleImport(file: File | undefined) {
    if (!file) return;
    try {
      const parsed: unknown = JSON.parse(await file.text());
      const theme = parseThemeConfig(parsed);
      if (!theme) {
        setNotice({
          kind: "error",
          text: "That file is not a valid Themely theme export. Nothing was changed.",
        });
        return;
      }
      dispatchTheme({ type: "config/replace", config: theme, history: "push" });
      setNotice({
        kind: "success",
        text: "Imported. Use Undo to revert, or Save changes to keep it.",
      });
    } catch {
      setNotice({
        kind: "error",
        text: "That file could not be read as JSON. Nothing was changed.",
      });
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" aria-hidden="true" />
          Export JSON
        </Button>
        <input
          id={fileId}
          type="file"
          accept="application/json,.json"
          className="peer sr-only"
          aria-label="Import theme JSON file"
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            void handleImport(file);
          }}
        />
        <label
          htmlFor={fileId}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
          )}
        >
          <Upload data-icon="inline-start" aria-hidden="true" className="size-4" />
          Import JSON
        </label>
      </div>
      {notice ? (
        <FieldDescription
          role={notice.kind === "error" ? "alert" : "status"}
          className={cn(notice.kind === "error" && "text-danger-strong")}
        >
          {notice.text}
        </FieldDescription>
      ) : (
        <FieldDescription>
          Exports your current draft. Imports replace it and can be undone.
        </FieldDescription>
      )}
    </div>
  );
}
