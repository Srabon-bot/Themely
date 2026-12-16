"use client";

import { PackageOpen } from "lucide-react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { getStoreFont } from "@/lib/theme/defaults";
import { resolveSelectedProducts } from "@/lib/theme/mock-products";
import { ProductCard } from "./ProductCard";

/**
 * Featured products: selection order preserved, count clamped to
 * min(productCount, selected) (docs/02-architecture.md). Grid
 * responds to the preview frame via container queries.
 */
export function FeaturedProducts() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const products = resolveSelectedProducts(
    config.featured.selectedProductIds,
  ).slice(0, config.featured.productCount);

  const densityPad =
    config.style.density === "airy"
      ? "py-14 @min-[48rem]:py-20"
      : config.style.density === "dense"
        ? "py-8 @min-[48rem]:py-10"
        : "py-10 @min-[48rem]:py-14";
  const gridGap =
    config.style.density === "airy"
      ? "gap-4 @min-[48rem]:gap-6"
      : config.style.density === "dense"
        ? "gap-2.5"
        : "gap-3 @min-[48rem]:gap-4";

  return (
    <section
      id="featured"
      data-preview-section="featured"
      className={`px-5 @min-[48rem]:px-10 ${densityPad}`}
      style={{ fontFamily: `var(${font.bodyVar})` }}
    >
      <div className="flex items-end gap-4">
        <div>
          <h2
            className="text-[26px] leading-[1.15] font-semibold @min-[48rem]:text-[32px]"
            style={{
              color: "var(--store-primary)",
              fontFamily: `var(${font.headingVar})`,
              textTransform: "var(--store-heading-case)",
              letterSpacing: "var(--store-heading-tracking)",
            }}
          >
            {config.featured.heading.trim() || "Featured products"}
          </h2>
          <span
            aria-hidden="true"
            className="mt-3 block h-1 w-12 rounded-full"
            style={{ backgroundColor: "var(--store-secondary)" }}
          />
        </div>
      </div>

      {products.length === 0 ? (
        <div
          className="mt-6 flex flex-col items-center rounded-card border border-dashed px-6 py-10 text-center"
          style={{ borderColor: "color-mix(in srgb, currentColor 22%, transparent)" }}
        >
          <PackageOpen
            aria-hidden="true"
            style={{ color: "color-mix(in srgb, currentColor 45%, transparent)" }}
            className="size-8"
          />
          <p className="mt-3 text-sm font-medium">No products to show yet</p>
          <p
            className="mt-1 max-w-[36ch] text-[13px] leading-relaxed"
            style={{ color: "color-mix(in srgb, currentColor 65%, transparent)" }}
          >
            Nothing is selected, or the display count is zero. Pick products
            in the Featured Products settings.
          </p>
        </div>
      ) : (
        <ul className={`mt-6 grid grid-cols-2 ${gridGap} @min-[48rem]:grid-cols-3 @min-[64rem]:grid-cols-4`}>
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                fontId={config.fontId}
                imageRatio={config.style.cardImageRatio}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
