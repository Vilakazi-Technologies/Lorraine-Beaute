import {
  products as seedProducts,
  collections,
  reviews,
  type Product,
  type Review,
  type Collection,
} from "@/lib/products";
import { mapKDropBatch } from "@/lib/kdropshipping/map-product";
import { fetchKDropProducts } from "@/lib/kdropshipping/client";
import {
  fetchRemoteSyncedCatalog,
  getSyncedProductsFromMemory,
  setSyncedProducts,
} from "@/lib/catalog-store";
import { applyHouseGallery } from "@/lib/campaign-gallery";
import { applyProductCopy } from "@/lib/product-copy";
import { isShippableBrand } from "@/lib/shippable-brands";
import { reviewCountForProduct } from "@/data/storefront-reviews";
import { FRAGRANCE_PRODUCTS } from "@/data/fragrances";

export type { Product, Review, Collection };

export { collections, reviews, SKIN_HERO, FRAGRANCE_HERO, DEMO_CATALOG_SOURCE } from "@/lib/products";

export {
  getReviewsForProduct,
  getUpsellProducts,
  getBestsellers,
  getProductsForSkinConcerns,
  getSkincareProducts,
  getFragranceProducts,
  getUpsellOnlyProducts,
  recentPurchases,
} from "@/lib/products";

let mergedCache: Product[] | null = null;
let mergedCacheAt = 0;
const CACHE_MS = 60_000;

function shopperFacing(product: Product): Product {
  const reviewCount = reviewCountForProduct(product.id, product.sku);
  const withCopy = applyProductCopy(product);
  return {
    ...withCopy,
    sourceUrl: undefined,
    reviewCount,
    rating: reviewCount > 0 ? withCopy.rating || 5 : 0,
  };
}

function withFragranceAisle(base: Product[]): Product[] {
  const seen = new Set(base.map((p) => p.sku));
  const aisle = FRAGRANCE_PRODUCTS.filter((p) => !seen.has(p.sku)).map(shopperFacing);
  return [...base, ...aisle];
}

/** Store catalog = listing SKUs we can ship, plus the house fragrance aisle. */
function activeCatalog(synced: Product[]): Product[] {
  const kbeauty = synced.filter((p) => isShippableBrand(p.brand)).map(shopperFacing);
  return withFragranceAisle(kbeauty);
}

export async function loadMergedCatalog(force = false): Promise<Product[]> {
  const now = Date.now();
  if (!force && mergedCache && now - mergedCacheAt < CACHE_MS) {
    return mergedCache;
  }

  let synced = getSyncedProductsFromMemory();
  const remote = await fetchRemoteSyncedCatalog();
  if (remote.length > 0) synced = remote;

  if (process.env.K_DROPSHIPPING_API_URL && process.env.K_DROPSHIPPING_API_KEY) {
    const apiItems = await fetchKDropProducts();
    if (apiItems.length > 0) {
      synced = mapKDropBatch(apiItems);
      setSyncedProducts(synced);
    }
  }

  mergedCache = applyHouseGallery(activeCatalog(synced));
  mergedCacheAt = now;
  return mergedCache;
}

export function getMergedCatalogSync(): Product[] {
  if (mergedCache) return mergedCache;
  return applyHouseGallery(activeCatalog(getSyncedProductsFromMemory()));
}

export async function applySyncedProducts(products: Product[]) {
  setSyncedProducts(products);
  mergedCache = applyHouseGallery(activeCatalog(products));
  mergedCacheAt = Date.now();
}

export function getProductBySlug(slug: string, list?: Product[]) {
  const catalog = list ?? getMergedCatalogSync();
  return catalog.find((p) => p.slug === slug);
}

export function getProductById(id: string, list?: Product[]) {
  const catalog = list ?? getMergedCatalogSync();
  return catalog.find((p) => p.id === id);
}

export function getProductsByCategory(category: string, list?: Product[]) {
  const catalog = list ?? getMergedCatalogSync();
  return catalog.filter((p) => p.category === category);
}

export const products = seedProducts;
