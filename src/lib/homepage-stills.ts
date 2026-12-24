/**
 * Homepage uniqueness map: each campaign HD file appears in at most one
 * homepage slot. Shop cards stay official packshots (product identity).
 * Never assign rock-cream-b (white cream smear) on the homepage.
 */

export const HOME_HERO_STILL = "/campaign/hd/hero-split-light.jpg";
export const HOME_GROUP_STILL = "/campaign/hd/hero-group-real-products-v12.jpg";
export const HOME_GROUP_STILL_MOBILE = "/campaign/hd/hero-group-real-products-mobile-v12.jpg";

export const HOME_SI_STILL = "/campaign/hd/rock-plum-b.jpg";
export const HOME_DEVICES_STILL = "/campaign/hd/rock-onion-c.jpg";
export const HOME_STORY_STILL = "/campaign/hd/rock-mist-b.jpg";

export const HOME_FORMULA_STILLS = [
  {
    src: "/campaign/hd/rock-anua-foam-pair.jpg",
    href: "/shop?category=cleansers",
    title: "Foam",
    caption: "Heartleaf foam for congested pores and afternoon shine.",
    alt: "Anua heartleaf foam standing on travertine with foam smear",
  },
  {
    src: "/campaign/hd/rock-anua-serum-pair.jpg",
    href: "/shop?category=serums",
    title: "Serum",
    caption: "Niacinamide and TXA for dark spots makeup cannot even.",
    alt: "Anua niacinamide serum standing on travertine with smear",
  },
  {
    src: "/campaign/hd/rock-isntree-sungel-pair.jpg",
    href: "/shop?category=suncare",
    title: "Gel",
    caption: "Watery SPF50 you will actually wear. No white cast.",
    alt: "Isntree watery sun gel standing on rock with gel smear",
  },
  {
    src: "/campaign/hd/rock-romand-tint-pair.jpg",
    href: "/shop?category=lips",
    title: "Tint",
    caption: "rom&nd juicy lasting tint. Glossy stain that holds.",
    alt: "romand juicy lasting tint on travertine with berry smear",
  },
] as const;

/** Shop-by-concern: rock as setting, formula as subject. No packshot on stone. */
export const HOME_CONCERN_STILLS = [
  {
    slug: "pores",
    label: "Pores",
    product: "Anua Heartleaf Quercetinol Foam",
    formula: "Foam",
    purpose: "Heartleaf foam for congested pores and acne-prone shine.",
    story: "Afternoon shine in the T-zone. Heartleaf foam lifts that congestion. This is the bottle for pores.",
    src: "/campaign/hd/concern-pores-heartleaf-foam.jpg",
    alt: "Mint-green heartleaf cleansing foam on sandstone",
  },
  {
    slug: "dark-spots",
    label: "Dark spots",
    product: "Anua Niacinamide 10 TXA 4 Serum",
    formula: "Serum",
    purpose: "Niacinamide and TXA for stubborn dark spots and uneven tone.",
    story: "The grey patch makeup cannot even. Watery niacinamide and TXA, worn for weeks. This is the bottle for dark spots.",
    src: "/campaign/hd/concern-spots-niacinamide-serum.jpg",
    alt: "Watery rose-pink niacinamide serum pooled on dark slate",
  },
  {
    slug: "dryness",
    label: "Dryness",
    product: "Anua Collagen Retinol Gua Sha Cream",
    formula: "Cream",
    purpose: "Collagen and retinol cream for night texture and tightness.",
    story: "Tight after a wash. Dense gua sha cream seals water in. This is the bottle for dryness.",
    src: "/campaign/hd/concern-dryness-gua-sha-cream.jpg",
    alt: "Rich collagen retinol cream against honey travertine",
  },
  {
    slug: "sensitive",
    label: "Sensitive",
    product: "Isntree Mugwort Calming Gauze Mask",
    formula: "Essence / gauze",
    purpose: "Mugwort gauze for heat, sting, and sensitive days.",
    story: "Heat, sting, a face that says stop. Mugwort gauze, then rest. This is the pack for sensitive days.",
    src: "/campaign/hd/concern-sensitive-mugwort-gauze.jpg",
    alt: "Wet mugwort gauze and pale olive essence on warm stone",
  },
  {
    slug: "sun",
    label: "Sun",
    product: "Isntree Hyaluronic Acid Watery Sun Gel",
    formula: "Gel",
    purpose: "Watery SPF50 gel. Daily sun, light finish, no white cast.",
    story: "A translucent gel that disappears so you will wear it today. This is the bottle for sun.",
    src: "/campaign/hd/concern-sun-watery-gel.jpg",
    alt: "Translucent watery sun gel film on taupe sandstone",
  },
  {
    slug: "colour",
    label: "Lip therapy",
    product: "rom&nd Juicy Lasting Tint",
    formula: "Tint",
    purpose: "Juicy lasting tint for lips. Glossy stain that holds.",
    story: "After the ritual, a lasting tint. This is the swipe for colour.",
    src: "/campaign/hd/concern-colour-juicy-tint.jpg",
    alt: "Juicy berry lip tint smear on honey travertine",
  },
] as const;

