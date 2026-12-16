"use client";

import { Info, Redo2, Save, Undo2 } from "lucide-react";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ThemelyMark } from "./ThemelyMark";
import { useTheme } from "./ThemeProvider";

export type DeviceMode = "desktop" | "tablet" | "mobile";

function StatusBadgeText({ short, full }: { short: string; full: string }) {
  return (
    <>
      <span className="md:hidden">{short}</span>
      <span className="hidden md:inline">{full}</span>
    </>
  );
}

/**
 * App top bar: store context, permanent save-status live region
 * (draft vs saved snapshot, ADR-005), undo/redo, Discard
 * (confirmed) / Save, and a Help popover. The preview-device
 * switch lives on the canvas (ThemeEditor, F34).
 */
export function TopBar() {
  const {
    config,
    isLoaded,
    isDirty,
    storageError,
    draftCorrupt,
    draftRestored,
    externalUpdate,
    canUndo,
    canRedo,
    undo,
    redo,
    save,
    discard,
  } = useTheme();

  const showRestored = draftRestored && isDirty && !canUndo && !externalUpdate;

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-border bg-surface px-3 py-2 sm:px-4">
      <h1 className="sr-only">Themely editor</h1>
      <div className="order-1 flex min-w-0 items-center gap-2.5">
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
          <p
            className="hidden max-w-40 truncate text-xs leading-tight text-ink-secondary sm:block sm:max-w-56"
            title={config.storeName || undefined}
          >
            {config.storeName || "Your store"}
          </p>
        </div>
      </div>

        <div className="order-4 flex items-center gap-1 sm:order-2 sm:ml-auto">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={undo}
            disabled={!canUndo}
            aria-label="Undo"
            title="Undo (Ctrl+Z outside text fields)"
          >
            <Undo2 data-icon="inline-start" aria-hidden="true" />
            <span className="hidden md:inline">Undo</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={redo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo (Ctrl+Shift+Z outside text fields)"
          >
            <Redo2 data-icon="inline-start" aria-hidden="true" />
            <span className="hidden md:inline">Redo</span>
          </Button>
        </div>

        <div
          role="status"
          aria-live="polite"
          aria-label="Save status"
          className="order-2 ml-auto flex min-w-0 items-center justify-end sm:order-3 sm:ml-2 md:min-w-36"
        >
          {storageError ? (
            <Badge
              variant="destructive"
              title="This browser could not save (storage may be full or blocked). Download a theme backup from the General tab."
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-danger" />
              <StatusBadgeText
                short="Save failed"
                full="Local save failed — export a backup"
              />
            </Badge>
          ) : !isLoaded ? (
            <Badge variant="secondary">Loading…</Badge>
          ) : draftCorrupt ? (
            <Badge
              variant="warning"
              title="Your previously saved draft could not be read, so Themely started from defaults. The unreadable copy was kept aside."
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning-text" />
              <StatusBadgeText
                short="Draft unreadable"
                full="Saved draft unreadable — defaults loaded"
              />
            </Badge>
          ) : externalUpdate && !canUndo ? (
            <Badge
              variant="warning"
              title="Another tab saved a newer draft; it has been loaded here."
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning-text" />
              <StatusBadgeText short="Updated elsewhere" full="Updated in another tab" />
            </Badge>
          ) : showRestored ? (
            <Badge
              variant="warning"
              title="Your unsaved draft from last time was restored. Save to keep it as the saved version."
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning-text" />
              <StatusBadgeText
                short="Draft restored"
                full="Draft restored — not saved yet"
              />
            </Badge>
          ) : isDirty ? (
            <Badge variant="warning">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-warning-text" />
              <StatusBadgeText short="Unsaved" full="Unsaved changes" />
            </Badge>
          ) : (
            <Badge variant="success">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-success" />
              <StatusBadgeText short="Saved" full="All changes saved" />
            </Badge>
          )}
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="order-5 max-sm:ml-auto sm:order-4"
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
          className="order-6 sm:order-5"
          variant={isDirty ? "default" : "secondary"}
          onClick={save}
          disabled={!isDirty || !isLoaded}
          aria-label="Save changes"
          title="Save changes (Ctrl+S)"
        >
          <Save data-icon="inline-start" aria-hidden="true" />
          <span className="hidden min-[420px]:inline">Save changes</span>
          <span className="min-[420px]:hidden">Save</span>
        </Button>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="order-3 sm:order-6"
              aria-label="Help and shortcuts"
              title="Help and shortcuts"
            >
              <Info data-icon="inline-start" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-72">
            <div className="flex flex-col gap-3 text-[13px] leading-relaxed text-ink">
              <div>
                <p className="font-display font-medium">Shortcuts</p>
                <p className="mt-1 text-ink-secondary">
                  Ctrl+S saves. Ctrl+Z / Ctrl+Shift+Z undo and redo outside
                  text fields (inside a field, your browser edits text as
                  usual).
                </p>
              </div>
              <div>
                <p className="font-display font-medium">Editing faster</p>
                <p className="mt-1 text-ink-secondary">
                  Select a section in the preview to jump to its settings.
                  Reorder sections by dragging, or with the arrow buttons on
                  the General tab.
                </p>
              </div>
              <div>
                <p className="font-display font-medium">Words we use</p>
                <p className="mt-1 text-ink-secondary">
                  A hex color like #1E4D3B sets a color. The theme file
                  (.json) is a backup of your whole theme — download it to
                  keep a copy, restore from it to bring one back.
                </p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
    </header>
  );
}
