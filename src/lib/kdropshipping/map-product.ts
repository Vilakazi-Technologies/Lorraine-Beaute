import type { Product } from "@/lib/products";
import { applyHouseGallery } from "@/lib/campaign-gallery";
import { slugify } from "@/lib/utils";
import type { KDropProductPayload } from "./types";
import { compareAtFromSell, toClientZarPrice } from "@/lib/retail-price";

function normalizeImages(raw: KDropProductPayload): string[] {
  const list: string[] = [];
  if (raw.image) list.push(raw.image);
  if (Array.isArray(raw.images)) {
    for (const img of raw.images) {
      if (typeof img === "string") list.push(img);
      else if (img?.src) list.push(img.src);
    }
  }
  return [...new Set(list.filter(Boolean))];
}

/** Match catalog picks to real product roles (not generic dullness on every SKU). */
export function inferSkinConcerns(name: string, category: string): string[] {
  const n = name.toLowerCase();
  const concerns = new Set<string>();

  if (n.includes("lip") || n.includes("plumper")) concerns.add("dry-lips");
  if (n.includes("sun") || n.includes("spf") || n.includes("relief sun")) {
    concerns.add("uneven-tone");
    concerns.add("sensitivity");
    concerns.add("fine-lines");
  }
  if (n.includes("pore") || n.includes("red bean") || n.includes("heartleaf") || n.includes("quercetinol")) {
    concerns.add("large-pores");
    concerns.add("texture");
  }
  if (n.includes("onion") && n.includes("newpair")) {
    concerns.add("dark-spots");
    concerns.add("uneven-tone");
    concerns.add("dullness");
  }
  if (n.includes("hyper niacinamide")) {
    concerns.add("large-pores");
    concerns.add("dark-spots");
    concerns.add("uneven-tone");
  }
  if (n.includes("ginseng")) {
    concerns.add("fine-lines");
    concerns.add("dullness");
  }
  if (n.includes("bakuchiol") || n.includes("eye patch")) {
    concerns.add("fine-lines");
    concerns.add("dehydration");
  }
  if (
    (n.includes("glow") && (n.includes("serum") || n.includes("niacinamide") || n.includes("propolis"))) ||
    n.includes("glow serum")
  ) {
    concerns.add("dullness");
    concerns.add("dark-spots");
    concerns.add("uneven-tone");
  }
  if (n.includes("retinal") || n.includes("eye patch") || (n.includes("under eye") && n.includes("patch"))) {
    concerns.add("fine-lines");
    concerns.add("dark-spots");
    concerns.add("dehydration");
  }
  if (n.includes("green plum") && n.includes("toner")) {
    concerns.add("texture");
    concerns.add("dullness");
    concerns.add("large-pores");
  }
  if (n.includes("rice") && n.includes("honey")) {
    concerns.add("dullness");
    concerns.add("texture");
    concerns.add("uneven-tone");
  }
  if (n.includes("water bank") || n.includes("hyaluronic") || n.includes("cream skin")) {
    concerns.add("dehydration");
    concerns.add("dryness");
  }
  if (n.includes("intensive cream")) concerns.add("fine-lines");
  if (n.includes("cushion")) {
    concerns.add("uneven-tone");
    concerns.add("dullness");
  }
  if (n.includes("homme")) {
    concerns.add("dehydration");
    concerns.add("texture");
  }
  if (n.includes("discovery kit") || n.includes("hanbang")) {
    concerns.add("dullness");
    concerns.add("uneven-tone");
    concerns.add("texture");
  }
  if (n.includes("blueha") || (n.includes("serum") && n.includes("laneige"))) {
    concerns.add("dehydration");
    concerns.add("dullness");
  }
  if (n.includes("ginseng") && n.includes("sun")) {
    concerns.add("fine-lines");
    concerns.add("dehydration");
    concerns.add("uneven-tone");
  }

  if (concerns.size > 0) return [...concerns];

  switch (category) {
    case "suncare":
      return ["uneven-tone", "sensitivity", "fine-lines"];
    case "masks":
      return ["dullness", "texture", "dehydration"];
    case "moisturisers":
      return ["dehydration", "dryness", "fine-lines"];
    case "serums":
      return ["dullness", "uneven-tone", "texture"];
    case "toners":
      return ["texture", "large-pores", "dullness"];
    case "lips":
      return ["dry-lips", "dehydration"];
    case "cleansers":
      return ["sensitivity", "texture", "large-pores"];
    default:
      return ["dullness", "dehydration"];
  }
}

