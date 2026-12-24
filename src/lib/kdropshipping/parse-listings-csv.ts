import type { Product } from "@/lib/products";
import { resolveListingImage } from "./listing-image-resolver";
import type { KDropProductPayload } from "./types";
import { mapKDropBatch } from "./map-product";

export interface ListingCsvRow {
  name: string;
  sourceUrl: string;
  supplier: string;
  variantCount: number;
  sku: string;
  status: string;
  createdTime: string;
  sellingPrice?: number;
  cost?: number;
  currency?: string;
}

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (c === "," && !inQuotes) {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += c;
  }
  out.push(cur.trim());
  return out;
}

export function parseListingsCsv(text: string): ListingCsvRow[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const header = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (names: string[]) => header.findIndex((h) => names.some((n) => h.includes(n)));
  const sellIdx = idx(["selling price", "sell price", "retail"]);
  const costIdx = idx(["cost price", "cost", "wholesale"]);
  const currencyIdx = idx(["currency"]);

  const rows: ListingCsvRow[] = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    if (cols.length < 6) continue;
    const skuRaw = cols[4]?.replace(/"/g, "").trim() ?? "";
    const firstSku = skuRaw.split(",")[0]?.trim() ?? skuRaw;
    const sell = sellIdx >= 0 ? parseFloat(cols[sellIdx] ?? "") : NaN;
    const cost = costIdx >= 0 ? parseFloat(cols[costIdx] ?? "") : NaN;
    rows.push({
      name: cols[0]?.trim() ?? "",
      sourceUrl: cols[1]?.trim() ?? "",
      supplier: cols[2]?.trim() ?? "K-Dropshipping",
      variantCount: parseInt(cols[3] ?? "1", 10) || 1,
      sku: firstSku,
      status: cols[5]?.trim() ?? "",
      createdTime: cols[6]?.trim() ?? "",
      sellingPrice: Number.isFinite(sell) ? sell : undefined,
      cost: Number.isFinite(cost) ? cost : undefined,
      currency: currencyIdx >= 0 ? cols[currencyIdx] : undefined,
    });
  }
  return rows.filter((r) => r.name && r.sku);
}

export function extractBrand(name: string): string {
  const cleaned = name.replace(/^((?:\[[^\]]+\]|★[^★]*★)\s*)+/, "");
  if (/LANEIGE|water bank|neo cushion|homme blue energy|arnez homme|bouncy.*firm lip/i.test(cleaned))
    return "LANEIGE";
  if (/Sulwhasoo/i.test(cleaned)) return "Sulwhasoo";
  if (/AMOREPACIFIC|Amore Pacific/i.test(cleaned)) return "AMOREPACIFIC";
  if (/bakuchiol|wild yam firming eye patch|parnell/i.test(cleaned)) return "Parnell";
  if (
    /Beauty of Joseon/i.test(cleaned)
  )
    return "Beauty of Joseon";
  if (/^medicube/i.test(cleaned)) return "Medicube";
  if (/Haruharu/i.test(cleaned)) return "Haruharu Wonder";
  if (/^HERA\b/i.test(cleaned)) return "HERA";
  if (/^COSRX/i.test(cleaned)) return "COSRX";
  if (/SKIN1004/i.test(cleaned)) return "SKIN1004";
  if (/^Anua/i.test(cleaned)) return "Anua";
  if (
    /^Isntree/i.test(cleaned) ||
    /mugwort calming powder|hyaluronic acid water essence|gim pdrn|hyper niacinamide|onion newpair|onion fresh|airy sun|airy body|fresh sun serum/i.test(
      cleaned
    )
  )
    return "Isntree";
  if (/^&nd/i.test(cleaned)) return "&nd by rom&nd";
  if (/^rom&nd/i.test(cleaned)) return "rom&nd";
  if (/^INNISFREE/i.test(cleaned)) return "INNISFREE";
  if (/^Arencia/i.test(cleaned)) return "Arencia";
  if (/^The Ordinary/i.test(cleaned)) return "The Ordinary";
  if (/^The Whoo|^Gongjinhyang/i.test(cleaned)) return "The Whoo";
  if (/^The First (Geniture|Diadein)|^Prime Advancer/i.test(cleaned)) return "OHUI";
  if (/^Miracle\b/i.test(cleaned)) return "OHUI";
  if (/^Marshique/i.test(cleaned)) return "Marshique";
  if (/^makeON/i.test(cleaned)) return "makeON";
  const parts = cleaned.split(" ");
  return parts[0] ?? "K-Beauty";
}

