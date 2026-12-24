/**
 * Append a K-Dropshipping listings CSV onto src/data/synced-catalog.json
 * without replacing SKUs already on the store.
 *
 * Usage: npx tsx scripts/merge-listings.ts [path-to.csv]
 */
import { readFileSync, writeFileSync } from "fs";
import path from "path";
import { listingsCsvToProducts } from "../src/lib/kdropshipping/parse-listings-csv";
import type { Product } from "../src/lib/products";

const csvPath =
  process.argv[2] ??
  path.join(process.env.USERPROFILE ?? "", "Downloads", "listings_LT-261127-0725_e28c3322.csv");

const catalogPath = path.join(process.cwd(), "src", "data", "synced-catalog.json");
const catalog = JSON.parse(readFileSync(catalogPath, "utf-8")) as {
  updatedAt: string;
  source: string;
  products: Product[];
};

const incoming = listingsCsvToProducts(readFileSync(csvPath, "utf-8"));
const existingSkus = new Set(catalog.products.map((p) => p.sku));
const added: Product[] = [];

for (const product of incoming) {
  if (existingSkus.has(product.sku)) continue;
  added.push({
    ...product,
    badge: "New",
    supplier: "k-beauty",
  });
  existingSkus.add(product.sku);
}

catalog.products = [...catalog.products, ...added];
catalog.updatedAt = new Date().toISOString();
catalog.source = `${catalog.source}; + ${path.basename(csvPath)} (append)`;

writeFileSync(catalogPath, JSON.stringify(catalog, null, 2), "utf-8");
console.log(`Kept ${catalog.products.length - added.length} existing SKUs`);
console.log(`Added ${added.length} new SKUs from ${path.basename(csvPath)}`);
added.forEach((p) => console.log(`  + ${p.sku}  ${p.brand}  ${p.name}  [${p.category}]`));
