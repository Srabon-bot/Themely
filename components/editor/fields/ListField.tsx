"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { isSafeUrl } from "@/lib/theme/schema";
import type {
  NavItem,
  SocialLink,
  SocialPlatform,
} from "@/lib/theme/types";

const PLATFORMS: { value: SocialPlatform; label: string }[] = [
  { value: "facebook", label: "Facebook" },
  { value: "instagram", label: "Instagram" },
  { value: "x", label: "X" },
  { value: "youtube", label: "YouTube" },
  { value: "tiktok", label: "TikTok" },
  { value: "website", label: "Website" },
];

const MAX_ITEMS = 12;

function createId(prefix: string): string {
  return globalThis.crypto?.randomUUID?.() ??
    `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const ROW_LABEL_CLASS = "text-[11px] font-medium text-ink-secondary";
const URL_INPUT_CLASS = "font-mono text-base sm:text-[13px]";
const ERROR_TEXT = "Use a URL starting with http://, https://, or /.";

/**
 * URL draft state for one row: intermediate typing stays local;
 * only safe URLs commit (same pattern as UrlField/ColorField).
 * A blur-revert is announced inline instead of vanishing (F14).
 */
function useUrlDraft(
  committed: string,
  onCommit: (value: string) => void,
) {
  const [draft, setDraft] = useState(committed);
  const [prev, setPrev] = useState(committed);
  const [reverted, setReverted] = useState(false);
  if (committed !== prev) {
    setPrev(committed);
    setDraft(committed);
  }
  const invalid = draft.trim() !== "" && !isSafeUrl(draft);
  return {
    draft,
    invalid,
    reverted,
    onChange: (v: string) => {
      setDraft(v);
      setReverted(false);
      if (isSafeUrl(v)) onCommit(v);
    },
    onBlur: () => {
      if (!isSafeUrl(draft)) {
        setDraft(committed);
        setReverted(true);
      }
    },
  };
}

function NavRow({
  item,
  index,
  onLabel,
  onUrl,
  onRemove,
}: {
  item: NavItem;
  index: number;
  onLabel: (value: string) => void;
  onUrl: (value: string) => void;
  onRemove: () => void;
}) {
  const url = useUrlDraft(item.url, onUrl);
  const labelId = `nav-${item.id}-label`;
  const urlId = `nav-${item.id}-url`;
  const errorId = `${urlId}-error`;
  return (
    <div className="flex flex-col gap-1.5 rounded-control border border-border bg-surface p-2.5">
      <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label htmlFor={labelId} className={ROW_LABEL_CLASS}>
            Label
          </label>
          <Input
            id={labelId}
            value={item.label}
            placeholder="Label"
            aria-label={`Navigation item ${index + 1} label`}
            onChange={(e) => onLabel(e.currentTarget.value)}
          />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="mt-5 shrink-0 text-ink-secondary hover:text-danger"
          aria-label={`Remove navigation item ${item.label || index + 1}`}
          onClick={onRemove}
        >
          <Trash2 data-icon="inline-start" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor={urlId} className={ROW_LABEL_CLASS}>
          URL
        </label>
        <Input
          id={urlId}
          value={url.draft}
          placeholder="#shop or https://…"
          aria-label={`Navigation item ${index + 1} URL`}
          aria-invalid={url.invalid || undefined}
          aria-describedby={url.invalid ? errorId : undefined}
          className={URL_INPUT_CLASS}
          onChange={(e) => url.onChange(e.currentTarget.value)}
          onBlur={url.onBlur}
        />
      </div>
      {url.invalid ? (
        <p id={errorId} className="text-xs text-danger-strong">
          {ERROR_TEXT}
        </p>
      ) : url.reverted ? (
        <p className="text-xs text-ink-muted">Reverted to last valid URL.</p>
      ) : null}
    </div>
  );
}

function SocialRow({
  item,
  index,
  onPlatform,
  onUrl,
  onRemove,
}: {
  item: SocialLink;
  index: number;
  onPlatform: (value: SocialPlatform) => void;
  onUrl: (value: string) => void;
  onRemove: () => void;
}) {
  const url = useUrlDraft(item.url, onUrl);
  const label =
    PLATFORMS.find((p) => p.value === item.platform)?.label ?? item.platform;
  const platformId = `social-${item.id}-platform`;
  const urlId = `social-${item.id}-url`;
  const errorId = `${urlId}-error`;
  return (
    <div className="flex flex-col gap-1.5 rounded-control border border-border bg-surface p-2.5">
      <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label htmlFor={platformId} className={ROW_LABEL_CLASS}>
            Platform
          </label>
          <Select
            value={item.platform}
            onValueChange={(v) => onPlatform(v as SocialPlatform)}
          >
            <SelectTrigger
              id={platformId}
              aria-label={`Social link ${index + 1} platform`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {PLATFORMS.map((platform) => (
                  <SelectItem key={platform.value} value={platform.value}>
                    {platform.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="mt-5 shrink-0 text-ink-secondary hover:text-danger"
          aria-label={`Remove ${label.toLowerCase()} link`}
          onClick={onRemove}
        >
          <Trash2 data-icon="inline-start" aria-hidden="true" />
        </Button>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor={urlId} className={ROW_LABEL_CLASS}>
          URL
        </label>
        <Input
          id={urlId}
          value={url.draft}
          placeholder="https://…"
          aria-label={`Social link ${index + 1} URL`}
          aria-invalid={url.invalid || undefined}
          aria-describedby={url.invalid ? errorId : undefined}
          className={URL_INPUT_CLASS}
          onChange={(e) => url.onChange(e.currentTarget.value)}
          onBlur={url.onBlur}
        />
      </div>
      {url.invalid ? (
        <p id={errorId} className="text-xs text-danger-strong">
          {ERROR_TEXT}
        </p>
      ) : url.reverted ? (
        <p className="text-xs text-ink-muted">Reverted to last valid URL.</p>
      ) : null}
    </div>
  );
}

export interface ListFieldProps {
  variant: "navItems" | "socialLinks";
  items: NavItem[] | SocialLink[];
  /** Whole-array change; coalesceKey groups rapid text edits per row. */
  onChange: (next: NavItem[] | SocialLink[], coalesceKey?: string) => void;
}

/** Editable nav/social list: add, edit inline, remove. */
export function ListField({ variant, items, onChange }: ListFieldProps) {
  const isNav = variant === "navItems";
  const navItems = isNav ? (items as NavItem[]) : null;
  const socialLinks = !isNav ? (items as SocialLink[]) : null;

  function add() {
    if (navItems) {
      onChange([...navItems, { id: createId("nav"), label: "", url: "#" }]);
    } else if (socialLinks) {
      onChange([
        ...socialLinks,
        { id: createId("social"), platform: "facebook", url: "" },
      ]);
    }
  }

  const emptyText = isNav
    ? "No navigation items yet. Add one to show it in the header."
    : "No social links yet. Add one to show it in the footer.";

  return (
    <div className="flex flex-col gap-2">
      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-2.5 rounded-control border border-dashed border-input-border px-3 py-4 text-center">
          <p className="text-[13px] text-ink-secondary">{emptyText}</p>
          <Button type="button" variant="outline" size="sm" onClick={add}>
            <Plus data-icon="inline-start" aria-hidden="true" />
            Add item
          </Button>
        </div>
      ) : null}

      {navItems?.map((item, index) => (
        <NavRow
          key={item.id}
          item={item}
          index={index}
          onLabel={(value) =>
            onChange(
              navItems.map((i) => (i.id === item.id ? { ...i, label: value } : i)),
              `navItems.${item.id}.label`,
            )
          }
          onUrl={(value) =>
            onChange(
              navItems.map((i) => (i.id === item.id ? { ...i, url: value } : i)),
              `navItems.${item.id}.url`,
            )
          }
          onRemove={() =>
            onChange(navItems.filter((i) => i.id !== item.id))
          }
        />
      ))}

      {socialLinks?.map((item, index) => (
        <SocialRow
          key={item.id}
          item={item}
          index={index}
          onPlatform={(value) =>
            onChange(
              socialLinks.map((i) =>
                i.id === item.id ? { ...i, platform: value } : i,
              ),
            )
          }
          onUrl={(value) =>
            onChange(
              socialLinks.map((i) => (i.id === item.id ? { ...i, url: value } : i)),
              `socialLinks.${item.id}.url`,
            )
          }
          onRemove={() =>
            onChange(socialLinks.filter((i) => i.id !== item.id))
          }
        />
      ))}

      {items.length > 0 ? (
        <div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={items.length >= MAX_ITEMS}
            onClick={add}
          >
            <Plus data-icon="inline-start" aria-hidden="true" />
            {isNav ? "Add navigation item" : "Add social link"}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
