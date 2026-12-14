"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { formatBdt, MOCK_PRODUCTS } from "@/lib/theme/mock-products";
import type { Product } from "@/lib/theme/types";
import { cn } from "cn";

export interface ProductPickerFieldProps {
  selectedIds: string[];
  onChange: (nextIds: string[]) => void;
}

function ProductRow({
  product,
  selected,
  onToggle,
}: {
  product: Product;
  selected: boolean;
  onToggle: (checked: boolean) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const checkboxId = `product-${product.id}`;

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-control border px-2.5 py-2 transition-colors duration-150",
        selected
          ? "border-accent bg-accent-soft/70"
          : "border-border bg-surface hover:bg-surface-subtle",
      )}
    >
      <Checkbox
        id={checkboxId}
        checked={selected}
        onCheckedChange={(checked) => onToggle(checked === true)}
        aria-label={`Show ${product.name}`}
      />
      {imageError ? (
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center rounded-control border border-border bg-surface-subtle font-display text-sm font-medium text-ink-secondary"
        >
          {product.name.charAt(0)}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- mock catalogue remote URL with designed fallback (ADR-013)
        <img
          src={product.imageUrl}
          alt=""
          loading="lazy"
          onError={() => setImageError(true)}
          className="size-10 shrink-0 rounded-control border border-border object-cover"
        />
      )}
      <label
        htmlFor={checkboxId}
        className="min-w-0 flex-1 cursor-pointer"
      >
        <span className="block truncate text-[13px] font-medium text-ink">
          {product.name}
        </span>
        <span className="block text-xs text-ink-muted">
          {product.category}
          {product.tag ? ` · ${product.tag}` : ""}
        </span>
      </label>
      <span className="shrink-0 font-mono text-[13px] text-ink tabular-nums">
        {formatBdt(product.price)}
      </span>
    </div>
  );
}

/** Tick-to-select product list (selection order = display order). */
export function ProductPickerField({ selectedIds, onChange }: ProductPickerFieldProps) {
  function toggle(id: string, checked: boolean) {
    onChange(
      checked
        ? [...selectedIds, id]
        : selectedIds.filter((selected) => selected !== id),
    );
  }

  return (
    <div className="flex flex-col gap-2" role="group" aria-label="Products">
      {MOCK_PRODUCTS.map((product) => (
        <ProductRow
          key={product.id}
          product={product}
          selected={selectedIds.includes(product.id)}
          onToggle={(checked) => toggle(product.id, checked)}
        />
      ))}
    </div>
  );
}
