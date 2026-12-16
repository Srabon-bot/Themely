"use client";

import { useState } from "react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import { inertPreviewClick, safePreviewHref } from "./safe-link";

/**
 * Hero with preset layouts (ADR-019):
 * - split: copy left / photo right (stacks photo-first on mobile)
 * - flipped: photo left / copy right on wide frames
 * - stacked: photo top, copy below, all widths
 * - centered: centered copy over secondary, wide photo strip below
 * The photo never sits under text, so contrast holds for any image.
 */
export function HeroSection() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const layout = config.style.heroLayout;
  const isCentered = layout === "centered";
  const isStacked = layout === "stacked";
  const isFlipped = layout === "flipped";
  const isSplitLike = layout === "split" || layout === "flipped";

  const [imageError, setImageError] = useState(false);
  const [prevSrc, setPrevSrc] = useState<string | null>(null);
  const imageSrc =
    config.hero.backgroundImageDataUrl ?? config.hero.backgroundImageUrl ?? null;

  if (imageSrc !== prevSrc) {
    setPrevSrc(imageSrc);
    setImageError(false);
  }

  const showImage = Boolean(imageSrc) && !imageError;

  const copyOrder = isCentered
    ? "order-1"
    : isStacked
      ? "order-2"
      : isFlipped
        ? "order-2 @min-[48rem]:order-2"
        : "order-2 @min-[48rem]:order-1";
  const imageOrder = isCentered
    ? "order-2"
    : isFlipped
      ? "order-1 @min-[48rem]:order-1"
      : isStacked
        ? "order-1"
        : "order-1 @min-[48rem]:order-2";
  const imageHeight = isSplitLike
    ? "h-52 @min-[48rem]:h-auto @min-[48rem]:min-h-80"
    : isStacked
      ? "h-64 @min-[48rem]:h-80"
      : "h-56 @min-[48rem]:h-80";

  return (
    <section
      data-preview-section="hero"
      className={
        isSplitLike ? "grid @min-[48rem]:grid-cols-[1.05fr_0.95fr]" : "grid"
      }
      style={{
        backgroundColor: "var(--store-secondary)",
        color: "var(--store-on-secondary)",
        fontFamily: `var(${font.bodyVar})`,
      }}
    >
      <div
        className={[
          "flex flex-col justify-center px-5 py-10 @min-[48rem]:px-10 @min-[48rem]:py-16",
          copyOrder,
          isCentered ? "items-center py-14 text-center @min-[48rem]:py-20" : "",
        ].join(" ")}
      >
        <h1
          className="max-w-[20ch] text-[32px] leading-[1.12] font-semibold text-balance @min-[48rem]:text-[44px] @min-[64rem]:text-[52px]"
          style={{
            fontFamily: `var(${font.headingVar})`,
            textTransform: "var(--store-heading-case)",
            letterSpacing: "var(--store-heading-tracking)",
          }}
        >
          {config.hero.heading.trim() || "Your headline"}
        </h1>
        {config.hero.subheading.trim() ? (
          <p
            className={`mt-4 max-w-[48ch] text-[15px] leading-[1.6] text-pretty @min-[48rem]:text-base ${
              isCentered ? "mx-auto" : ""
            }`}
          >
            {config.hero.subheading}
          </p>
        ) : null}
        {config.hero.buttonText.trim() ? (
          <div className="mt-6">
            <a
              href={safePreviewHref(config.hero.buttonUrl)}
              onClick={inertPreviewClick}
              tabIndex={-1}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-opacity duration-150 hover:opacity-90"
              style={{
                backgroundColor: "var(--store-primary)",
                color: "var(--store-on-primary)",
                borderRadius: "var(--store-button-radius)",
                textTransform: "var(--store-heading-case)",
              }}
            >
              {config.hero.buttonText}
            </a>
          </div>
        ) : null}
      </div>

      <div className={`relative ${imageOrder} ${imageHeight}`}>
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element -- user-supplied hero URL (ADR-013)
          <img
            src={imageSrc}
            alt=""
            onError={() => setImageError(true)}
            style={
              config.style.heroImageTreatment === "grayscale"
                ? { filter: "grayscale(1) contrast(1.06)" }
                : undefined
            }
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
