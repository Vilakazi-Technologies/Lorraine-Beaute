/**
 * Import the Dec-22 supplier batch + reprice the whole catalogue to a flat 20% markup.
 *
 *   Retail = Supplier x 1.20
 *   - verified supplier price available  -> basis = supplier ZAR cost
 *   - existing product, no supplier price -> basis = current catalogue price
 *   - new product, no supplier price      -> basis = estimatePriceZAR(name)
 *
 * Usage: npx tsx scripts/import-dec22.ts
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import path from "path";
import {
  parseListingsCsv,
  listingRowToPayload,
  estimatePriceZAR,
} from "../src/lib/kdropshipping/parse-listings-csv";
import { mapKDropBatch } from "../src/lib/kdropshipping/map-product";
import { compareAtFromSell } from "../src/lib/retail-price";

const ROOT = process.cwd();
const DL = path.join(process.env.USERPROFILE ?? "", "Downloads");
const TMP = "C:/Users/ayand/AppData/Local/Temp/opencode/";
const MARKUP = 1.2;

type Row = ReturnType<typeof parseListingsCsv>[number];
type SupplierRecord = {
  sku: string;
  name?: string;
  variants?: number;
  price?: number | null;
  currency?: string;
  zarCost?: number | null;
  priceSource?: string;
  sourceUrl?: string;
  verifiedPrice?: boolean;
  image?: string | null;
  images?: string[];
  verifiedImage?: boolean;
  imageSource?: string;
  priceMatch?: string;
};
type Product = Record<string, any> & { sku: string; price: number };

/* ------------------------------------------------------------------ 1. rows */

const csvFiles = readdirSync(DL).filter((f) => /^listings_.*\.csv$/i.test(f)).sort();
const rows = new Map<string, Row & { file: string }>();
let rawRows = 0;
for (const f of csvFiles) {
  const text = readFileSync(path.join(DL, f), "utf-8").replace(/^\uFEFF/, "");
  for (const r of parseListingsCsv(text)) {
    rawRows++;
    if (!rows.has(r.sku)) rows.set(r.sku, { ...r, file: f }); // first-SKU wins
  }
}
console.log(`CSVs: ${csvFiles.length} | rows read: ${rawRows} | unique SKUs: ${rows.size}`);

/* ------------------------------------------------------- 2. supplier prices */

const supplier: Record<string, SupplierRecord> = JSON.parse(
  readFileSync(path.join(TMP, "supplier-final.json"), "utf-8")
);
const recFor = (sku: string) => supplier[sku];

/* ----------------------------------------------------------- 3. catalogue */

const catPath = path.join(ROOT, "src", "data", "synced-catalog.json");
const cat = JSON.parse(readFileSync(catPath, "utf-8")) as {
  updatedAt: string;
  source: string;
  products: Product[];
};
const existingBySku = new Map<string, Product>(cat.products.map((p) => [p.sku, p]));
console.log(`existing catalogue: ${cat.products.length}`);

/* ------------------------------------------------------------- 4. helpers */

const CATEGORY_LABEL: Record<string, string> = {
  serums: "serum",
  cleansers: "cleanser",
  moisturisers: "moisturiser",
  suncare: "sun care",
  masks: "mask",
  toners: "toner",
  lips: "lip product",
  tools: "beauty tool",
  fragrance: "fragrance",
};

/** Only facts already present in the product name / derived fields - no claims. */
function buildDescriptions(name: string, brand: string, category: string) {
  const label = CATEGORY_LABEL[category] ?? "skincare product";
  const size = name.match(/\b\d+(?:[.,]\d+)?\s?(?:ml|mL|g|ea|pcs?|sheets?|pads?|count|patches)\b/)?.[0];
  return {
    description: `${name}. ${brand} ${label} from the Lorraine Beauté Korean edit.`,
    longDescription: `${name} — ${brand} ${label}${size ? `, ${size}` : ""}. Part of the Lorraine Beauté Korean edit.`,
  };
}

/** Basis in ZAR for the 20% rule. */
function basisFor(sku: string, displayName: string, variants: number, currentPrice?: number): number {
  const rec = recFor(sku);
  const zar = typeof rec?.zarCost === "number" && rec.zarCost > 0 ? rec.zarCost : 0;
  if (zar > 0) return zar;
  if (typeof currentPrice === "number" && currentPrice > 0) return currentPrice;
  return estimatePriceZAR(displayName, variants || 1);
}

function forceVerifiedImage(p: Product, rec?: SupplierRecord) {
  const primary = rec?.image;
  if (!primary) return;
  const rest = [...(rec?.images ?? []), ...(p.images ?? [])].filter(
    (u: string, i: number, a: string[]) => typeof u === "string" && u.length > 0 && u !== primary && a.indexOf(u) === i
  );
  p.image = primary;
  p.images = [primary, ...rest];
}

/* ------------------------------------------------------ 5. UPDATE existing */

let updated = 0;
const updatedSkus: string[] = [];
for (const p of cat.products) {
  const row = rows.get(p.sku);
  const rec = recFor(p.sku);
  const basis = basisFor(p.sku, p.name, row?.variantCount ?? 1, p.price);
  const newPrice = Math.round(basis * MARKUP);
  const changed = newPrice !== p.price;
  p.price = newPrice;
  const cmp = compareAtFromSell(newPrice);
  p.compareAtPrice = cmp > newPrice ? cmp : undefined;
  if (rec?.verifiedImage && rec.image && rec.image !== p.image) forceVerifiedImage(p, rec);
  if (changed) updated++;
  updatedSkus.push(p.sku);
}

