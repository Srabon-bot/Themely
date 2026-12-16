"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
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

const DEVICES: { id: DeviceMode; label: string; Icon: typeof Monitor }[] = [
  { id: "desktop", label: "Desktop", Icon: Monitor },
  { id: "tablet", label: "Tablet", Icon: Tablet },
  { id: "mobile", label: "Mobile", Icon: Smartphone },
];

/**
 * Editor shell: top bar + 380px settings panel (icon rail) +
 * preview canvas whose frame morphs per device mode via the
 * .device-frame CSS transition (320ms ease-in-out; instant under
 * prefers-reduced-motion, globals.css). The device switch lives
 * on the canvas (its natural home, F34); below lg the canvas
 * sticks to the viewport bottom so edits are never blind (F3).
 */
export function ThemeEditor() {
  const [device, setDevice] = useState<DeviceMode>("desktop");
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameWidth, setFrameWidth] = useState<number | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setFrameWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ThemeProvider>
      <div className="flex min-h-dvh flex-col bg-app lg:fixed lg:inset-0 lg:overflow-hidden">
        <TopBar />
        <div className="flex flex-1 flex-col lg:min-h-0 lg:flex-row">
          <SettingsPanel />
          <section
            aria-label={`Storefront preview (${device} frame)`}
            className="sticky bottom-0 z-20 flex min-w-0 flex-1 flex-col bg-canvas p-4 shadow-[0_-8px_24px_rgb(10_10_10/0.08)] sm:p-6 lg:static lg:min-h-0 lg:shadow-none"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Preview device"
                className="inline-flex rounded-full bg-surface p-1 shadow-panel"
              >
                {DEVICES.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={device === id}
                    aria-label={label}
                    onClick={() => setDevice(id)}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:px-3",
                      device === id
                        ? "bg-surface text-ink shadow-panel"
                        : "text-ink-secondary hover:text-ink",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-4" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <p className="ml-auto hidden text-xs text-ink-muted min-[480px]:block">
                Select a section in the preview to edit it.
              </p>
            </div>
            <div
              ref={frameRef}
              className={cn(
                "device-frame mx-auto h-[34dvh] w-full max-w-full overflow-hidden bg-surface shadow-frame sm:h-[38dvh] lg:h-auto lg:min-h-0 lg:flex-1",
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
              {`${device === "desktop" ? "Desktop" : device === "tablet" ? "Tablet" : "Mobile"} frame: ${
                frameWidth !== null ? `${frameWidth}px` : "fluid"
              }`}
            </p>
          </section>
        </div>
      </div>
    </ThemeProvider>
  );
}
