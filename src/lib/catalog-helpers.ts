import type { Product } from "@/lib/products";
import { getUpsellProducts as getUpsellFromSeed } from "@/lib/products";
import { reviewsForProduct } from "@/data/storefront-reviews";

export function getUpsellProducts(product: Product, catalog: Product[]) {
  if (!product.upsellIds?.length) {
    return catalog
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 3);
  }
  const fromCatalog = product.upsellIds
    .map((id) => catalog.find((p) => p.id === id))
    .filter(Boolean) as Product[];
  if (fromCatalog.length > 0) return fromCatalog;
  return getUpsellFromSeed(product).filter(Boolean);
}

export function getReviewsForProduct(productId: string, sku?: string) {
  return reviewsForProduct(productId, sku);
}

export function resolveProductBySlug(slug: string, catalog: Product[]) {
  return catalog.find((p) => p.slug === slug);
}

export function resolveProductById(id: string, catalog: Product[]) {
  return catalog.find((p) => p.id === id);
}
