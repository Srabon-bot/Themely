"use client";

import { useState } from "react";
import { getStoreFont } from "@/lib/theme/defaults";
import { formatBdt } from "@/lib/theme/mock-products";
import type { Product, ThemeConfig } from "@/lib/theme/types";

/**
 * Product card (Slice 5): photo with designed fallback tile,
 * tag badge, ৳ pricing with tabular figures.
 */
export function ProductCard({
  product,
  fontId,
}: {
  product: Product;
  fontId: ThemeConfig["fontId"];
}) {
  const font = getStoreFont(fontId);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group/card overflow-hidden rounded-card border border-black/8 bg-white shadow-[0_2px_10px_rgb(10_10_10/0.04)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-panel motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-subtle">
        {imageError ? (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--store-secondary) 38%, #ffffff)",
              color: "var(--store-primary)",
              fontFamily: `var(${font.headingVar})`,
            }}
          >
            <span className="text-3xl font-semibold">
              {product.name.trim().charAt(0)}
            </span>
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- mock catalogue remote URL with fallback (ADR-013)
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
          />
        )}
        {product.tag ? (
          <span
            className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            style={{
              backgroundColor: "var(--store-primary)",
              color: "var(--store-on-primary)",
            }}
          >
            {product.tag}
          </span>
        ) : null}
      </div>
      <div className="p-3.5">
        <p className="text-xs text-[#141414]/55">{product.category}</p>
        <h3 className="mt-1 line-clamp-2 min-h-10 text-sm leading-snug font-medium">
          {product.name}
        </h3>
        <p className="mt-2 flex items-baseline gap-2">
          <span
            className="text-[15px] font-semibold tabular-nums"
            style={{ color: "var(--store-primary)" }}
          >
            {formatBdt(product.price)}
          </span>
          {product.compareAtPrice ? (
            <span className="text-xs text-[#141414]/50 tabular-nums line-through">
              {formatBdt(product.compareAtPrice)}
            </span>
          ) : null}
        </p>
      </div>
    </article>
  );
}