const CATEGORY_SLUGS = new Set([
  "fragrance",
  "serums",
  "cleansers",
  "moisturisers",
  "suncare",
  "masks",
  "toners",
  "lips",
  "tools",
]);

function inferCategory(raw: KDropProductPayload): string {
  // Trust a category that is already one of the storefront collection slugs
  // (e.g. CSV imports declare it before mapping). Re-deriving from the title
  // turned "Lip Sleeping Mask" into masks and "Water Bank Serum" into cream.
  const declared = (raw.category ?? "").trim().toLowerCase();
  if (CATEGORY_SLUGS.has(declared)) return declared;
  const declaredType = (raw.product_type ?? "").trim().toLowerCase();
  if (CATEGORY_SLUGS.has(declaredType)) return declaredType;

  const hay = `${raw.category ?? ""} ${raw.product_type ?? ""} ${raw.tags ?? ""} ${raw.title ?? ""} ${raw.name ?? ""}`.toLowerCase();
  if (hay.includes("fragrance") || hay.includes("candle")) return "fragrance";
  if (hay.includes("lip") || hay.includes("plumper") || hay.includes("makeup")) return "lips";
  if (hay.includes("eye patch") || hay.includes("led mask") || hay.includes("derma")) return "tools";
  if (hay.includes("sun") || hay.includes("spf")) return "suncare";
  if (hay.includes("cleanser") || hay.includes("clean")) return "cleansers";
  if (hay.includes("cream skin") || hay.includes("toner")) return "toners";
  if (hay.includes("serum") || hay.includes("essence") || hay.includes("ampoule")) return "serums";
  if (hay.includes("mask")) return "masks";
  if (hay.includes("moist") || hay.includes("cream")) return "moisturisers";
  return "serums";
}

function parseTags(raw: KDropProductPayload): string[] {
  if (Array.isArray(raw.tags)) return raw.tags.map(String);
  if (typeof raw.tags === "string") return raw.tags.split(",").map((t) => t.trim());
  return ["korean-skincare"];
}

export function mapKDropToProduct(raw: KDropProductPayload, index = 0): Product | null {
  const name = (raw.title ?? raw.name)?.trim();
  if (!name) return null;

  const images = normalizeImages(raw);
  if (images.length === 0) return null;

  const externalId = String(raw.id ?? raw.external_id ?? raw.sku ?? index);
  const slugBase = slugify(name);
  const sku = raw.sku?.trim() || `KD-${externalId}`;
  const price = toClientZarPrice({
    sell: raw.selling_price ?? raw.retail_price ?? raw.price,
    cost: raw.cost ?? raw.cost_price,
    currency: raw.currency,
    fallback: 299,
  });
  const compareRaw = raw.compare_at_price
    ? toClientZarPrice({
        sell: raw.compare_at_price,
        currency: raw.currency,
      })
    : 0;
  const compareAt = compareRaw > price ? compareRaw : compareAtFromSell(price);

  const descriptionPlain = (raw.description ?? raw.body_html ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const shortDesc =
    descriptionPlain.slice(0, 120) + (descriptionPlain.length > 120 ? "…" : "") ||
    name;

  return {
    id: `kd-${externalId}`,
    slug: `kd-${slugBase}-${externalId}`.slice(0, 80),
    name,
    brand: raw.brand ?? raw.vendor ?? "K-Beauty",
    description: shortDesc,
    longDescription: descriptionPlain || shortDesc,
    price: price || 299,
    compareAtPrice: compareAt && compareAt > (price || 0) ? compareAt : undefined,
    category: inferCategory(raw),
    tags: [...parseTags(raw), "synced"],
    image: images[0],
    images,
    rating: raw.rating ?? 0,
    reviewCount: 0,
    badge: raw.in_stock === false ? undefined : "New",
    inStock: raw.in_stock !== false && (raw.stock ?? 1) > 0,
    sku,
    supplier: "k-beauty",
    skinConcerns: inferSkinConcerns(name, inferCategory(raw)),
  };
}

export function mapKDropBatch(items: KDropProductPayload[]): Product[] {
  return applyHouseGallery(
    items
      .map((item, i) => mapKDropToProduct(item, i))
      .filter((p): p is Product => p !== null)
  );
}
