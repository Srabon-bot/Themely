import type { Product } from "./types";

/**
 * Predefined product list for the Featured Products picker
 * (requirements.md §B). Fictional Bangladeshi handloom + tea
 * catalogue matching the sample storefront brand. Prices in BDT.
 * Images are remote URLs; the preview renders a designed fallback
 * tile if one fails to load (ADR-013).
 */

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "jamdani-three-piece",
    name: "Jamdani three-piece, indigo",
    category: "Handloom",
    price: 3450,
    compareAtPrice: 4200,
    tag: "Bestseller",
    imageUrl:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "khadi-stole",
    name: "Khadi stole, terracotta",
    category: "Handloom",
    price: 950,
    tag: "New",
    imageUrl:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "handloom-panjabi",
    name: "Handloom cotton panjabi, ivory",
    category: "Handloom",
    price: 1850,
    imageUrl:
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "assam-silk-saree",
    name: "Assam silk saree, crimson",
    category: "Handloom",
    price: 6850,
    compareAtPrice: 7900,
    imageUrl:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "nakshikantha-throw",
    name: "Nakshikantha throw, mustard",
    category: "Home",
    price: 2250,
    imageUrl:
      "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "sylhet-green-tea",
    name: "Sylhet green tea, 250g",
    category: "Tea",
    price: 420,
    tag: "Bestseller",
    imageUrl:
      "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "premium-ctc-tea",
    name: "Premium CTC tea, 500g",
    category: "Tea",
    price: 380,
    compareAtPrice: 460,
    imageUrl:
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=900&auto=format&fit=crop",
  },
  {
    id: "herbal-tulsi-tea",
    name: "Herbal tulsi tea, 100g",
    category: "Tea",
    price: 260,
    tag: "New",
    imageUrl:
      "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=900&auto=format&fit=crop",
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
