"use client";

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

  function updateNav(id: string, key: "label" | "url", value: string) {
    if (!navItems) return;
    onChange(
      navItems.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
      `navItems.${id}.${key}`,
    );
  }

  function updateSocial(
    id: string,
    key: "platform" | "url",
    value: string,
  ) {
    if (!socialLinks) return;
    const next = socialLinks.map((item) =>
      item.id === id
        ? key === "platform"
          ? { ...item, platform: value as SocialPlatform }
          : { ...item, url: value }
        : item,
    );
    onChange(next, key === "url" ? `socialLinks.${id}.url` : undefined);
  }

  function remove(id: string) {
    if (navItems) {
      onChange(navItems.filter((item) => item.id !== id));
    } else if (socialLinks) {
      onChange(socialLinks.filter((item) => item.id !== id));
    }
  }

  function add() {
    if (isNav && navItems) {
      onChange([...navItems, { id: createId("nav"), label: "", url: "#" }]);
    } else if (socialLinks) {
      onChange([
        ...socialLinks,
        { id: createId("social"), platform: "facebook", url: "https://" },
      ]);
    }
  }

  const count = items.length;
  const emptyText = isNav
    ? "No navigation items yet. Add one to show it in the header."
    : "No social links yet. Add one to show it in the footer.";

  return (
    <div className="flex flex-col gap-2">
      {count === 0 ? (
        <div className="rounded-control border border-dashed border-input-border px-3 py-4 text-center text-[13px] text-ink-secondary">
          {emptyText}
        </div>
      ) : null}

      {navItems?.map((item, index) => (
        <div key={item.id} className="flex items-start gap-2">
          <Input
            value={item.label}
            placeholder="Label"
            aria-label={`Navigation item ${index + 1} label`}
            onChange={(e) => updateNav(item.id, "label", e.currentTarget.value)}
          />
          <Input
            value={item.url}
            placeholder="#shop or https://…"
            aria-label={`Navigation item ${index + 1} URL`}
            className="font-mono text-[13px]"
            onChange={(e) => updateNav(item.id, "url", e.currentTarget.value)}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-ink-secondary hover:text-danger"
            aria-label={`Remove navigation item ${item.label || index + 1}`}
            onClick={() => remove(item.id)}
          >
            <Trash2 data-icon="inline-start" aria-hidden="true" />
          </Button>
        </div>
      ))}

      {socialLinks?.map((item, index) => (
        <div key={item.id} className="flex items-start gap-2">
          <Select
            value={item.platform}
            onValueChange={(v) => updateSocial(item.id, "platform", v)}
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
            value={item.url}
            placeholder="https://…"
            aria-label={`Social link ${index + 1} URL`}
            className="font-mono text-[13px]"
            onChange={(e) => updateSocial(item.id, "url", e.currentTarget.value)}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 text-ink-secondary hover:text-danger"
            aria-label={`Remove ${item.platform} link`}
            onClick={() => remove(item.id)}
          >
            <Trash2 data-icon="inline-start" aria-hidden="true" />
          </Button>
        </div>
      ))}

      <div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={count >= MAX_ITEMS}
          onClick={add}
        >
          <Plus data-icon="inline-start" aria-hidden="true" />
          {isNav ? "Add navigation item" : "Add social link"}
        </Button>
      </div>
    </div>
  );
}
