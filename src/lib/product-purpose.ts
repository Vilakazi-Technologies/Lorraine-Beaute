import type { Product } from "@/lib/products";

/**
 * Shopper-facing one-liner: what it is, and what it helps with best.
 * Official formula roles. Never names suppliers. Never uses em dashes.
 */
const BY_SKU: Record<string, string> = {
  "LB-FG-CDNIM":
    "Pineapple, birch, and musk. Inspired by Creed Aventus. The bottle we sell is Armaf.",
  "LB-FG-ASAD":
    "Pepper, tobacco, and vanilla. Inspired by Dior Sauvage Elixir. The bottle we sell is Lattafa Asad.",
  "LB-FG-KHAMRAH":
    "Cinnamon, dates, and vanilla. Inspired by Kilian Angels' Share. The bottle we sell is Lattafa Khamrah.",
  "LB-FG-9PM":
    "Apple, lavender, and vanilla. Inspired by YSL Y. The bottle we sell is Afnan 9pm.",
  "LB-FG-YARA":
    "Heliotrope, orchid, and vanilla. Inspired by Burberry Her. The bottle we sell is Lattafa Yara.",
  "LB-FG-SUPNOI":
    "Pineapple, oakmoss, and musk. Inspired by Nishane Hacivat. The bottle we sell is Afnan.",
  "LB-FG-UNTOLD":
    "Saffron and amberwood. Inspired by Baccarat Rouge 540. The bottle we sell is Armaf Untold.",
  "LB-FG-HAWAS":
    "Apple, water notes, and ambergris. Inspired by Invictus Aqua. The bottle we sell is Rasasi Hawas.",
  "LB-FG-TURATHI":
    "Grapefruit and vetiver. Inspired by Bvlgari Tygar. The bottle we sell is Afnan Turathi Blue.",
  "LB-FG-ECLAIRE":
    "Caramel, milk, and vanilla. Inspired by Bianco Latte. The bottle we sell is Lattafa Eclaire.",
  "LB-FG-AOGOLD":
    "Melon, pineapple, and musk. Inspired by Xerjoff Erba Pura. The bottle we sell is Al Haramain.",
  "LB-FG-LAYUQ":
    "Raspberry and suede. Inspired by Tom Ford Tuscan Leather. The bottle we sell is Rasasi La Yuqawam.",
  "1QH6M7843L800":
    "10% niacinamide and 4% tranexamic acid for stubborn dark spots and uneven tone.",
  "1QH6M5R3BL800":
    "Night cream with collagen and retinol for texture and the look of lines, with a gua sha edge.",
  "1QH6L955FL800":
    "Sheer glow sun stick for SPF reapply over makeup, on the high points that burn first.",
  "1QH6L775RL800":
    "Heartleaf foam with quercetinol for congested pores and acne-prone shine.",
  "1QH6L6HCJL800":
    "Travel double cleanse: heartleaf oil lifts SPF and makeup, foam clears pores.",
  "1QH6L0LKVL800":
    "PDRN hyaluronic mist for tight, dehydrated skin over serum or makeup.",
  "1QH6JK457L800":
    "High-coverage cushion for redness and uneven tone. A thin layer, shade at checkout.",
  "1QH6JI9KJL800":
    "Cream roll-on blush for a dewy flush on the cheeks.",
  "1QH6JCCVFL800":
    "Glossy lasting lip stain in mini. Colour that holds through the day.",
  "1QH6IOSLFL800":
    "Soft four-pan eye palette for everyday lids. Mattes with one shimmer.",
  "1QH6IOAJJL800":
    "Sheer tone-up cushion in Milk for a brighter, fresh-looking base.",
  "1QH6IN0AVL800":
    "Cream blush stick for cheeks you blend with a fingertip.",
  "1QH6IM9GNL800":
    "Fine loose powder to set shine without a chalky finish.",
  "1QH6ILA9BL800":
    "Sheer colour stick for lips and cheeks in one swipe.",
  "1QH6IKKSNL800":
    "Glassy lip tint for shine and stain without a heavy gloss.",
  "1QH6I9K0VL800":
    "Onion Newpair ampoule and gel cream for leftover blemish marks and patchy tone.",
  "1QH6I4NT7L800":
    "Plum peptide booster for a depleted barrier and flatter, tired texture.",
  "1QH6I2FQVL800":
    "Ultra-low molecular hyaluronic sheet masks for thirsty, tight skin.",
  "1QH6I1USFL800":
    "Mugwort gauze masks for heat, sting, and sensitive days.",
  "1QH6I18DRL800":
    "Watery SPF50 gel for daily sun with a light, no-cast finish.",
  "1QVVJ4US1E400":
    "Laneige lip treatment for dry, slack lips that want bounce and a smoother look.",
  "1QVVJ0Q29E400":
    "Two-step men's toner and lotion for dehydration and tired, dull skin.",
  "1QVVJ075LE400":
    "Laneige Neo cushion for a matte, even base. Shades noted at checkout.",
  "1QVVIUMCLE400":
    "Water Bank cream with blue hyaluronic acid for dry skin that loses water through the day.",
  "1QVVGSUPLE400":
    "Ginseng creamy mask for firmness, vitality, and a face that looks depleted.",
  "1QVVGQTB1E400":
    "First Care activating serum. The first step for dull, tired skin before the rest of the ritual.",
  "1QVVGLDI9E400":
    "First Care Serum VI set. The house first step, with extras, for dull, depleted skin.",
  "1QVVGDGA1E400":
    "Time Response toner and fluid for mature, depleted skin that wants reserve-level care.",
  "1QVVG6L8PE400":
    "Mugwort powder wash for sensitive, reactive skin. Mix, cleanse, rinse.",
  "1QVVFUO2DE400":
    "Hyaluronic water essence for dehydration. The watery layer before cream.",
  "1QVVFRKSLE400":
    "Gim PDRN cream for slack, dehydrated skin from the jaw to the eye.",
  "1QVVFM8DHE400":
    "Hyaluronic airy sun stick for SPF reapply on the face, on the go.",
  "1QVVFLN2TE400":
    "20% niacinamide serum for clogged pores, oil, and leftover marks.",
  "1QVVFL5O5E400":
    "Onion Newpair ampoule for post-blemish marks and patchy, stressed tone.",
  "1QVVFKLJ9E400":
    "Serum-texture daily SPF with hyaluronic acid. Protection without a heavy cream.",
  "1QVVFJ4CPE400":
    "Onion SPF50 stick for the face, including leftover marks. Light, no white cast.",
  "1QVVFIATLE400":
    "Lightweight onion gel cream for leftover marks on oil-prone texture.",
  "1QVVFHMA9E400":
    "Lightweight onion gel cream for leftover marks on oil-prone texture. 50ml.",
  "1QVVFH5HTE400":
    "Airy body SPF with hyaluronic acid for arms, chest, and legs.",
  "1QVVFFP5HE400":
    "Hydrogel under-eye patches with bakuchiol, retinol, and wild yam for slack, puff, and leftover darkness.",
  "1QAEJ85VUU000":
    "Glossy lip plumper, 4.2ml, for a fuller look with an instant cooling feel.",
  "1QAEJ4VO2U000":
    "Milky ceramide and peptide toner for a hydrated, glassy glow. 170ml plus a 50ml extra.",
  "1QAEJ0V5IU000":
    "Glow-finish Laneige cushion in 7 shades for smooth, radiant everyday coverage.",
  "1QAEIPSU6U000":
    "Rich Water Bank cream for extra-dry, tight, or sensitive-feeling skin.",
  "1QAEINFIMU000":
    "Barrier-boosting Water Bank Moisture Cream, 45ml, with an extra 25ml.",
  "1QAEILP72U000":
    "Rich Water Bank Intensive Cream, 45ml, with two 10ml extras for dry, tight skin.",
  "1QAEIHR6UU000":
    "Overnight lip mask, 20g, for softer, smoother lips by morning.",
  "1QAEIGPRIU000":
    "Hydrating Water Bank Blue Hyaluronic Serum set with an extra 25ml.",
  "1QAEIDB9AU000":
    "Lightweight men's toner, 180ml, that hydrates and soothes after shaving.",
  "1QAEICKU2U000":
    "Light gel-type men's moisturiser, 125ml, for comfortable all-day hydration.",
  "1QAEIBBTAU000":
    "Gel-type firming toner for men, 180ml, with deep sea water to hydrate and soothe.",
  "1QAEIALOIU000":
    "Two-step Blue Energy EX set for men: toner 180ml and essence-in-lotion 125ml.",
  "1QAEH3TAAU000":
    "Choonsik edition Relief Sun SPF50+ PA++++ double pack with a stress ball. Original or Aqua-Fresh.",
  "1QAEH1CNUU000":
    "Red Bean PDRN and peptide serum for the look of enlarged pores and rough texture.",
  "1QAEGUMHMU000":
    "Ginseng and retinal hydrogel under-eye patches, 60 in the jar, for puff, dark circles, and fine lines.",
  "1QAEGRQGIU000":
    "Four 10ml minis of the Beauty of Joseon serums: Calming, Glow, Glow Deep, and Revive.",
  "1QAEGQNQEU000":
    "Gentle AHA and BHA toner with mung bean extract for smoother texture and clearer-looking pores.",
  "1QAEGPT7IU000":
    "Wash-off rice and honey mask for dull, tired skin. Brightens, soothes, and softens.",
  "1QAEGPCRUU000":
    "Cushiony propolis and niacinamide serum for a glassy glow, in a set with an extra 10ml.",
  "1QAEGN23UU000":
    "Daily SPF50+ PA++++ sun serum with ginseng in a lightweight, no-white-cast finish.",
};

