import type { Product } from "@/lib/products";
import catalog from "./fragrance-catalog.json";

const PLACEHOLDER = "/brand/lorraine-mark.png";

function withImage(url?: string | null) {
  return url && url.length > 8 ? url : PLACEHOLDER;
}

function normalize(product: Product): Product {
  const image = withImage(product.image);
  const fragrance = product.fragrance
    ? {
        ...product.fragrance,
        inspiredByImage: withImage(product.fragrance.inspiredByImage),
      }
    : product.fragrance;
  return {
    ...product,
    image,
    images: [image, ...(product.images ?? []).filter((u) => u && u !== image)].slice(0, 4),
    fragrance,
    supplier: "fragrance",
    category: "fragrance",
  };
}

/** Full Dupe Archive clone aisle. We sell the clone; designer names are inspired-by only. */
export const FRAGRANCE_PRODUCTS: Product[] = (catalog.products as Product[]).map(normalize);
