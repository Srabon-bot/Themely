import type { Product } from "./types";

/**
 * Predefined product list for the Featured Products picker
 * (requirements.md §B). Fictional demo store "Vestia" — a clothing
 * & accessories brand (rebranded from the earlier handloom/tea
 * concept so preset hero photos and catalogue share one world).
 * Prices in BDT (৳). Images are remote URLs, each visually
 * verified at selection time; the preview renders a designed
 * fallback tile if one ever fails to load (ADR-013).
 */

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "essential-crew-tees",
    name: "Essential crew-neck tees, 3-pack",
    category: "Clothing",
    price: 1450,
    compareAtPrice: 1800,
    tag: "Bestseller",
    imageUrl:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "tailored-straight-jeans",
    name: "Tailored straight jeans",
    category: "Clothing",
    price: 2450,
    imageUrl:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "summer-floral-dress",
    name: "Summer floral wrap dress",
    category: "Clothing",
    price: 2890,
    tag: "New",
    imageUrl:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "sleeveless-tailored-jumpsuit",
    name: "Sleeveless tailored jumpsuit",
    category: "Clothing",
    price: 3250,
    imageUrl:
      "https://images.unsplash.com/photo-1495385794356-15371f348c31?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "canvas-backpack",
    name: "Canvas everyday backpack",
    category: "Accessories",
    price: 2750,
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "round-sunglasses",
    name: "Round-frame sunglasses",
    category: "Accessories",
    price: 1250,
    tag: "New",
    imageUrl:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "chronograph-watch",
    name: "Chronograph leather-strap watch",
    category: "Accessories",
    price: 4900,
    compareAtPrice: 5900,
    imageUrl:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "structured-top-handle-bag",
    name: "Structured top-handle bag",
    category: "Accessories",
    price: 2150,
    tag: "Bestseller",
    imageUrl:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=900&auto=format&fit=crop",
  },
];

export const MOCK_PRODUCT_IDS: string[] = MOCK_PRODUCTS.map((p) => p.id);

export function getProductById(id: string): Product | undefined {
  return MOCK_PRODUCTS.find((product) => product.id === id);
}

/** Resolve selected ids to products, in selection order, skipping stale ids. */
export function resolveSelectedProducts(
  selectedProductIds: string[],
): Product[] {
  const products: Product[] = [];
  for (const id of selectedProductIds) {
    const product = getProductById(id);
    if (product) products.push(product);
  }
  return products;
}

/** ৳ with lakh grouping (en-IN), no decimals: ৳2,34,850. */
export function formatBdt(amount: number): string {
  return `৳${Math.round(amount).toLocaleString("en-IN")}`;
}
