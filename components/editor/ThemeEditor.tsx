"use client";

import { useState } from "react";
import { StorefrontPreview } from "@/components/preview/StorefrontPreview";
import { cn } from "cn";
import { SettingsPanel } from "./SettingsPanel";
import { ThemeProvider } from "./ThemeProvider";
import { TopBar, type DeviceMode } from "./TopBar";

const DEVICE_WIDTHS: Record<DeviceMode, string> = {
  desktop: "100%",
  tablet: "768px",
  mobile: "390px",
};

const DEVICE_RADIUS: Record<DeviceMode, string> = {
  desktop: "rounded-frame",
  tablet: "rounded-frame-tablet",
  mobile: "rounded-frame-mobile",
};

/**
 * Editor shell: top bar + 380px settings panel (icon rail) +
 * preview canvas whose frame morphs per device mode via the
 * .device-frame CSS transition (320ms ease-in-out; instant under
 * prefers-reduced-motion, globals.css).
 */
export function ThemeEditor() {
  const [device, setDevice] = useState<DeviceMode>("desktop");

  return (
    <ThemeProvider>
      <div className="flex min-h-dvh flex-col bg-app lg:h-dvh lg:overflow-hidden">
        <TopBar device={device} onDeviceChange={setDevice} />
        <div className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
          <SettingsPanel />
          <section
            aria-label={`Storefront preview (${device} frame)`}
            className="flex min-w-0 flex-1 flex-col bg-canvas p-4 sm:p-6 lg:min-h-0"
          >
            <div
              className={cn(
                "device-frame mx-auto h-[70dvh] w-full max-w-full overflow-hidden bg-surface shadow-frame lg:h-auto lg:min-h-0 lg:flex-1",
                DEVICE_RADIUS[device],
              )}
              style={{ width: DEVICE_WIDTHS[device] }}
            >
              <StorefrontPreview />
            </div>
            <p
              aria-hidden="true"
              className="mt-2 shrink-0 text-center text-xs text-ink-muted tabular-nums"
            >
              {device === "desktop"
                ? "Desktop frame · fluid width"
                : `${device === "tablet" ? "Tablet" : "Mobile"} frame · ${DEVICE_WIDTHS[device]}`}
            </p>
          </section>
        </div>
      </div>
    </ThemeProvider>
  );
}
