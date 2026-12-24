import { HOME_COLLAGE_STILLS } from "@/lib/homepage-stills";

export type HouseCollageTile = {
  sku: string;
  href: string;
  name: string;
  src: string;
  alt: string;
  kind: "bottle" | "rock" | "pair" | "formula";
  size: "sm" | "md" | "lg" | "wide" | "tall";
  rot: number;
  z: number;
};

const CATALOG: {
  sku: string;
  slug: string;
  name: string;
  alt: string;
  kind: HouseCollageTile["kind"];
  size: HouseCollageTile["size"];
  rot: number;
  z: number;
}[] = [
  {
    sku: "1QH6M7843L800",
    slug: "kd-anua-niacinamide-10-txa-4-serum-30ml-refill-set-refill-30ml-1qh6m7843l800",
    name: "Anua Niacinamide 10 TXA 4 Serum",
    alt: "Anua niacinamide serum bottle on terracotta stone",
    kind: "bottle",
    size: "tall",
    rot: -3,
    z: 3,
  },
  {
    sku: "1QH6M5R3BL800",
    slug: "kd-anua-collagen-retinol-refining-guasha-cream-80ml-1qh6m5r3bl800",
    name: "Anua Collagen Retinol Gua Sha Cream",
    alt: "Collagen cream dollop on terracotta rock",
    kind: "rock",
    size: "lg",
    rot: 3,
    z: 4,
  },
  {
    sku: "1QH6L955FL800",
    slug: "kd-anua-invisible-glow-finish-sunscreen-stick-18g-1qh6l955fl800",
    name: "Anua Invisible Glow Sun Stick",
    alt: "Anua glow sun stick lying on red clay",
    kind: "bottle",
    size: "md",
    rot: 6,
    z: 2,
  },
  {
    sku: "1QH6L775RL800",
    slug: "kd-anua-heartleaf-quercetinol-pore-deep-cleansing-foam-150ml-25ml-1qh6l775rl800",
    name: "Anua Heartleaf Quercetinol Foam",
    alt: "Heartleaf foam tube and mint lather on terracotta",
    kind: "pair",
    size: "wide",
    rot: -2,
    z: 3,
  },
  {
    sku: "1QH6L6HCJL800",
    slug: "kd-anua-heartleaf-travel-cleansing-set-heartleaf-pore-control-cleansing-oil-20ml-heartleaf-querc",
    name: "Anua Heartleaf Cleansing Oil",
    alt: "Heartleaf cleansing oil bottle with oil swirl",
    kind: "pair",
    size: "md",
    rot: 2,
    z: 5,
  },
  {
    sku: "1QH6L0LKVL800",
    slug: "kd-anua-pdrn-hyaluronic-acid-hydrating-capsule-mist-30ml-1qh6l0lkvl800",
    name: "Anua PDRN Hydrating Capsule Mist",
    alt: "Anua PDRN mist bottle on oxblood stone",
    kind: "bottle",
    size: "tall",
    rot: -5,
    z: 4,
  },
  {
    sku: "1QH6JK457L800",
    slug: "kd-rom-and-nd-ufo-cover-cushion-7-shades-1qh6jk457l800",
    name: "rom&nd UFO Cover Cushion",
    alt: "rom&nd UFO cushion compact on terracotta",
    kind: "bottle",
    size: "sm",
    rot: 4,
    z: 6,
  },
  {
    sku: "1QH6JI9KJL800",
    slug: "kd-rom-and-nd-juicy-roll-cheek-8-colors-1qh6ji9kjl800",
    name: "rom&nd Juicy Roll Cheek",
    alt: "rom&nd roll cheek stick on red clay",
    kind: "bottle",
    size: "md",
    rot: -3,
    z: 3,
  },
  {
    sku: "1QH6JCCVFL800",
    slug: "kd-rom-and-nd-the-juicy-lasting-tint-mini-13-colors-1qh6jccvfl800",
    name: "rom&nd Juicy Lasting Tint",
    alt: "Berry lip tint smear on terracotta stone",
    kind: "formula",
    size: "sm",
    rot: 7,
    z: 5,
  },
  {
    sku: "1QH6IOSLFL800",
    slug: "kd-and-nd-by-rom-and-nd-mellow-eye-palette-3-options-1qh6ioslfl800",
    name: "&nd Mellow Eye Palette",
    alt: "Open mellow eye palette on terracotta",
    kind: "bottle",
    size: "wide",
    rot: -1,
    z: 2,
  },
  {
    sku: "1QH6IOAJJL800",
    slug: "kd-and-nd-by-rom-and-nd-roll-cake-tone-up-cushion-10g-01-milk-1qh6ioajjl800",
    name: "&nd Roll Cake Tone Up Cushion",
    alt: "&nd roll cake cushion compact on terracotta",
    kind: "bottle",
    size: "sm",
    rot: 2,
    z: 4,
  },
  {
    sku: "1QH6IN0AVL800",
    slug: "kd-and-nd-by-rom-and-nd-mellow-stick-cheek-3-4g-2-colors-1qh6in0avl800",
    name: "&nd Mellow Stick Cheek",
    alt: "&nd mellow cheek stick on red clay",
    kind: "bottle",
    size: "md",
    rot: -6,
    z: 3,
  },
  {
    sku: "1QH6IM9GNL800",
    slug: "kd-and-nd-by-rom-and-nd-comfort-loose-powder-1qh6im9gnl800",
    name: "&nd Comfort Loose Powder",
    alt: "Loose powder compact with a veil of powder on stone",
    kind: "pair",
    size: "lg",
    rot: 1,
    z: 2,
  },
  {
    sku: "1QH6ILA9BL800",
    slug: "kd-and-nd-by-rom-and-nd-sheery-color-stick-4-colors-1qh6ila9bl800",
    name: "&nd Sheery Color Stick",
    alt: "&nd sheery color stick standing on terracotta",
    kind: "bottle",
    size: "tall",
    rot: 5,
    z: 5,
  },
  {
    sku: "1QH6IKKSNL800",
    slug: "kd-and-nd-by-rom-and-nd-glassy-bomb-3-colors-1qh6ikksnl800",
    name: "&nd Glassy Bomb",
    alt: "&nd glassy bomb gloss on terracotta stone",
    kind: "bottle",
    size: "sm",
    rot: -2,
    z: 6,
  },
  {
    sku: "1QH6I9K0VL800",
    slug: "kd-isntree-onion-newpair-ampoule-50ml-set-gel-cream-20ml-1qh6i9k0vl800",
    name: "Isntree Onion Newpair Ampoule",
    alt: "Isntree onion ampoule bottle on terracotta",
    kind: "bottle",
    size: "md",
    rot: 3,
    z: 3,
  },
  {
    sku: "1QH6I4NT7L800",
    slug: "kd-isntree-plum-peptide-booster-2000s-50ml-1qh6i4nt7l800",
    name: "Isntree Plum Peptide Booster",
    alt: "Isntree plum peptide bottle at an angle on red clay",
    kind: "bottle",
    size: "wide",
    rot: -4,
    z: 4,
  },
  {
    sku: "1QH6I2FQVL800",
    slug: "kd-isntree-ultra-low-molecular-hyaluronic-acid-mask-sheet-10p-1qh6i2fqvl800",
    name: "Isntree Hyaluronic Acid Mask",
    alt: "Isntree hyaluronic sheet mask pack on terracotta",
    kind: "bottle",
    size: "md",
    rot: 2,
    z: 2,
  },
  {
    sku: "1QH6I1USFL800",
    slug: "kd-isntree-mugwort-calming-gauze-mask-sheet-10p-1qh6i1usfl800",
    name: "Isntree Mugwort Calming Gauze Mask",
    alt: "Mugwort gauze mask pack with wet gauze on stone",
    kind: "pair",
    size: "lg",
    rot: -3,
    z: 3,
  },
  {
    sku: "1QH6I18DRL800",
    slug: "kd-isntree-hyaluronic-acid-watery-sun-gel-50ml-1qh6i18drl800",
    name: "Isntree Hyaluronic Acid Watery Sun Gel",
    alt: "Isntree watery sun gel tube on terracotta",
    kind: "bottle",
    size: "tall",
    rot: 4,
    z: 4,
  },
];

/** Unique still per SKU, mixed bottles, rock lotion, pairs, and formula. */
export const HOUSE_COLLAGE: HouseCollageTile[] = CATALOG.map((item) => ({
  sku: item.sku,
  href: `/product/${item.slug}`,
  name: item.name,
  src: HOME_COLLAGE_STILLS[item.sku],
  alt: item.alt,
  kind: item.kind,
  size: item.size,
  rot: item.rot,
  z: item.z,
}));
