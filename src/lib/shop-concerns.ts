import type { Product } from "@/lib/products";

export type ShopConcern = {
  slug: string;
  label: string;
  note: string;
  concernIds: string[];
  categories?: string[];
};

/** First-class aisles, matches the home concern row. */
export const SHOP_CONCERNS: ShopConcern[] = [
  {
    slug: "pores",
    label: "Pores",
    note: "Afternoon shine and congested pores. Heartleaf foam, then treat.",
    concernIds: ["large-pores", "texture"],
    categories: ["cleansers"],
  },
  {
    slug: "dark-spots",
    label: "Dark spots",
    note: "Marks makeup cannot even. Niacinamide and TXA, with daily SPF.",
    concernIds: ["dark-spots", "uneven-tone"],
    categories: ["serums"],
  },
  {
    slug: "dryness",
    label: "Dryness",
    note: "Tight after a wash. Seal water in. Cream, not another cleanser.",
    concernIds: ["dryness", "dehydration"],
    categories: ["moisturisers"],
  },
  {
    slug: "dullness",
    label: "Dullness",
    note: "Tired, not dirty. Peptides and first-step essences before acid.",
    concernIds: ["dullness"],
    categories: ["serums"],
  },
  {
    slug: "sensitive",
    label: "Sensitive",
    note: "Heat, sting, a face that says stop. Mugwort, then rest.",
    concernIds: ["sensitivity", "redness"],
    categories: ["masks"],
  },
  {
    slug: "sun",
    label: "Sun",
    note: "The step that keeps every other bottle honest. Wear it.",
    concernIds: [],
    categories: ["suncare"],
  },
  {
    slug: "colour",
    label: "Lip therapy",
    note: "Glossy stain and cream colour. Lips and cheeks, after SPF.",
    concernIds: ["dry-lips"],
    categories: ["lips"],
  },
  {
    slug: "fragrance",
    label: "Fragrances",
    note: "Dubai-house colognes, each shown inspired by the designer scent you already know.",
    concernIds: [],
    categories: ["fragrance"],
  },
];

/** Skin-only aisles for checkout follow-up. Fragrance is a shop aisle, not a skin concern. */
export const SKIN_SHOP_CONCERNS = SHOP_CONCERNS.filter((c) => c.slug !== "fragrance");

export function getShopConcern(slug: string | null | undefined) {
  if (!slug) return undefined;
  return SHOP_CONCERNS.find((c) => c.slug === slug);
}

export function productMatchesConcern(product: Product, slug: string): boolean {
  const aisle = getShopConcern(slug);
  if (!aisle) return true;
  if (aisle.categories?.includes(product.category)) return true;
  if (product.skinConcerns?.some((id) => aisle.concernIds.includes(id))) return true;
  return false;
}

export function concernIdsToAisleSlugs(ids: string[]): string[] {
  const slugs = new Set<string>();
  for (const aisle of SHOP_CONCERNS) {
    if (aisle.concernIds.some((id) => ids.includes(id))) slugs.add(aisle.slug);
    if (ids.includes(aisle.slug)) slugs.add(aisle.slug);
  }
  if (ids.some((id) => id.includes("sun") || id === "suncare")) slugs.add("sun");
  return [...slugs];
}
