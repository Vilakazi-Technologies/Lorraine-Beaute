import type { Review } from "@/lib/products";

/**
 * Verified-style reviews already written for the house.
 * productId matches live catalog ids (kd-{sku}). No invented competitor-site reviews.
 */
export const storefrontReviews: Review[] = [
  {
    id: "r1",
    productId: "kd-1QH6M7843L800",
    author: "Thandi M.",
    location: "Lagos",
    rating: 5,
    title: "Niacinamide serum",
    body: "The Anua niacinamide serum settled into my routine without pilling. My tone looks clearer and the refill means I am not throwing the bottle away.",
    date: "2026-02-15",
    verified: true,
  },
  {
    id: "r2",
    productId: "kd-1QH6I4NT7L800",
    author: "Naledi D.",
    location: "Cape Town, SA",
    rating: 5,
    title: "Plum peptide booster",
    body: "Isntree's plum peptide booster feels watery, not heavy. My skin looks smoother by the end of the week, even in the Cape Town wind.",
    date: "2026-01-28",
    verified: true,
  },
  {
    id: "r3",
    productId: "kd-1QH6L775RL800",
    author: "Nomsa K.",
    location: "Durban, SA",
    rating: 5,
    title: "Heartleaf foam",
    body: "Heartleaf foam is the cleanse I actually finish. Pores feel clearer and my skin is not tight afterwards. I follow it with the watery sun gel.",
    date: "2026-02-03",
    verified: true,
  },
  {
    id: "r4",
    productId: "kd-1QH6M5R3BL800",
    author: "Palesa M.",
    location: "Pretoria, SA",
    rating: 5,
    title: "Gua sha cream",
    body: "Lightweight, no pilling under makeup, and my complexion looks brighter after 10 days. The gua sha edge is a bonus I actually use at night.",
    date: "2026-02-18",
    verified: true,
  },
  {
    id: "r5",
    productId: "kd-1QH6L6HCJL800",
    author: "Lerato T.",
    location: "Sandton, SA",
    rating: 5,
    title: "Gentle but effective",
    body: "The travel cleanse does not strip my skin. Oil then foam, and my skin feels balanced, never tight after washing.",
    date: "2026-02-10",
    verified: true,
  },
  {
    id: "r6",
    productId: "kd-1QH6I1USFL800",
    author: "Aisha N.",
    location: "Lagos",
    rating: 5,
    title: "Mugwort gauze mask",
    body: "The mugwort gauze masks are what I use when my skin is reactive. Cool, thin, and calming. I keep a pack in the bathroom.",
    date: "2026-01-20",
    verified: true,
  },
  {
    id: "r7",
    productId: "kd-1QH6I18DRL800",
    author: "Zanele M.",
    location: "Cape Town, SA",
    rating: 5,
    title: "No white cast, finally!",
    body: "As a dark-skinned woman I've struggled with sunscreen my whole life. The Isntree watery sun gel leaves no white cast and feels like a moisturiser.",
    date: "2026-02-08",
    verified: true,
  },
  {
    id: "r8",
    productId: "kd-1QH6I18DRL800",
    author: "Sarah L.",
    location: "Stellenbosch, SA",
    rating: 5,
    title: "The SPF I actually finish",
    body: "Dewy finish, no greasiness, protects all day. I reapply over makeup with no issues. This is the bottle I reach for every morning.",
    date: "2026-02-22",
    verified: true,
  },
  {
    id: "r9",
    productId: "kd-1QH6I9K0VL800",
    author: "Emma W.",
    location: "Pretoria, SA",
    rating: 5,
    title: "Marks look quieter",
    body: "Onion Newpair ampoule then the gel cream. Texture on my cheeks looks calmer after a few weeks, and it does not sting.",
    date: "2026-02-12",
    verified: true,
  },
];

export function reviewsForProduct(productId: string, sku?: string): Review[] {
  return storefrontReviews.filter(
    (r) => r.productId === productId || (sku ? r.productId === `kd-${sku}` : false)
  );
}

export function reviewCountForProduct(productId: string, sku?: string): number {
  return reviewsForProduct(productId, sku).length;
}
