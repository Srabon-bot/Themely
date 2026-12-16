"use client";

import {
  Monitor,
  Redo2,
  Save,
  Smartphone,
  Tablet,
  Undo2,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "cn";
import { ThemelyMark } from "./ThemelyMark";
import { useTheme } from "./ThemeProvider";

export type DeviceMode = "desktop" | "tablet" | "mobile";

const DEVICES: { id: DeviceMode; label: string; Icon: typeof Monitor }[] = [
  { id: "desktop", label: "Desktop", Icon: Monitor },
  { id: "tablet", label: "Tablet", Icon: Tablet },
  { id: "mobile", label: "Mobile", Icon: Smartphone },
];

/**
 * App top bar (Slice 3): store context, permanent save-status live
 * region, undo/redo, Discard (confirmed) / Save, device switch.
 */
export function TopBar({
  device,
  onDeviceChange,
}: {
  device: DeviceMode;
  onDeviceChange: (device: DeviceMode) => void;
}) {
  const {
    config,
    isLoaded,
    isDirty,
    storageError,
    canUndo,
    canRedo,
    undo,
    redo,
    save,
    discard,
  } = useTheme();

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-border bg-surface px-3 py-2 sm:px-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent text-white"
        >
          <ThemelyMark className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-[15px] leading-tight font-medium tracking-[-0.02em] text-ink">
            Themely
          </p>
          <p className="max-w-40 truncate text-xs leading-tight text-ink-secondary sm:max-w-56">
            {config.storeName}
          </p>
        </div>
      </div>

      <div className="ml-auto flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={undo}
            disabled={!canUndo}
            aria-label="Undo (Control Z)"
            title="Undo (Ctrl+Z)"
          >
            <Undo2 data-icon="inline-start" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={redo}
            disabled={!canRedo}
            aria-label="Redo (Control Shift Z)"
            title="Redo (Ctrl+Shift+Z)"
          >
            <Redo2 data-icon="inline-start" aria-hidden="true" />
          </Button>
        </div>

        <div
          role="status"
          aria-live="polite"
          aria-label="Save status"
          className="flex min-w-36 items-center justify-end"
        >
          {storageError ? (
            <Badge variant="destructive">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-danger" />
              Local save failed
            </Badge>
          ) : !isLoaded ? (
            <Badge variant="secondary">Loading…</Badge>
          ) : isDirty ? (
            <Badge variant="warning">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning-text" />
              Unsaved changes
            </Badge>
          ) : (
            <Badge variant="success">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              All changes saved
            </Badge>
          )}
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              variant="outline"
              disabled={!isDirty || !isLoaded}
            >
              Discard
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Discard unsaved changes?</AlertDialogTitle>
              <AlertDialogDescription>
                Your current draft will revert to the last saved version.
                This cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Keep editing</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={discard}>
                Discard changes
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <Button
          type="button"
          onClick={save}
          disabled={!isDirty || !isLoaded}
        >
          <Save data-icon="inline-start" aria-hidden="true" />
          Save changes
        </Button>

        <div
          role="group"
          aria-label="Preview device"
          className="ml-1 inline-flex rounded-full bg-surface-subtle p-1"
        >
          {DEVICES.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={device === id}
              aria-label={label}
              onClick={() => onDeviceChange(id)}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3",
                device === id
                  ? "bg-surface text-ink shadow-panel"
                  : "text-ink-secondary hover:text-ink",
              )}
            >
              <Icon aria-hidden="true" className="size-4" />
              <span className="hidden min-[420px]:inline">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
