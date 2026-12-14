"use client";

import type { CSSProperties } from "react";
import { useTheme } from "@/components/editor/ThemeProvider";
import { readableTextColor } from "@/lib/theme/color";
import { getStoreFont } from "@/lib/theme/defaults";
import {
  formatBdt,
  resolveSelectedProducts,
} from "@/lib/theme/mock-products";

/**
 * Shell preview (Slice 3): scoped store variables on the wrapper
 * (ADR-007), fixed frame order (announcement → header → movable
 * hero/featured → footer, ADR-010), disabled sections absent.
 * Polished section designs land in Phase 4 Slice 5.
 */
export function StorefrontPreview() {
  const { config } = useTheme();
  const font = getStoreFont(config.fontId);
  const onPrimary = readableTextColor(config.colors.primary);
  const onSecondary = readableTextColor(config.colors.secondary);
  const products = resolveSelectedProducts(
    config.featured.selectedProductIds,
  ).slice(0, config.featured.productCount);

  const vars = {
    "--store-primary": config.colors.primary,
    "--store-secondary": config.colors.secondary,
    "--store-on-primary": onPrimary,
    "--store-on-secondary": onSecondary,
  } as CSSProperties;

  const heroImage =
    config.hero.backgroundImageDataUrl ?? config.hero.backgroundImageUrl;
  const logoImage = config.header.logoDataUrl ?? config.header.logoUrl;

  return (
    <div
      style={vars}
      className="editor-scroll h-full overflow-y-auto bg-[#fffbf4] text-[#141414]"
    >
      <div
        style={{
          backgroundColor: "var(--store-secondary)",
          color: "var(--store-on-secondary)",
          fontFamily: `var(${font.bodyVar})`,
        }}
        className="px-4 py-2 text-center text-[13px]"
        hidden={!config.announcement.enabled}
      >
        {config.announcement.text}
      </div>

      <header
        className="flex items-center justify-between gap-4 border-b border-black/5 px-5 py-4"
        style={{ fontFamily: `var(${font.bodyVar})` }}
      >
        <p
          className="flex items-center gap-2 text-lg font-semibold"
          style={{
            color: "var(--store-primary)",
            fontFamily: `var(${font.headingVar})`,
          }}
        >
          {logoImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- user-supplied URL, arbitrary host (ADR-013)
            <img src={logoImage} alt="" className="h-8 w-auto rounded-control object-contain" />
          ) : null}
          {config.storeName}
        </p>
        <nav className="hidden gap-4 text-[13px] sm:flex">
          {config.header.navItems.map((item) => (
            <span key={item.id}>{item.label}</span>
          ))}
        </nav>
      </header>

      <main>
        {config.sectionOrder.map((section) =>
          section === "hero" ? (
            <section
              key="hero"
              hidden={!config.hero.enabled}
              className="relative overflow-hidden px-5 py-12 text-center"
              style={{
                backgroundColor: "var(--store-secondary)",
                color: "var(--store-on-secondary)",
                fontFamily: `var(${font.bodyVar})`,
              }}
            >
              {heroImage ? (
                // eslint-disable-next-line @next/next/no-img-element -- user-supplied URL, arbitrary host (ADR-013)
                <img
                  aria-hidden="true"
                  src={heroImage}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-35"
                />
              ) : null}
              <div className="relative">
                <h1
                  className="mx-auto max-w-[20ch] text-3xl font-semibold text-balance"
                  style={{
                    fontFamily: `var(${font.headingVar})`,
                  }}
                >
                  {config.hero.heading}
                </h1>
                <p className="mx-auto mt-3 max-w-[52ch] text-sm text-pretty">
                  {config.hero.subheading}
                </p>
                <span
                  className="mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold"
                  style={{
                    backgroundColor: "var(--store-primary)",
                    color: "var(--store-on-primary)",
                  }}
                >
                  {config.hero.buttonText}
                </span>
              </div>
            </section>
          ) : (
            <section
              key="featured"
              hidden={!config.featured.enabled}
              className="px-5 py-8"
              style={{ fontFamily: `var(${font.bodyVar})` }}
            >
              <h2
                className="text-xl font-semibold"
                style={{
                  color: "var(--store-primary)",
                  fontFamily: `var(${font.headingVar})`,
                }}
              >
                {config.featured.heading}
              </h2>
              {products.length === 0 ? (
                <p className="mt-3 text-sm text-ink-secondary">
                  No products selected yet.
                </p>
              ) : (
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="rounded-card border border-black/10 bg-white p-3"
                    >
                      <p className="text-sm font-medium">{product.name}</p>
                      <p
                        className="mt-1 text-sm font-semibold tabular-nums"
                        style={{ color: "var(--store-primary)" }}
                      >
                        {formatBdt(product.price)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ),
        )}
      </main>

      <footer
        className="border-t border-black/5 px-5 py-6 text-sm"
        style={{ fontFamily: `var(${font.bodyVar})` }}
      >
        <p className="max-w-[52ch]">{config.footer.description}</p>
        <p className="mt-3 text-xs text-ink-secondary">
          {config.footer.copyrightText}
        </p>
      </footer>
    </div>
  );
}
