"use client";

import {
  Image,
  PanelBottom,
  PanelTop,
  ShoppingBag,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { TabId } from "@/lib/theme/types";
import { useTheme } from "./ThemeProvider";

const TABS: { id: TabId; label: string; Icon: LucideIcon }[] = [
  { id: "general", label: "General", Icon: SlidersHorizontal },
  { id: "header", label: "Header", Icon: PanelTop },
  { id: "hero", label: "Hero Section", Icon: Image },
  { id: "featured", label: "Featured Products", Icon: ShoppingBag },
  { id: "footer", label: "Footer", Icon: PanelBottom },
];

/**
 * Editor shell panel (Slice 3): Radix tabs as a 64px icon rail on
 * desktop, horizontal strip on narrow screens. Field forms arrive
 * in Slice 4 through the dynamic renderer — until then each tab
 * summarises the live config it will edit, proving context wiring.
 */
export function SettingsPanel() {
  const { config, activeTab, setActiveTab } = useTheme();

  const summaries: Record<TabId, string[]> = {
    general: [
      `Store name: ${config.storeName}`,
      `Primary: ${config.colors.primary} · Secondary: ${config.colors.secondary}`,
      `Font: ${config.fontId}`,
    ],
    header: [
      `Announcement: ${config.announcement.enabled ? "shown" : "hidden"}`,
      `Nav items: ${config.header.navItems.length}`,
      `Logo URL: ${config.header.logoUrl || "(none)"}`,
    ],
    hero: [
      `Section: ${config.hero.enabled ? "enabled" : "disabled"}`,
      `Heading: ${config.hero.heading}`,
      `Button: ${config.hero.buttonText} → ${config.hero.buttonUrl}`,
    ],
    featured: [
      `Section: ${config.featured.enabled ? "enabled" : "disabled"}`,
      `Showing: ${config.featured.selectedProductIds.length} selected, up to ${config.featured.productCount}`,
    ],
    footer: [
      `Social links: ${config.footer.socialLinks.length}`,
      `Copyright: ${config.footer.copyrightText}`,
    ],
  };

  return (
    <Tabs
      value={activeTab}
      onValueChange={(v) => setActiveTab(v as TabId)}
      orientation="vertical"
      className="flex w-full flex-col gap-0 bg-surface lg:w-[380px] lg:shrink-0 lg:flex-row lg:border-r lg:border-border"
    >
      <TabsList
        variant="line"
        aria-label="Theme settings sections"
        className="group-data-horizontal/tabs:h-14 h-14 w-full shrink-0 gap-1 overflow-x-auto border-b border-border bg-surface p-2 lg:h-auto lg:w-16 lg:flex-col lg:overflow-visible lg:border-r-0 lg:border-b-0"
      >
        {TABS.map(({ id, label, Icon }) => (
          <TabsTrigger
            key={id}
            value={id}
            aria-label={label}
            className="group-data-vertical/tabs:justify-center min-h-11 min-w-14 flex-col gap-1 px-1 py-1.5 text-[11px] leading-tight data-active:bg-accent-soft data-active:text-accent-strong data-active:shadow-none lg:min-h-14 lg:w-full"
          >
            <Icon aria-hidden="true" />
            <span className="max-w-full truncate">{label}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="editor-scroll min-w-0 flex-1 p-4 lg:overflow-y-auto">
        {TABS.map(({ id, label }) => (
          <TabsContent key={id} value={id}>
            <h2 className="font-display text-[15px] leading-[1.35] font-medium tracking-[-0.02em] text-ink">
              {label}
            </h2>
            <p className="mt-1 text-[13px] leading-[1.45] text-ink-secondary">
              Settings for this section arrive in Slice 4. Live values:
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {summaries[id].map((line) => (
                <li
                  key={line}
                  className="truncate rounded-control border border-border bg-surface-subtle px-2.5 py-2 text-[13px] text-ink"
                  title={line}
                >
                  {line}
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