export function productPurpose(
  product: Pick<Product, "name" | "description" | "category" | "skinConcerns" | "sku" | "brand" | "fragrance">
): string {
  if (product.sku && BY_SKU[product.sku]) return BY_SKU[product.sku];
  if (product.fragrance) {
    return `Inspired by ${product.fragrance.inspiredByHouse} ${product.fragrance.inspiredBy}. The bottle we sell is ${product.brand ?? product.name}.`;
  }

  const n = `${product.name} ${product.description}`.toLowerCase();
  const concerns = product.skinConcerns ?? [];

  if (n.includes("niacinamide") && (n.includes("txa") || n.includes("tranexamic"))) {
    return "10% niacinamide and 4% tranexamic acid for stubborn dark spots and uneven tone.";
  }
  if (n.includes("hyper niacinamide")) {
    return "20% niacinamide serum for clogged pores, oil, and leftover marks.";
  }
  if (n.includes("heartleaf") && n.includes("oil") && n.includes("foam")) {
    return "Travel double cleanse: heartleaf oil lifts SPF and makeup, foam clears pores.";
  }
  if (n.includes("heartleaf") && (n.includes("foam") || n.includes("cleansing foam") || n.includes("quercetinol"))) {
    return "Heartleaf foam with quercetinol for congested pores and acne-prone shine.";
  }
  if ((n.includes("gua sha") || n.includes("guasha") || n.includes("collagen retinol")) && n.includes("cream")) {
    return "Night cream with collagen and retinol for texture and the look of lines.";
  }
  if (n.includes("pdrn") && n.includes("mist")) {
    return "PDRN hyaluronic mist for tight, dehydrated skin over serum or makeup.";
  }
  if (n.includes("invisible glow") && n.includes("stick")) {
    return "Sheer glow sun stick for SPF reapply over makeup.";
  }
  if (n.includes("watery sun gel") || (n.includes("hyaluronic") && n.includes("sun gel"))) {
    return "Watery SPF50 gel for daily sun with a light, no-cast finish.";
  }
  if (n.includes("fresh sun serum")) {
    return "Serum-texture daily SPF with hyaluronic acid. Protection without a heavy cream.";
  }
  if (n.includes("airy sun stick")) {
    return "Hyaluronic airy sun stick for SPF reapply on the face, on the go.";
  }
  if (n.includes("onion") && n.includes("sun stick")) {
    return "Onion SPF50 stick for the face, including leftover marks. Light, no white cast.";
  }
  if (n.includes("body sun")) {
    return "Airy body SPF with hyaluronic acid for arms, chest, and legs.";
  }
  if (n.includes("juicy lasting tint") || (n.includes("tint") && n.includes("rom"))) {
    return "Glossy lasting lip stain. Colour that holds through the day.";
  }
  if (n.includes("juicy roll cheek")) {
    return "Cream roll-on blush for a dewy flush on the cheeks.";
  }
  if (n.includes("ufo cover cushion") || (n.includes("cushion") && n.includes("cover"))) {
    return "High-coverage cushion for redness and uneven tone. Shade at checkout.";
  }
  if (n.includes("tone up cushion") || n.includes("roll cake")) {
    return "Sheer tone-up cushion for a brighter, fresh-looking base.";
  }
  if (n.includes("mellow eye palette")) {
    return "Soft four-pan eye palette for everyday lids.";
  }
  if (n.includes("mellow stick cheek")) {
    return "Cream blush stick for cheeks you blend with a fingertip.";
  }
  if (n.includes("comfort loose powder")) {
    return "Fine loose powder to set shine without a chalky finish.";
  }
  if (n.includes("sheery color stick") || (n.includes("sheer") && n.includes("color stick"))) {
    return "Sheer colour stick for lips and cheeks in one swipe.";
  }
  if (n.includes("glassy bomb")) {
    return "Glassy lip tint for shine and stain without a heavy gloss.";
  }
  if (n.includes("onion") && (n.includes("ampoule") || n.includes("newpair ampoule"))) {
    return "Onion Newpair ampoule for post-blemish marks and patchy, stressed tone.";
  }
  if (n.includes("onion") && n.includes("gel cream")) {
    return "Lightweight onion gel cream for leftover marks on oil-prone texture.";
  }
  if (n.includes("plum peptide")) {
    return "Plum peptide booster for a depleted barrier and flatter, tired texture.";
  }
  if (n.includes("hyaluronic") && n.includes("mask")) {
    return "Ultra-low molecular hyaluronic sheet masks for thirsty, tight skin.";
  }
  if (n.includes("mugwort") && n.includes("gauze")) {
    return "Mugwort gauze masks for heat, sting, and sensitive days.";
  }
  if (n.includes("mugwort") && (n.includes("powder") || n.includes("wash"))) {
    return "Mugwort powder wash for sensitive, reactive skin. Mix, cleanse, rinse.";
  }
  if (n.includes("hyaluronic acid water essence") || (n.includes("water essence") && n.includes("hyaluronic"))) {
    return "Hyaluronic water essence for dehydration. The watery layer before cream.";
  }
  if (n.includes("gim") && n.includes("pdrn")) {
    return "Gim PDRN cream for slack, dehydrated skin from the jaw to the eye.";
  }
  if (n.includes("lip treatment") || (n.includes("bouncy") && n.includes("lip"))) {
    return "Lip treatment for dry, slack lips that want bounce and a smoother look.";
  }
  if (n.includes("water bank") || (n.includes("blue hyaluronic") && n.includes("cream"))) {
    return "Water Bank cream for dry skin that loses water through the day.";
  }
  if (n.includes("neo cushion")) {
    return "Laneige Neo cushion for a matte, even base. Shade at checkout.";
  }
  if (n.includes("homme") || n.includes("blue energy")) {
    return "Two-step men's toner and lotion for dehydration and tired, dull skin.";
  }
  if (n.includes("ginseng") && n.includes("mask")) {
    return "Ginseng creamy mask for firmness, vitality, and a depleted face.";
  }
  if (n.includes("first care") || n.includes("activating")) {
    return "First Care activating serum. The first step for dull, tired skin.";
  }
  if (n.includes("time response") || n.includes("skin reserve")) {
    return "Time Response toner and fluid for mature, depleted skin.";
  }
  if (n.includes("eye patch") || n.includes("under eye") || n.includes("bakuchiol")) {
    return "Hydrogel under-eye patches for slack, puff, and leftover darkness.";
  }
  if (n.includes("snail") && n.includes("mucin")) {
    return "Snail mucin essence for a depleted barrier, dryness, and texture.";
  }
  if (n.includes("propolis") && n.includes("niacinamide")) {
    return "Niacinamide and propolis serum for pores and dullness.";
  }

  if (concerns.includes("dry-lips") || product.category === "lips") {
    if (n.includes("tint") || n.includes("gloss") || n.includes("cheek") || n.includes("palette") || n.includes("powder") || n.includes("cushion")) {
      return "Colour for lips or the face. Makeup from the Korean houses we carry.";
    }
    return "A treatment for dry lips.";
  }
  if (product.category === "suncare" || n.includes("spf") || n.includes("sun")) {
    return "Daily SPF. Wear it under makeup. Reapply when you are out.";
  }
  if (concerns.includes("dark-spots") || concerns.includes("uneven-tone")) {
    if (product.category === "cleansers") {
      return "Cleanser for congestion that sits with uneven tone.";
    }
    return "Leave-on care for dark spots and uneven tone. SPF in the day.";
  }
  if (concerns.includes("large-pores") || n.includes("pore")) {
    return "For congested pores and leftover texture.";
  }
  if (concerns.includes("fine-lines") && (n.includes("retinol") || n.includes("retinal") || n.includes("ginseng"))) {
    return "For texture and the look of lines. Night-leaning. SPF the next morning.";
  }
  if (concerns.includes("sensitivity") || concerns.includes("redness")) {
    return "For skin that stings or runs hot. Keep the rest of the ritual quiet.";
  }
  if (concerns.includes("dehydration") || concerns.includes("dryness")) {
    return "For tightness and dehydration. Layer on damp skin, then cream.";
  }
  if (product.category === "cleansers") {
    return "Daily cleanse for leftover SPF, oil, and congestion.";
  }
  if (product.category === "serums") {
    return "A targeted serum. Match it to the concern on the bottle, then SPF by day.";
  }
  if (product.category === "moisturisers") {
    return "Moisturiser to seal water in after serum.";
  }
  if (product.category === "masks") {
    return "A short, focused mask. Not a stand-in for the daily ritual.";
  }
  if (product.category === "fragrance") {
    return "A Dubai-house cologne. Read the inspired-by line for the scent family, then buy the bottle we sell.";
  }

  return "A house formula from the Korean edit we ship. Read the name for the job.";
}
