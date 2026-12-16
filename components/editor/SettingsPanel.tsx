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
import type { ComponentType } from "react";
import type { TabId } from "@/lib/theme/types";
import { FeaturedTab } from "./tabs/FeaturedTab";
import { FooterTab } from "./tabs/FooterTab";
import { GeneralTab } from "./tabs/GeneralTab";
import { HeaderTab } from "./tabs/HeaderTab";
import { HeroTab } from "./tabs/HeroTab";
import { useTheme } from "./ThemeProvider";

const TAB_COMPONENTS: Record<TabId, ComponentType> = {
  general: GeneralTab,
  header: HeaderTab,
  hero: HeroTab,
  featured: FeaturedTab,
  footer: FooterTab,
};

const TABS: { id: TabId; label: string; short: string; Icon: LucideIcon }[] = [
  { id: "general", label: "General", short: "General", Icon: SlidersHorizontal },
  { id: "header", label: "Header", short: "Header", Icon: PanelTop },
  { id: "hero", label: "Hero Section", short: "Hero", Icon: Image },
  { id: "featured", label: "Featured Products", short: "Products", Icon: ShoppingBag },
  { id: "footer", label: "Footer", short: "Footer", Icon: PanelBottom },
];

/**
 * Editor panel: Radix tabs as a 64px icon rail on desktop,
 * horizontal strip on narrow screens. Each tab renders its forms
 * from lib/form-config.ts through the dynamic renderer (Slice 4).
 */
export function SettingsPanel() {
  const { activeTab, setActiveTab } = useTheme();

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
        className="group-data-horizontal/tabs:h-auto grid min-h-14 w-full shrink-0 grid-cols-5 gap-1 border-b border-border bg-surface p-2 min-[420px]:flex min-[420px]:overflow-x-auto lg:h-auto lg:w-[76px] lg:min-h-0 lg:flex-col lg:justify-start lg:overflow-visible lg:border-r-0 lg:border-b-0"
      >
        {TABS.map(({ id, label, short, Icon }) => (
          <TabsTrigger
            key={id}
            value={id}
            aria-label={label}
            className="group-data-vertical/tabs:justify-center min-h-11 min-w-0 flex-col gap-1 whitespace-normal px-1 py-2 text-center text-[11px] leading-[1.1] break-words data-active:bg-accent-soft data-active:text-accent-strong data-active:shadow-none min-[420px]:min-w-[68px] lg:min-h-14 lg:w-full"
          >
            <Icon aria-hidden="true" />
            <span className="hidden max-w-full min-[420px]:block">{label}</span>
            <span className="max-w-full whitespace-nowrap min-[420px]:hidden">{short}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <div className="editor-scroll min-w-0 flex-1 p-4 lg:overflow-y-auto">
        {TABS.map(({ id, label }) => {
          const Panel = TAB_COMPONENTS[id];
          return (
            <TabsContent key={id} value={id}>
              <p className="mb-4 font-display text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                {label}
              </p>
              <Panel />
            </TabsContent>
          );
        })}
      </div>
    </Tabs>
  );
}
