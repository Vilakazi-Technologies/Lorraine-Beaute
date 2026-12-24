import type { Product } from "@/lib/products";

/** Shopper PDP copy overlaid by SKU so catalog sync cannot flatten it into filler. */
type ProductCopy = { description: string; longDescription: string };

const BY_SKU: Record<string, ProductCopy> = {
  "1QH6M7843L800": {
    description: "10% niacinamide and 4% tranexamic acid for stubborn dark spots and uneven tone, with a 30ml refill.",
    longDescription:
      "This is the bottle for marks makeup cannot even. 10% niacinamide with 4% tranexamic acid, plus a matching 30ml refill so the same serum stays in rotation. Morning under sunscreen, night after cleansing. Give patches four to eight weeks.",
  },
  "1QH6M5R3BL800": {
    description: "Collagen and retinol night cream, 80ml, with a gua sha edge for smoother-looking texture.",
    longDescription:
      "A night cream for texture and the look of lines, finished with a gua sha contour for jaw and cheek. Apply on skin that already tolerates retinol. A thin layer, light pressure, never scrape. Sunscreen the next morning.",
  },
  "1QH6L955FL800": {
    description: "An 18g sun stick with a sheer glow finish, for reapplying SPF over makeup.",
    longDescription:
      "The stick you keep for the hours outdoors. Sweep it over the high points when you need SPF without a liquid. A top-up, not a substitute for a full morning gel on a long day in the sun.",
  },
  "1QH6L775RL800": {
    description: "Heartleaf and quercetinol foam cleanser, 150ml plus 25ml. Clears pores without a tight finish.",
    longDescription:
      "The second cleanse, or the only cleanse of the morning. Heartleaf calms congestion while a mild BHA lifts the day’s film. Massage onto wet skin, rinse. Skin should feel clean, not squeaky.",
  },
  "1QH6L6HCJL800": {
    description: "Travel double cleanse: heartleaf cleansing oil 20ml and pore foam 25ml.",
    longDescription:
      "Oil first, to lift sunscreen and makeup. Foam second, to clear pores. Packed for the bag, not a compromise on the ritual you keep at home.",
  },
  "1QH6L0LKVL800": {
    description: "A 30ml PDRN and hyaluronic mist for tightness over skincare or makeup.",
    longDescription:
      "Spray after serum, or over cushion when the face feels tight by lunch. A fine hydrating layer, not a drink of water for the barrier on its own. Press, do not rub.",
  },
  "1QH6JK457L800": {
    description: "High-coverage cushion in 7 shades. A thin layer blurs redness and uneven tone.",
    longDescription:
      "Coverage that still sits close to the skin, with SPF in the formula. Press, do not swipe. Note your usual foundation shade at checkout so we send the right compact.",
  },
  "1QH6JI9KJL800": {
    description: "A creamy roll-on cheek colour in 8 shades. Melts in for a dewy flush.",
    longDescription:
      "Sheer cream blush that warms with the fingers. Wear it over the cushion or on bare skin after SPF. Colour for days you want a face, not a full base.",
  },
  "1QH6JCCVFL800": {
    description: "Mini juicy tint in 13 colours. A glossy stain that stays through the day.",
    longDescription:
      "The mini you keep in a bag. A glossy stain, one swipe, blot if you want pigment more than shine. Reapply after oil-heavy food.",
  },
  "1QH6IOSLFL800": {
    description: "A four-pan eye palette in 3 options. Soft mattes with one shimmer.",
    longDescription:
      "Everyday lids from the &nd line. Soft mattes and a single shimmer in a clear pink case. Build colour after skincare and SPF.",
  },
  "1QH6IOAJJL800": {
    description: "10g tone-up cushion in shade 01 Milk. A bright, sheer base with a soft glow.",
    longDescription:
      "A sheer brightening cushion, not full cover. Pat where you want the face to look fresher. SPF first. Note if you need a deeper match.",
  },
  "1QH6IN0AVL800": {
    description: "A 3.4g cream cheek stick in 2 colours. Blend with a fingertip.",
    longDescription:
      "Draw along the cheek, blend. The stick format for days you will not open a compact. Colour after skincare and SPF.",
  },
  "1QH6IM9GNL800": {
    description: "A finely milled loose powder. Sets the cushion without a chalky cast.",
    longDescription:
      "Press a small amount over cushion or sunscreen so makeup stays put in humidity. Finish, not a pore treatment.",
  },
  "1QH6ILA9BL800": {
    description: "A sheer colour stick in 4 shades for lips and cheeks.",
    longDescription:
      "One stick for the mouth and the cheek. Sheer enough to layer. Skincare and SPF first, then colour.",
  },
  "1QH6IKKSNL800": {
    description: "A glassy lip tint in 3 colours. Shine without a heavy gloss.",
    longDescription:
      "Wear alone, or over the Juicy Lasting Tint mini. Shine and stain, not a treatment balm. Remove gently at night.",
  },
  "1QH6I9K0VL800": {
    description: "Onion Newpair Ampoule+ 50ml with Gel Cream+ 20ml. For leftover marks and stressed skin.",
    longDescription:
      "The ampoule is the treatment step after cleansing. The gel cream seals it on skin that cannot take a heavy night cream. Built for post-blemish marks and patchy tone. SPF in the day.",
  },
  "1QH6I4NT7L800": {
    description: "50ml plum peptide booster for a depleted barrier and flatter texture.",
    longDescription:
      "A watery first layer after cleanse, before richer serums. Plum peptide with fine micro-spicules. Use it when skin feels flat rather than oily. Morning and night.",
  },
  "1QH6I2FQVL800": {
    description: "A 10-pack of ultra-low molecular hyaluronic acid sheet masks.",
    longDescription:
      "Ten minutes for skin that feels tight and thirsty. Leave on, then press leftover essence in, then cream. Two to three times a week.",
  },
  "1QH6I1USFL800": {
    description: "10 mugwort gauze masks for skin that flushes, stings, or runs hot.",
    longDescription:
      "A thin gauze mask for sensitive, flushed, or tight days. Cool, then rest. Follow with a quiet moisturiser. Keep acids off that night.",
  },
  "1QH6I18DRL800": {
    description: "A 50ml watery hyaluronic sun gel. Light enough to wear every morning, including on deeper skin.",
    longDescription:
      "Daily SPF50 that finishes like a moisturiser, which is why it sits well without a chalky cast. Two fingers for face and neck. Reapply outdoors, or use the Anua glow stick over makeup.",
  },
  "1QVVJ4US1E400": {
    description: "Laneige lip treatment, 12g, for dry, slack lips that want bounce.",
    longDescription:
      "A treatment balm, not a stain. Use it on dry, lined lips that crack by afternoon. Day under colour, night as the last step on the mouth.",
  },
  "1QVVJ0Q29E400": {
    description: "Laneige Homme Blue Energy, a two-step toner and lotion for men's dehydration and dullness.",
    longDescription:
      "After cleanse, toner then lotion, morning and night. Built for skin that looks tired after shaving or a long day. Lightweight, not a heavy cream. SPF in the morning.",
  },
  "1QVVJ075LE400": {
    description: "Laneige Neo cushion in 17N, 21C, 21W, and 23N. A matte, even base.",
    longDescription:
      "Cushion foundation for redness and uneven tone when you want a finished face. Note your shade at checkout. SPF first. Press, build in thin layers.",
  },
  "1QVVIUMCLE400": {
    description: "Water Bank Blue Hyaluronic Cream for dry skin, 50ml.",
    longDescription:
      "The cream for skin that feels tight after a wash and looks dull by evening. Blue hyaluronic acid to hold water. Use after serum, morning and night. SPF in the day.",
  },
  "1QVVGSUPLE400": {
    description: "Sulwhasoo ginseng creamy mask for firmness, vitality, and a depleted face.",
    longDescription:
      "An intensive ginseng mask for skin that looks slack and tired. Leave on, then press remaining cream in. Twice a week after serum. This is prestige care, not a ten-minute sheet for fun.",
  },
  "1QVVGQTB1E400": {
    description: "Sulwhasoo First Care activating serum. The first step for dull, tired skin.",
    longDescription:
      "Yunjo essence, the first leave-on after cleansing. Use it when the face looks tired before you add brighter actives. Morning and night, then the rest of the ritual.",
  },
  "1QVVGLDI9E400": {
    description: "Sulwhasoo First Care Serum VI set. The house first step, with extras.",
    longDescription:
      "The sixth-generation activating serum in a set. First step for dull, depleted skin. Apply after cleansing, before richer serums and cream.",
  },
  "1QVVGDGA1E400": {
    description: "Amorepacific Time Response toner and fluid for mature, depleted skin.",
    longDescription:
      "A two-piece reserve: toner then fluid. For skin that has lost bounce and looks tired in the Image Zone. This is the house at its most considered. Morning and night, SPF in the day.",
  },
  "1QVVG6L8PE400": {
    description: "Mugwort powder wash, 1g x 25, for sensitive, reactive skin.",
    longDescription:
      "A single-use powder you mix in the palm. For days the foam feels like too much. Cleanse, rinse, then a quiet moisturiser. Do not stack acids the same night if the face is already hot.",
  },
  "1QVVFUO2DE400": {
    description: "Hyaluronic water essence, 50ml, for dehydration before cream.",
    longDescription:
      "The watery layer after cleanse when skin feels tight and product pills. Press into damp skin. Follow with serum or cream. Morning and night.",
  },
  "1QVVFRKSLE400": {
    description: "Gim PDRN hydro firming cream, 50ml, for slack, dehydrated skin.",
    longDescription:
      "A glaze cream with Wando gim-derived PDRN and squalane. Last step, jaw to eye, morning and night. For skin that looks slack rather than oily. SPF in the day.",
  },
  "1QVVFM8DHE400": {
    description: "Hyaluronic airy sun stick, 22g, for SPF reapply on the face.",
    longDescription:
      "Swipe over the face when you are out. Light enough for reapply over makeup. Use a full watery gel in the morning on long outdoor days.",
  },
  "1QVVFLN2TE400": {
    description: "20% niacinamide serum, 20ml, for clogged pores, oil, and leftover marks.",
    longDescription:
      "A concentrated niacinamide for T-zone congestion and the marks that sit beside it. After cleanse, before cream. Introduce slowly if your barrier is thin. SPF in the day.",
  },
  "1QVVFL5O5E400": {
    description: "Onion Newpair Ampoule Plus, 50ml, for post-blemish marks and patchy tone.",
    longDescription:
      "Watery ampoule with Muan red onion and niacinamide for leftover marks after breakouts. Two to three drops after toner. Follow with the gel cream. SPF in the morning. Judge at six to eight weeks.",
  },
  "1QVVFKLJ9E400": {
    description: "Hyaluronic fresh sun serum, 50ml. Daily SPF in a serum texture.",
    longDescription:
      "For mornings you will not wear a cream SPF. Hyaluronic serum texture, broad protection. Last step of the morning. Reapply outdoors.",
  },
  "1QVVFJ4CPE400": {
    description: "Onion fresh light sun stick, 22g, SPF50+ PA++++, for face including leftover marks.",
    longDescription:
      "A light stick for the face when you need SPF and you are already working on marks. No white cast. Reapply on the go. Pair with a full gel on long days.",
  },
  "1QVVFIATLE400": {
    description: "Onion Newpair gel cream plus, 80ml, for leftover marks on oil-prone texture.",
    longDescription:
      "The moisturiser that sits with the Onion Newpair ampoule. Lightweight gel for marks and shine-prone skin that cannot take a dense night cream. After ampoule, morning and night.",
  },
  "1QVVFHMA9E400": {
    description: "Onion Newpair gel cream plus, 50ml, for leftover marks on oil-prone texture.",
    longDescription:
      "The same lightweight onion gel cream, 50ml. Seal the ampoule. For marks on skin that still gets shiny. SPF in the day.",
  },
  "1QVVFH5HTE400": {
    description: "Hyaluronic airy body sun cream, 150ml, for arms, chest, and legs.",
    longDescription:
      "Body SPF that does not sit like beach paste. Hyaluronic cream for the skin you forget until it burns. Arms, décolletage, legs. Reapply outdoors.",
  },
  "1QVVFFP5HE400": {
    description: "Firming under-eye patches with bakuchiol, retinol, and wild yam.",
    longDescription:
      "Hydrogel patches for tired under-eyes: slack, puff, leftover darkness. After serum, 20 to 30 minutes, then press remaining essence in. Two or three evenings a week.",
  },
  "1QAEJ85VUU000": {
    description: "A glossy lip plumper, 4.2ml, with an instant cooling feel and visibly fuller-looking lips.",
    longDescription:
      "The lightweight gel glides on with a curved applicator for an even gloss. It helps lock in moisture and support the lip barrier while it works. Wear it alone for a just-plumped finish, or over lip colour. Reapply through the day as the gloss wears.",
  },
  "1QAEJ4VO2U000": {
    description: "Milky toner, 170ml plus a 50ml extra. Ceramides and peptides for a hydrated, glassy glow.",
    longDescription:
      "Cream Skin blends the richness of a cream with the lightness of a toner. Ceramides, peptides, and white leaf tea help support the skin barrier and soothe, while the milky texture presses in for a plump, radiant finish. Use after cleansing, morning and night, and follow with serum or cream.",
  },
  "1QAEJ0V5IU000": {
    description: "Glow-finish cushion in 7 shades. Smooth, buildable coverage with a long-lasting radiant finish.",
    longDescription:
      "Neo Cushion The Glow gives skin a refined, lit-from-within finish without losing the lightness of a cushion. Press a thin layer onto the centre of the face and blend outward, building where you want more coverage. Note your shade (13C, 17W, 17N, 21W, 21C, 23N, or 25C) at checkout so we send the right match.",
  },
  "1QAEIPSU6U000": {
    description: "Rich Water Bank Blue Hyaluronic cream, 45ml, for extra-dry or sensitive-feeling skin.",
    longDescription:
      "A replenishing moisturiser for skin that feels tight, rough, or easily unsettled. Water Bank Blue Hyaluronic Intensive Cream comforts dry skin and helps nourish the moisture barrier. Smooth over serum morning and night, and use SPF in the day.",
  },
  "1QAEINFIMU000": {
    description: "Water Bank Moisture Cream, 45ml, in a special set with an extra 25ml.",
    longDescription:
      "The blue Water Bank cream for skin that needs long-lasting hydration and a stronger-feeling barrier. The special set pairs the 45ml cream with an extra 25ml. Apply after serum, morning and night; SPF in the day.",
  },
  "1QAEILP72U000": {
    description: "Water Bank Blue Hyaluronic Intensive Cream, 45ml, with two 10ml extras.",
    longDescription:
      "The rich, barrier-caring Water Bank cream for dry, tight-feeling skin, now with two 10ml extras for travel or top-ups. Apply after serum, morning and night. Layer a little more on extra-dry patches and use SPF in the day.",
  },
  "1QAEIHR6UU000": {
    description: "Overnight lip mask, 20g. A leave-on treatment for softer, smoother lips by morning.",
    longDescription:
      "Swipe a generous layer over clean lips before bed and leave it on overnight. Murumuru seed butter and shea butter cushion dryness while the mask gets to work. Wipe or press in the excess in the morning, then wear your usual lip colour. Note your preferred shade at checkout.",
  },
  "1QAEIGPRIU000": {
    description: "Water Bank Blue Hyaluronic Serum in a special set, with an extra 25ml.",
    longDescription:
      "A juicy hydrating serum for skin that feels thirsty and wants a smooth, supple finish. The special set adds an extra 25ml to your routine. Smooth over after toner, morning and night, and lock it in with moisturiser.",
  },
  "1QAEIDB9AU000": {
    description: "A lightweight men's toner, 180ml, that hydrates and smooths after cleansing or shaving.",
    longDescription:
      "Part of the LANEIGE HOMME Active Water line, this toner revives skin that feels dry or tight. Pat a few drops over the face and neck after cleansing, morning and night, then follow with Active Water Moisturizer. It also soothes skin after a shave.",
  },
  "1QAEICKU2U000": {
    description: "A light gel-type moisturiser for men, 125ml, for comfortable all-day hydration.",
    longDescription:
      "The second step in the HOMME Active Water routine. This lightweight moisturiser sinks in quickly and helps skin hold on to water without feeling heavy. Apply after Active Water Skin Toner, morning and night.",
  },
  "1QAEIBBTAU000": {
    description: "A gel-type firming toner for men, 180ml. Deep sea water for hydrated, settled skin.",
    longDescription:
      "Blue Energy Skin Toner EX fills skin with moisture and soothes it after shaving or a long day. Formulated with 79.5% deep sea water, it leaves skin feeling supple, clean, and ready for the next step. Use after cleansing, morning and night.",
  },
  "1QAEIALOIU000": {
    description: "Two-step Blue Energy routine for men: Skin Toner EX 180ml and Essence in Lotion EX 125ml.",
    longDescription:
      "A complete men's routine in one set. The gel-type toner preps and soothes after cleansing or shaving; the essence-in-lotion follows to hydrate and care for skin that looks tired or lacks firmness. Use morning and night.",
  },
  "1QAEH3TAAU000": {
    description: "Relief Sun double pack, two 50ml sunscreens, in the Choonsik edition with a stress ball.",
    longDescription:
      "Stock up on daily SPF50+ PA++++ protection. The Choonsik edition double pack includes a stress ball, and comes in two finishes: the original Relief Sun or the lighter, refreshing Aqua-Fresh. Note which finish you want at checkout, apply generously as the last step of your morning routine, and reapply when you are out in the sun.",
  },
  "1QAEH1CNUU000": {
    description: "A silky pore-refining serum with Red Bean PDRN and peptide, 30ml.",
    longDescription:
      "For skin that looks oily or shows enlarged-looking pores. Red Bean PDRN and peptide work together to refine texture, plump, and improve the look of large pores without stripping the barrier. Smooth over after toner, morning and night, and follow with moisturiser.",
  },
  "1QAEGUMHMU000": {
    description: "Wing-shaped hydrogel under-eye patches with ginseng and retinal, 60 patches.",
    longDescription:
      "A weekly treat for tired under-eyes. The wing-shaped gel patches hug the contour under each eye and help improve the look of wrinkles, puffiness, and dark circles while ginseng and retinal get to work. Leave on for the time on the pack, then tap in any remaining essence. Use twice or three times a week and wear SPF by day.",
  },
  "1QAEGRQGIU000": {
    description: "Four 10ml minis of the Beauty of Joseon serums, to try or to travel with.",
    longDescription:
      "A complete set of mini serums: Calming Serum (Green Tea + Panthenol), Glow Serum (Propolis + Niacinamide), Glow Deep Serum (Rice + Alpha-Arbutin), and Revive Serum (Ginseng + Snail Mucin). Use them one at a time or alternate as your skin changes. A simple way to find your daily favourite before committing to a full bottle.",
  },
  "1QAEGQNQEU000": {
    description: "A gentle AHA and BHA toner, 150ml, for smoother texture and clearer-looking pores.",
    longDescription:
      "Green Plum Refreshing Toner sweeps away dead skin cells and helps cleanse clogged pores with mung bean extract, AHA, and BHA. Use a few drops on a cotton pad or in your palms after cleansing, morning or night, and wear SPF in the day. Introduce it slowly if your skin is sensitive.",
  },
  "1QAEGPT7IU000": {
    description: "A wash-off glow mask with Korean rice extracts and honey, 150ml.",
    longDescription:
      "A one-step treat for dull, tired skin. Korean rice extracts and honey help brighten, soothe, hydrate, and gently exfoliate while you wait. Apply a generous layer after cleansing, rinse when done, and follow with toner and moisturiser. Use once or twice a week.",
  },
  "1QAEGPCRUU000": {
    description: "A cushiony propolis and niacinamide serum, in a set with an extra 10ml.",
    longDescription:
      "Glow Serum helps refine the look of texture and pores while it hydrates and calms, for a glassy glow. The set adds an extra 10ml alongside the 30ml bottle, so you can keep the ritual going. Smooth over after toner, morning and night, and follow with moisturiser.",
  },
  "1QAEGN23UU000": {
    description: "A lightweight ginseng sunscreen serum, SPF50+ PA++++, 50ml.",
    longDescription:
      "Daily sun protection in a moisturising serum texture. Ginseng extract supports skin that looks tired or lined, while the lightweight formula finishes fresh without white cast or stickiness. Use as the last step of your morning routine and reapply when you are out in the sun.",
  },
};

export function applyProductCopy<T extends Pick<Product, "sku" | "description" | "longDescription">>(
  product: T
): T {
  const copy = BY_SKU[product.sku];
  if (!copy) return product;
  return {
    ...product,
    description: copy.description,
    longDescription: copy.longDescription,
  };
}
