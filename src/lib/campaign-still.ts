/** Archive proofs only. Live HD lives in /campaign/hd and is never stamped. */
export function isProofStill(src?: string | null): boolean {
  return !!src?.startsWith("/campaign/proofs/");
}

/** Licensed formula-on-stone stills used on shop, home, PDP, about, journal. */
export function isHouseStill(src?: string | null): boolean {
  if (!src || isProofStill(src)) return false;
  return (
    src.startsWith("/campaign/hd/") ||
    src.startsWith("/campaign/product/") ||
    src.startsWith("/campaign/formula-") ||
    src === "/campaign/about-hero.jpg"
  );
}

export function isCampaignStill(src?: string | null): boolean {
  return isHouseStill(src);
}
