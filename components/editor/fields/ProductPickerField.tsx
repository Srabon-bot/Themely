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
  orderIndex,
  onToggle,
}: {
  product: Product;
  selected: boolean;
  /** 0-based position in display order when selected, else -1. */
  orderIndex: number;
  onToggle: (checked: boolean) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const checkboxId = `product-${product.id}`;

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-control border px-2.5 py-2 transition-colors duration-150",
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
      {selected ? (
        <span
          aria-hidden="true"
          className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[11px] font-semibold text-white tabular-nums"
        >
          {orderIndex + 1}
        </span>
      ) : null}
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
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="rounded-control border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
          onClick={() => onChange(MOCK_PRODUCTS.map((p) => p.id))}
        >
          Select all
        </button>
        <button
          type="button"
          className="rounded-control border border-border bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
          onClick={() => onChange([])}
        >
          Clear
        </button>
        <span className="text-xs text-ink-muted tabular-nums">
          {selectedIds.length} selected
        </span>
      </div>
      {MOCK_PRODUCTS.map((product) => (
        <ProductRow
          key={product.id}
          product={product}
          selected={selectedIds.includes(product.id)}
          orderIndex={selectedIds.indexOf(product.id)}
          onToggle={(checked) => toggle(product.id, checked)}
        />
      ))}
    </div>
  );
}