export const HOME_COLLAGE_STILLS: Record<string, string> = {
  "1QH6M7843L800": "/campaign/hd/shelf-anua-niacin-bottle.jpg",
  "1QH6M5R3BL800": "/campaign/hd/shelf-anua-cream-rock.jpg",
  "1QH6L955FL800": "/campaign/hd/shelf-anua-sunstick.jpg",
  "1QH6L775RL800": "/campaign/hd/shelf-anua-foam-pair.jpg",
  "1QH6L6HCJL800": "/campaign/hd/shelf-anua-oil-pair.jpg",
  "1QH6L0LKVL800": "/campaign/hd/shelf-anua-mist-bottle.jpg",
  "1QH6JK457L800": "/campaign/hd/shelf-romand-cushion.jpg",
  "1QH6JI9KJL800": "/campaign/hd/shelf-romand-cheek.jpg",
  "1QH6JCCVFL800": "/campaign/hd/shelf-romand-tint-smear.jpg",
  "1QH6IOSLFL800": "/campaign/hd/shelf-romand-palette.jpg",
  "1QH6IOAJJL800": "/campaign/hd/shelf-romand-toneup.jpg",
  "1QH6IN0AVL800": "/campaign/hd/shelf-romand-mellow.jpg",
  "1QH6IM9GNL800": "/campaign/hd/shelf-romand-powder.jpg",
  "1QH6ILA9BL800": "/campaign/hd/shelf-romand-sheer.jpg",
  "1QH6IKKSNL800": "/campaign/hd/shelf-romand-glassy.jpg",
  "1QH6I9K0VL800": "/campaign/hd/shelf-isntree-onion.jpg",
  "1QH6I4NT7L800": "/campaign/hd/shelf-isntree-plum.jpg",
  "1QH6I2FQVL800": "/campaign/hd/shelf-isntree-hamask.jpg",
  "1QH6I1USFL800": "/campaign/hd/shelf-isntree-mugwort.jpg",
  "1QH6I18DRL800": "/campaign/hd/shelf-isntree-sungel.jpg",
};

export const HOME_RESERVED_STILLS = new Set<string>([
  HOME_HERO_STILL,
  HOME_GROUP_STILL,
  HOME_GROUP_STILL_MOBILE,
  HOME_SI_STILL,
  HOME_DEVICES_STILL,
  HOME_STORY_STILL,
  ...HOME_FORMULA_STILLS.map((item) => item.src),
  ...HOME_CONCERN_STILLS.map((item) => item.src),
  ...Object.values(HOME_COLLAGE_STILLS),
]);

export function isHomepageReservedStill(src?: string | null) {
  return !!src && HOME_RESERVED_STILLS.has(src);
}
