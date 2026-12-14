"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import { inertPreviewClick, safePreviewHref } from "./safe-link";

/**
 * Hero: split editorial layout — copy on the secondary color,
 * photo beside it (stacks in narrow frames). The image never sits
 * under text, so contrast holds for any user-supplied photo.
 */
export function HeroSection() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const [imageError, setImageError] = useState(false);
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const imageSrc =
    config.hero.backgroundImageDataUrl ?? config.hero.backgroundImageUrl ?? null;

  if (imageSrc !== prevSrc) {
    setPrevSrc(imageSrc);
    setImageError(false);
  }

  const showImage = Boolean(imageSrc) && !imageError;

  return (
    <section
      data-preview-section="hero"
      className="grid @min-[48rem]:grid-cols-[1.05fr_0.95fr]"
      style={{
        backgroundColor: "var(--store-secondary)",
        color: "var(--store-on-secondary)",
        fontFamily: `var(${font.bodyVar})`,
      }}
    >
      <div className="order-2 flex flex-col justify-center px-5 py-10 @min-[48rem]:order-1 @min-[48rem]:px-10 @min-[48rem]:py-16">
        <h1
          className="max-w-[16ch] text-[32px] leading-[1.12] font-semibold text-balance @min-[48rem]:text-[44px] @min-[64rem]:text-[52px]"
          style={{ fontFamily: `var(${font.headingVar})` }}
        >
          {config.hero.heading}
        </h1>
        <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.6] text-pretty @min-[48rem]:text-base">
          {config.hero.subheading}
        </p>
        <div className="mt-6">
          <a
            href={safePreviewHref(config.hero.buttonUrl)}
            onClick={inertPreviewClick}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: "var(--store-primary)",
              color: "var(--store-on-primary)",
            }}
          >
            {config.hero.buttonText}
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>

      <div className="relative order-1 h-52 @min-[48rem]:order-2 @min-[48rem]:h-auto @min-[48rem]:min-h-80">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element -- user-supplied hero URL (ADR-013)
          <img
            src={imageSrc}
            alt=""
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--store-primary) 72%, #141414)",
              color: "var(--store-on-primary)",
            }}
          >
            <span
              className="text-6xl leading-none font-semibold"
              style={{ fontFamily: `var(${font.headingVar})` }}
            >
              {config.storeName.trim().charAt(0)}
            </span>
            <span className="text-sm font-medium">
              {config.storeName}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