function inferCategory(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("candle") || n.includes("fragrance")) return "fragrance";
  // Dedicated sun-care names first: "Daily Tinted Fluid Sunscreen" is SPF even
  // though "tinted" looks like colour, and "Ginseng Moist Sun Serum" is SPF.
  if (/sunscreen|sun serum|sun cream|sun stick|sun gel|sun fluid|uv defense/.test(n)) return "suncare";
  // Lip care and colour first: "Lip Sleeping Mask" is a lip product, not a
  // mask, and "Flush Pop Lip Plumper" is not a serum. Makeup shares lips.
  if (
    n.includes("lip") ||
    n.includes("plumper") ||
    n.includes("cushion") ||
    n.includes("cheek") ||
    n.includes("tint") ||
    n.includes("palette") ||
    n.includes("loose powder") ||
    n.includes("foundation") ||
    n.includes("pact") ||
    n.includes("stick cheek") ||
    n.includes("color stick") ||
    n.includes("glassy")
  )
    return "lips";
  // Devices: AGE-R tools, LED masks, derma rollers. The topical
  // "AGE-R PDRN Booster Gel" stays out of this branch.
  if (n.includes("eye patch") || n.includes("led") || n.includes("derma")) return "tools";
  if (/age-r (high focus|booster pro|booster v)|roller head/.test(n)) return "tools";
  if (n.includes("sun") || n.includes("spf")) return "suncare";
  if (
    n.includes("cleanser") ||
    n.includes("cleansing") ||
    n.includes("powder wash") ||
    n.includes("body wash") ||
    n.includes("peel")
  )
    return "cleansers";
  // Cream Skin is a milky toner even though "cream" is in the name. Toner pads too.
  if (
    n.includes("cream skin") ||
    n.includes("toner") ||
    n.includes("softener") ||
    n.includes("skin for men") ||
    /\bpad\b/.test(n)
  )
    return "toners";
  // Mask sheets win over "serum" in names like "Serum Mask Sheet".
  if (n.includes("mask") || n.includes("patch")) return "masks";
  if (
    n.includes("serum") ||
    n.includes("essence") ||
    n.includes("ampoule") ||
    n.includes("mist") ||
    n.includes("booster") ||
    n.includes("shot")
  )
    return "serums";
  if (
    n.includes("moist") ||
    n.includes("cream") ||
    n.includes("bank") ||
    n.includes("lotion") ||
    n.includes("emulsion") ||
    n.includes("water gel") ||
    n.includes("gel cream")
  )
    return "moisturisers";
  if (n.includes("gua sha")) return "tools";
  return "serums";
}

export function estimatePriceZAR(name: string, variants: number): number {
  const n = name.toLowerCase();
  if (n.includes("time response")) return 4890;
  if (n.includes("sulwhasoo") && n.includes("set")) return 1590;
  if (n.includes("sulwhasoo")) return 1290;
  if (n.includes("eye patch")) return 420;
  if (n.includes("lip treatment")) return 650;
  if (n.includes("discovery kit") || n.includes("duo set")) return 699;
  if (n.includes("double pack") || n.includes("special set") || n.includes("2-set") || n.includes("2 set"))
    return 799;
  if (variants > 5) return 649;
  if (n.includes("cushion") || n.includes("plumper")) return 549;
  if (n.includes("serum") || n.includes("cream") || n.includes("toner") || n.includes("essence"))
    return 449;
  if (n.includes("mask")) return 399;
  return 479;
}