/* ---------------------------------------------------------- 6. NEW imports */

const newRows: (Row & { file: string })[] = [];
for (const [sku, row] of rows) if (!existingBySku.has(sku)) newRows.push(row);

const payloads = newRows.map((row) => {
  const rec = recFor(row.sku);
  const payload = listingRowToPayload(row, rec?.image ?? undefined);
  const basis = basisFor(row.sku, payload.name ?? row.name, row.variantCount);
  payload.cost = basis; // ZAR basis -> toClientZarPrice applies COST_MARKUP
  payload.currency = "ZAR";
  payload.price = basis;
  payload.selling_price = undefined;
  payload.compare_at_price = undefined; // -> compareAtFromSell(price)
  return payload;
});

const mapped = mapKDropBatch(payloads);
const newProducts: Product[] = [];
let skipped = 0;
for (const p of mapped as Product[]) {
  const rec = recFor(p.sku);
  const row = rows.get(p.sku)!;
  const basis = basisFor(p.sku, p.name, row.variantCount);
  const newPrice = Math.round(basis * MARKUP);
  p.price = newPrice;
  const cmp = compareAtFromSell(newPrice);
  p.compareAtPrice = cmp > newPrice ? cmp : undefined;
  forceVerifiedImage(p, rec);
  const d = buildDescriptions(p.name, p.brand ?? "K-Beauty", p.category);
  p.description = d.description;
  p.longDescription = d.longDescription;
  newProducts.push(p);
}
skipped = newRows.length - newProducts.length;

console.log(`new rows: ${newRows.length} | mapped: ${newProducts.length} | skipped: ${skipped}`);

/* ------------------------------------------------------------ 7. write out */

cat.products = [...cat.products, ...newProducts];
cat.updatedAt = new Date().toISOString();
cat.source =
  `listings_LT-261007-4816 + listings_LT-261030-7244 + listings_LT-261127-0725 + ` +
  `listings_LT-261222-6837..6854 (21 CSVs, 284 unique SKUs); ` +
  `prices = supplier cost x 1.20 flat markup (unverified: current/estimated price x 1.20)`;
writeFileSync(catPath, JSON.stringify(cat, null, 2), "utf-8");

/* ------------------------------------------------- 8. supplier cost sidecar */

const costProducts: Record<string, unknown> = {};
for (const [sku, rec] of Object.entries(supplier)) {
  if (typeof rec.price !== "number" || rec.price <= 0) continue;
  costProducts[sku] = {
    name: rec.name,
    supplierPrice: rec.price,
    currency: rec.currency ?? "USD",
    zarCost: rec.zarCost,
    source: rec.priceSource,
    sourceUrl: rec.sourceUrl,
    verified: rec.verifiedPrice === true,
    match: rec.priceMatch,
  };
}

/* ------------------------------------------------------- 9. reprice fragrance */

const fragPath = path.join(ROOT, "src", "data", "fragrance-catalog.json");
const frag = JSON.parse(readFileSync(fragPath, "utf-8"));
const fragranceBase: Record<string, number> = {};
for (const p of frag.products) {
  fragranceBase[p.slug] = p.price;
  p.price = Math.round(p.price * MARKUP);
  if (typeof p.compareAtPrice === "number" && p.compareAtPrice > 0) {
    p.compareAtPrice = Math.round(p.compareAtPrice * MARKUP);
  }
}
frag.updatedAt = new Date().toISOString().slice(0, 10);
frag.priceNote =
  "No supplier fragrance cost. Retail = previous catalogue ZAR price x 1.20 (flat 20% markup), " +
  "rounded to whole rand; compareAt scaled by the same factor. Previous prices are kept in " +
  "src/data/supplier-costs.json -> fragranceBasePrice for future repricing. " +
  "Original basis: Dupe Archive USD display x 18.5.";
writeFileSync(fragPath, JSON.stringify(frag, null, 2), "utf-8");

const outDir = path.join(ROOT, "src", "data");
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
writeFileSync(
  path.join(outDir, "supplier-costs.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      note:
        "Script-only sidecar: the supplier cost basis behind the flat 20% retail markup " +
        "(Retail = Supplier x 1.20). Never imported by app code; the Product type is unchanged.",
      markup: MARKUP,
      products: costProducts,
      fragranceBasePrice: fragranceBase,
    },
    null,
    2
  ),
  "utf-8"
);

/* --------------------------------------------------------------- 10. report */

const total = cat.products.length;
const priced = cat.products.filter((p) => p.price > 0).length;
const withCmp = cat.products.filter((p) => p.compareAtPrice > p.price).length;
console.log(`\nexisting repriced: ${cat.products.length - newProducts.length} (price changed on ${updated})`);
console.log(`new imported: ${newProducts.length} | skipped: ${skipped}`);
console.log(`catalogue total: ${total} (k-beauty) + ${frag.products.length} (fragrance) = ${total + frag.products.length}`);
console.log(`priced: ${priced} | with compareAt: ${withCmp}`);
console.log(`supplier costs recorded: ${Object.keys(costProducts).length} | fragrance base prices: ${Object.keys(fragranceBase).length}`);
const brands: Record<string, number> = {};
for (const p of cat.products) brands[p.brand] = (brands[p.brand] || 0) + 1;
console.log("brands:", JSON.stringify(brands));
const cats: Record<string, number> = {};
for (const p of cat.products) cats[p.category] = (cats[p.category] || 0) + 1;
console.log("categories:", JSON.stringify(cats));
console.log("\nsample new:", JSON.stringify(newProducts[0], null, 1).slice(0, 700));
