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

/**
 * URL draft state for one row: intermediate typing stays local;
 * only safe URLs commit (same pattern as UrlField/ColorField).
 */
function useUrlDraft(
  committed: string,
  onCommit: (value: string) => void,
) {
  const [draft, setDraft] = useState(committed);
  const [prev, setPrev] = useState(committed);
  if (committed !== prev) {
    setPrev(committed);
    setDraft(committed);
  }
  const invalid = draft.trim() !== "" && !isSafeUrl(draft);
  return {
    draft,
    invalid,
    onChange: (v: string) => {
      setDraft(v);
      if (isSafeUrl(v)) onCommit(v);
    },
    onBlur: () => {
      if (!isSafeUrl(draft)) setDraft(committed);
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
  return (
    <div>
      <div className="flex items-start gap-2">
        <Input
          value={item.label}
          placeholder="Label"
          aria-label={`Navigation item ${index + 1} label`}
          onChange={(e) => onLabel(e.currentTarget.value)}
        />
        <Input
          value={url.draft}
          placeholder="#shop or https://…"
          aria-label={`Navigation item ${index + 1} URL`}
          aria-invalid={url.invalid || undefined}
          className="font-mono text-[13px]"
          onChange={(e) => url.onChange(e.currentTarget.value)}
          onBlur={url.onBlur}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 text-ink-secondary hover:text-danger"
          aria-label={`Remove navigation item ${item.label || index + 1}`}
          onClick={onRemove}
        >
          <Trash2 data-icon="inline-start" aria-hidden="true" />
        </Button>
      </div>
      {url.invalid ? (
        <p className="mt-1 text-xs text-danger-strong">
          Use a URL starting with http://, https://, or /.
        </p>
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
  return (
    <div>
      <div className="flex items-start gap-2">
        <Select
          value={item.platform}
          onValueChange={(v) => onPlatform(v as SocialPlatform)}
        >
          <SelectTrigger
            aria-label={`Social link ${index + 1} platform`}
            className="w-32 shrink-0"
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
        <Input
          value={url.draft}
          placeholder="https://…"
          aria-label={`Social link ${index + 1} URL`}
          aria-invalid={url.invalid || undefined}
          className="font-mono text-[13px]"
          onChange={(e) => url.onChange(e.currentTarget.value)}
          onBlur={url.onBlur}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="shrink-0 text-ink-secondary hover:text-danger"
          aria-label={`Remove ${label.toLowerCase()} link`}
          onClick={onRemove}
        >
          <Trash2 data-icon="inline-start" aria-hidden="true" />
        </Button>
      </div>
      {url.invalid ? (
        <p className="mt-1 text-xs text-danger-strong">
          Use a URL starting with http://, https://, or /.
        </p>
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
        { id: createId("social"), platform: "facebook", url: "https://" },
      ]);
    }
  }

  const emptyText = isNav
    ? "No navigation items yet. Add one to show it in the header."
    : "No social links yet. Add one to show it in the footer.";

  return (
    <div className="flex flex-col gap-2">
      {items.length === 0 ? (
        <div className="rounded-control border border-dashed border-input-border px-3 py-4 text-center text-[13px] text-ink-secondary">
          {emptyText}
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
    </div>
  );
}
