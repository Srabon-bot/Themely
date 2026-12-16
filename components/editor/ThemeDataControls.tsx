"use client";

import { useId, useState } from "react";
import { Download, Upload, X } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { FieldDescription } from "@/components/ui/field";
import { themeConfigSchema } from "@/lib/theme/schema";
import type { ThemeConfig } from "@/lib/theme/types";
import { cn } from "cn";
import { useTheme } from "./ThemeProvider";

type Notice = { kind: "success" | "error"; text: string } | null;

interface PendingImport {
  theme: ThemeConfig;
}

/**
 * Theme backup controls (.json): download the current draft, or
 * restore from a file. Restores are zod-validated, confirmed
 * before replacing the draft (F18), and undoable (ADR-005).
 */
export function ThemeDataControls() {
  const { config, dispatchTheme } = useTheme();
  const uid = useId().replace(/:/g, "");
  const fileId = `theme-import-${uid}`;
  const [notice, setNotice] = useState<Notice>(null);
  const [pending, setPending] = useState<PendingImport | null>(null);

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
    setNotice({ kind: "success", text: "Downloaded themely-theme.json." });
  }

  async function handleImport(file: File | undefined) {
    if (!file) return;
    let parsed: unknown;
    try {
      parsed = JSON.parse(await file.text());
    } catch {
      setNotice({
        kind: "error",
        text: "That file is not JSON text (.json). Nothing was changed.",
      });
      return;
    }
    const result = themeConfigSchema.safeParse(parsed);
    if (!result.success) {
      const issue = result.error.issues[0];
      const detail = issue
        ? issue.path.length > 0
          ? `${issue.path.join(".")}: ${issue.message}`
          : issue.message
        : "unexpected format";
      setNotice({
        kind: "error",
        text: `That file isn't a Themely theme (${detail}). Nothing was changed.`,
      });
      return;
    }
    setPending({ theme: result.data });
  }

  function confirmImport() {
    if (!pending) return;
    dispatchTheme({
      type: "config/replace",
      config: pending.theme,
      history: "push",
    });
    setPending(null);
    setNotice({
      kind: "success",
      text: "Imported. Use Undo to revert, or Save changes to keep it.",
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" onClick={handleExport}>
          <Download data-icon="inline-start" aria-hidden="true" />
          Download theme backup
          <span className="text-ink-muted">(.json)</span>
        </Button>
        <input
          id={fileId}
          type="file"
          accept="application/json,.json"
          className="peer sr-only"
          aria-label="Restore theme from JSON file"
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
          Restore from theme file
        </label>
      </div>

      {notice ? (
        <div
          role={notice.kind === "error" ? "alert" : "status"}
          className={cn(
            "flex items-start gap-2 rounded-control border px-2.5 py-2 text-xs",
            notice.kind === "error"
              ? "border-danger-border bg-danger-bg text-danger-strong"
              : "border-border bg-success-bg text-success-strong",
          )}
        >
          <span className="min-w-0 flex-1">{notice.text}</span>
          {notice.kind === "success" ? (
            <button
              type="button"
              className="shrink-0 font-medium underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => {
                dispatchTheme({ type: "history/undo" });
                setNotice(null);
              }}
            >
              Undo import
            </button>
          ) : null}
          <button
            type="button"
            aria-label="Dismiss message"
            className="shrink-0 rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => setNotice(null)}
          >
            <X aria-hidden="true" className="size-3.5" />
          </button>
        </div>
      ) : null}

      <FieldDescription>
        Downloads your current draft as a backup file. Restoring replaces
        the draft (after you confirm) and can be undone.
      </FieldDescription>

      <AlertDialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open) setPending(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Replace the current theme?</AlertDialogTitle>
            <AlertDialogDescription>
              {pending
                ? `Restore the theme for “${pending.theme.storeName || "Your store"}”? Your current draft will be replaced. You can undo this afterwards.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep current theme</AlertDialogCancel>
            <AlertDialogAction onClick={confirmImport}>
              Replace theme
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
