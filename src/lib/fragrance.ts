import type { Product } from "@/lib/products";

export function isFragranceProduct(
  product: Pick<Product, "category" | "fragrance" | "supplier">
): boolean {
  return Boolean(product.fragrance) && product.category === "fragrance";
}

export function fragranceInspiredLine(product: Product): string | null {
  if (!product.fragrance) return null;
  return `Inspired by ${product.fragrance.inspiredByHouse} ${product.fragrance.inspiredBy}`;
}

export const FRAGRANCE_LEGAL =
  "Designer names appear only so you know what scent to expect. You are buying the Dubai house bottle. Not affiliated with Dior, Creed, or any original trademark holder.";
