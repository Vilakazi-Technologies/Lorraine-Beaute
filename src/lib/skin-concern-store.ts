import type { Product } from "@/lib/products";
import { concernIdsToAisleSlugs } from "@/lib/shop-concerns";

const CONCERNS_KEY = "lorraine-beaute-skin-concerns";
const SI_KEY = "lorraine-beaute-si-analysis";

export type StoredSiAnalysis = {
  concerns: string[];
  recommendedProductIds: string[];
  skinType?: string;
  savedAt: string;
};

export type CartConcernFit = "matched" | "off-routine" | "no-si";

function canUseStorage() {
  return typeof window !== "undefined";
}

export function loadSavedConcerns(): string[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(CONCERNS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveConcerns(slugs: string[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(CONCERNS_KEY, JSON.stringify([...new Set(slugs)]));
}

export function loadSiAnalysis(): StoredSiAnalysis | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(SI_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredSiAnalysis;
    if (!parsed || !Array.isArray(parsed.concerns)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveSiAnalysis(input: {
  concerns: string[];
  recommendedProductIds: string[];
  skinType?: string;
}) {
  if (!canUseStorage()) return;
  const snapshot: StoredSiAnalysis = {
    concerns: input.concerns,
    recommendedProductIds: input.recommendedProductIds,
    skinType: input.skinType,
    savedAt: new Date().toISOString(),
  };
  window.localStorage.setItem(SI_KEY, JSON.stringify(snapshot));
  const aisles = concernIdsToAisleSlugs(input.concerns);
  if (aisles.length) saveConcerns(aisles);
}

export function cartItemFit(product: Product, si: StoredSiAnalysis | null): CartConcernFit {
  if (!si) return "no-si";
  if (si.recommendedProductIds.includes(product.id)) return "matched";
  const overlap = product.skinConcerns?.some((id) => si.concerns.includes(id));
  return overlap ? "matched" : "off-routine";
}