const DISPLAY_NAMES: Record<string, string> = {
  "2 sets of Arnez homme Blue Energy": "LANEIGE Homme Blue Energy (2-set)",
  "Ra Neo Cushion Mui (17N/21C/21W/23N) + 6": "LANEIGE Neo Cushion (17N / 21C / 21W / 23N)",
  "Table Water Bank Blue Hyaluronic Cream Dry 50ml +":
    "LANEIGE Water Bank Blue Hyaluronic Cream Dry 50ml",
  "Mugwort Calming Powder Wash 1g x 25 Packs": "Isntree Mugwort Calming Powder Wash 1g x 25",
  "Hyaluronic Acid Water Essence 50ml": "Isntree Hyaluronic Acid Water Essence 50ml",
  "Gim PDRN Hydro Firming Cream 50ml": "Isntree Gim PDRN Hydro Firming Cream 50ml",
  "Hyaluronic Acid Airy Sun Stick 22g": "Isntree Hyaluronic Acid Airy Sun Stick 22g",
  "Hyper Niacinamide 20 Serum 20ml": "Isntree Hyper Niacinamide 20 Serum 20ml",
  "Onion Newpair Ampoule Plus 50ml": "Isntree Onion Newpair Ampoule Plus 50ml",
  "Hyaluronic Acid Fresh Sun Serum 50ml": "Isntree Hyaluronic Acid Fresh Sun Serum 50ml",
  "Onion Fresh Light Sun Stick 22g SPF50+ PA++++":
    "Isntree Onion Fresh Light Sun Stick 22g SPF50+ PA++++",
  "Onion Newpair Gel Cream Plus 80ml": "Isntree Onion Newpair Gel Cream Plus 80ml",
  "Onion Newpair Gel Cream Plus 50ml": "Isntree Onion Newpair Gel Cream Plus 50ml",
  "Hyaluronic Acid Airy Body Sun Cream 150ml": "Isntree Hyaluronic Acid Airy Body Sun Cream 150ml",
  "Bakuchiol Retinol Wild Yam Firming Eye Patch":
    "Parnell Bakuchiol Retinol Wild Yam Firming Eye Patch",
};

/** Drop "(한글)" glosses: the English name already carries the product. */
function stripKoreanParentheticals(name: string): string {
  return name
    .replace(/\s*\([^)]*[가-힣][^)]*\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Drop decorative star bursts ("★2025 Awards★") — supplier flair, not the product. */
function stripDecorativeStars(name: string): string {
  return name
    .replace(/(?:★[^★]*★\s*)+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function listingRowToPayload(
  row: ListingCsvRow,
  imageOverride?: string
): KDropProductPayload {
  const name = DISPLAY_NAMES[row.name] ?? stripDecorativeStars(stripKoreanParentheticals(row.name));
  const brand = extractBrand(name);
  const category = inferCategory(name);
  const price = estimatePriceZAR(name, row.variantCount);
  // Last resort: the house mark. Never another product's packshot — a wrong
  // photo misrepresents the item, an honest placeholder does not.
  const HOUSE_MARK = "/brand/lorraine-mark.png";
  const image =
    imageOverride ?? resolveListingImage(name, brand) ?? HOUSE_MARK;

  return {
    sku: row.sku,
    id: row.sku,
    title: name,
    name,
    brand,
    vendor: brand,
    category,
    product_type: category,
    price: row.sellingPrice ?? price,
    cost: row.cost,
    selling_price: row.sellingPrice,
    compare_at_price: Math.round((row.sellingPrice ?? price) * 1.18 / 10) * 10 - 1,
    currency: row.currency ?? "ZAR",
    image,
    images: [image],
    description: `${name}. From the Lorraine Beauté Korean edit.`,
    in_stock: row.status.toUpperCase() !== "ARCHIVED",
    tags: ["korean-skincare", brand.toLowerCase().replace(/\s+/g, "-")],
    rating: 0,
    review_count: 0,
  };
}

export function listingsCsvToProducts(
  csv: string,
  imageBySku?: Record<string, string>
): Product[] {
  const rows = parseListingsCsv(csv);
  const payloads = rows.map((r) =>
    listingRowToPayload(r, imageBySku?.[r.sku])
  );
  return mapKDropBatch(payloads);
}
