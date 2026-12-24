import type { Product } from "@/lib/products";
import { resolveListingImage } from "@/lib/kdropshipping/listing-image-resolver";

/**
 * Warm-stone house stills after official packshots.
 * Shop cards keep the packshot. PDP / journal / floor use mixed A/B/C crops.
 */
export const HOUSE_STILLS: Record<string, { stills: string[] }> = {
  "1QH6L775RL800": {
    stills: [
      "/campaign/hd/rock-foam-b.jpg",
      "/campaign/hd/rock-foam-a.jpg",
      "/campaign/hd/rock-foam-c.jpg",
    ],
  },
  "1QH6M7843L800": {
    stills: [
      "/campaign/hd/rock-niacin-b.jpg",
      "/campaign/hd/rock-niacin-a.jpg",
    ],
  },
  "1QH6M5R3BL800": {
    stills: [
      "/campaign/hd/rock-cream-b.jpg",
      "/campaign/hd/rock-cream-a.jpg",
    ],
  },
  "1QH6I18DRL800": {
    stills: [
      "/campaign/hd/rock-sungel-b.jpg",
      "/campaign/hd/rock-sungel-a.jpg",
      "/campaign/hd/rock-sungel-c.jpg",
    ],
  },
  "1QH6I4NT7L800": {
    stills: [
      "/campaign/hd/rock-plum-b.jpg",
      "/campaign/hd/rock-plum-a.jpg",
    ],
  },
  "1QH6L0LKVL800": {
    stills: [
      "/campaign/hd/rock-mist-b.jpg",
      "/campaign/hd/rock-mist-c.jpg",
    ],
  },
  "1QH6L955FL800": {
    stills: [
      "/campaign/hd/rock-sunstick-a.jpg",
      "/campaign/hd/rock-sunstick-c.jpg",
    ],
  },
  "1QH6I9K0VL800": {
    stills: [
      "/campaign/hd/rock-onion-a.jpg",
      "/campaign/hd/rock-onion-c.jpg",
    ],
  },
  "1QH6JCCVFL800": {
    stills: [
      "/campaign/hd/rock-tint-b.jpg",
      "/campaign/hd/rock-tint-a.jpg",
    ],
  },
  "1QH6JK457L800": {
    stills: ["/campaign/hd/rock-cushion-c.jpg"],
  },
  "1QH6JI9KJL800": {
    stills: ["/campaign/hd/rock-cheek-b.jpg"],
  },
  "1QH6L6HCJL800": {
    stills: [
      "/campaign/hd/rock-oil-b.jpg",
      "/campaign/hd/rock-oil-a.jpg",
    ],
  },
  "1QH6I1USFL800": {
    stills: ["/campaign/hd/rock-mugwort-a.jpg"],
  },
  "1QH6I2FQVL800": {
    stills: ["/campaign/hd/rock-hamask-b.jpg"],
  },
  "1QH6IOSLFL800": {
    stills: ["/campaign/hd/rock-palette-c.jpg"],
  },
  "1QH6IOAJJL800": {
    stills: ["/campaign/hd/rock-rollcake-c.jpg"],
  },
  "1QH6IN0AVL800": {
    stills: ["/campaign/hd/rock-mellowstick-a.jpg"],
  },
  "1QH6IM9GNL800": {
    stills: ["/campaign/hd/rock-powder-c.jpg"],
  },
  "1QH6ILA9BL800": {
    stills: ["/campaign/hd/rock-sheery-a.jpg"],
  },
  "1QH6IKKSNL800": {
    stills: ["/campaign/hd/rock-glassy-c.jpg"],
  },
};

export function applyHouseGallery(products: Product[]): Product[] {
  return products.map((p) => {
    if (p.fragrance) return p;
    const house = HOUSE_STILLS[p.sku];
    const official = resolveListingImage(p.name, p.brand ?? "") ?? undefined;
    const packshots = [official, p.image, ...(p.images ?? [])].filter(
      (url): url is string =>
        typeof url === "string" &&
        url.length > 0 &&
        (!url.startsWith("/campaign/") || url.includes("pinterest-juicy"))
    );
    const uniquePack = [...new Set(packshots)];
    const stills = house?.stills ?? [];
    if (uniquePack.length === 0 && stills.length === 0) return p;
    return {
      ...p,
      image: uniquePack[0] ?? stills[0],
      images: uniquePack.length > 0 ? uniquePack : stills.slice(0, 1),
    };
  });
}
