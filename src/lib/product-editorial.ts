import type { Product } from "@/lib/products";
import { AFTER_USE_POLICY } from "@/lib/promo-codes";

export type ProductEditorial = {
  whoItsFor: string;
  skinTypes: string[];
  timeToNotice: string;
  howToUse: string;
  ifItDoesntWork: string;
};

const TRUST = `${AFTER_USE_POLICY} Unopened bottles still sit under our 30-day returns.`;

const BY_SKU: Record<string, ProductEditorial> = {
  "1QH6L775RL800": {
    whoItsFor:
      "Anyone whose T-zone looks congested by afternoon, or who wants a second cleanse that does not leave the face tight. Heartleaf and a mild BHA help lift the day’s film without stripping the barrier.",
    skinTypes: ["Oily", "Combination", "Congested", "Normal"],
    timeToNotice:
      "Skin should feel clean, not squeaky, from the first wash. Pores often look calmer in 1 to 2 weeks of twice-daily use. If your barrier is already raw, start once a day.",
    howToUse:
      "Wet the face. Foam a pea-size amount between the palms, massage 30 to 45 seconds, rinse with lukewarm water. Morning: this can be the only cleanse. Evening: use after an oil or balm if you wore SPF or makeup.",
    ifItDoesntWork: TRUST,
  },
  "1QH6M7843L800": {
    whoItsFor:
      "Uneven tone, lingering marks after breakouts, or a dull mid-face that makeup cannot quite even out. 10% niacinamide with 4% tranexamic acid is a brightening pair, not a bleach, and not overnight.",
    skinTypes: ["Most types", "Mark-prone", "Combination", "Oily"],
    timeToNotice:
      "Surface glow can show in 1 to 2 weeks. Marks and uneven patches typically need 4 to 8 weeks of daily use, morning and night, with SPF in the day. Stop if stinging lasts more than a few minutes.",
    howToUse:
      "After cleanse and any toner, 3 to 4 drops on face and neck. Seal with moisturiser. In the morning, follow with SPF. Do not layer with strong acids or a new retinoid on the same night until your skin is used to it.",
    ifItDoesntWork: TRUST,
  },
  "1QH6M5R3BL800": {
    whoItsFor:
      "Skin that already tolerates a retinoid and wants a cream with a built-in gua sha edge for jaw and cheek massage. Collagen in a cream supports feel and slip; retinol is the active that needs patience and sunscreen.",
    skinTypes: ["Normal", "Dry", "Early texture", "Retinol-experienced"],
    timeToNotice:
      "The cream should feel comfortable immediately. Texture and the look of fine lines usually take 6 to 12 weeks of night use. If you are new to retinol, use two nights a week first.",
    howToUse:
      "Night only, on dry skin after serum. A thin layer; use the clear gua sha edge with light pressure along the jaw, never scrape. SPF every morning. Skip on nights you use another retinoid or a strong peel.",
    ifItDoesntWork: TRUST,
  },
  "1QH6I18DRL800": {
    whoItsFor:
      "Daily SPF that should sit like a moisturiser, including on deeper skin tones where chalky filters show. A watery hyaluronic gel, not a beach paste.",
    skinTypes: ["All", "Deeper tones", "Dry", "Combination"],
    timeToNotice:
      "Finish and wear are obvious on day one, no white cast is the point. UV protection only works when you apply enough (about two fingers for face and neck) and reapply outdoors.",
    howToUse:
      "Last step of the morning, after moisturiser. Two-finger length for face and neck. Reapply every two hours in direct sun, or use the Anua glow stick over makeup. This is not a substitute for shade at midday.",
    ifItDoesntWork: TRUST,
  },
  "1QH6I4NT7L800": {
    whoItsFor:
      "Skin that feels flat rather than dehydrated, a peptide booster before cream, not a heavy occlusive. Useful if serums pill under SPF.",
    skinTypes: ["Normal", "Dry", "Dull", "Combination"],
    timeToNotice:
      "Bounce and slip are often noticeable in days. Firmer-looking texture is a 4 to 8 week habit, not a weekend.",
    howToUse:
      "After toner, before richer serums or cream. A few drops, press in. Morning and night. Keep acids on alternate nights if your barrier is thin.",
    ifItDoesntWork: TRUST,
  },
  "1QH6L955FL800": {
    whoItsFor:
      "Reapplication over makeup, and high points that burn first, nose, cheeks, ears. A glow stick, not your only SPF on a long outdoor day.",
    skinTypes: ["All", "Makeup wearers"],
    timeToNotice:
      "Sheer glow is immediate. Treat it as a top-up, not the first SPF of the morning unless you are in a rush.",
    howToUse:
      "Sweep over the face after your watery sun gel, or over makeup every two hours outdoors. One pass is not enough on the nose.",
    ifItDoesntWork: TRUST,
  },
  "1QH6L0LKVL800": {
    whoItsFor:
      "Tightness between steps, or makeup that looks dry by lunch. A fine PDRN and hyaluronic mist, a layer, not a drink of water for the barrier on its own.",
    skinTypes: ["Dry", "Dehydrated", "Normal", "Makeup days"],
    timeToNotice:
      "Dew shows at once. Comfort through the day is the test over a week, not a single spritz in the bathroom.",
    howToUse:
      "2 to 3 sprays after serum or over makeup, from a hand’s distance. Press, do not rub. Can sit under cream or over cushion.",
    ifItDoesntWork: TRUST,
  },
  "1QH6JCCVFL800": {
    whoItsFor:
      "A glossy stain that should survive a meal better than a balm, in a mini you can keep in a bag. Colour, not treatment.",
    skinTypes: ["All lips"],
    timeToNotice:
      "Colour and shine are immediate. Stain longevity is the week-one test, if it feathers, use a liner or less product.",
    howToUse:
      "One swipe, blot if you want stain more than gloss. Reapply after oil-heavy food. Do not share the doe-foot.",
    ifItDoesntWork: TRUST,
  },
  "1QH6JK457L800": {
    whoItsFor:
      "Redness and uneven tone that a skin tint cannot cover, without a heavy base. Shade matching still matters, send your usual foundation shade in the order note.",
    skinTypes: ["Most", "Redness-prone"],
    timeToNotice:
      "Coverage is immediate. How it wears (crease, oxidise) shows by hour six. Give a new shade two wears before you decide.",
    howToUse:
      "SPF first. Press the cushion; do not swipe like foundation. Build thin layers on the centre of the face. Set only where you shine.",
    ifItDoesntWork: TRUST,
  },
};

const BY_CATEGORY: Record<string, ProductEditorial> = {
  cleansers: {
    whoItsFor:
      "The first or second step of the day, lift SPF, oil, and city film so the rest of the routine can sit on clean skin.",
    skinTypes: ["Most types"],
    timeToNotice:
      "Comfort is immediate. Congestion often eases over 1 to 3 weeks if you are not over-washing.",
    howToUse:
      "Emulsify on wet skin, rinse well. Evening: after an oil if you wore sunscreen. Morning: a light foam is enough for most people.",
    ifItDoesntWork: TRUST,
  },
  serums: {
    whoItsFor:
      "A targeted leave-on after water-based steps and before cream. Pick by concern, marks, dehydration, or peptides, not by stacking five bottles.",
    skinTypes: ["Most types"],
    timeToNotice:
      "Glow and slip: 1 to 2 weeks. Pigment and texture: 4 to 8 weeks with daily use and morning SPF.",
    howToUse:
      "3 to 4 drops on damp skin. Wait a minute before cream. Introduce one new serum at a time.",
    ifItDoesntWork: TRUST,
  },
  moisturisers: {
    whoItsFor:
      "Sealing water in after serum. Dry and combination skin usually want this twice a day; oily skin may want it at night only.",
    skinTypes: ["Dry", "Normal", "Combination"],
    timeToNotice:
      "Comfort from day one. Barrier feel often improves in 2 to 4 weeks if you stop stripping cleansers.",
    howToUse:
      "A thin layer on face and neck. If you use retinol, this is your buffer and your morning SPF reminder.",
    ifItDoesntWork: TRUST,
  },
  suncare: {
    whoItsFor:
      "Every morning, including cloudy days. UV is the piece of the routine with the strongest evidence for tone and ageing.",
    skinTypes: ["All"],
    timeToNotice:
      "Wear and finish are day one. Protection only counts at a full dose, reapplied outdoors.",
    howToUse:
      "Last step of the morning. Two fingers for face and neck. Reapply or top up with a stick in the sun.",
    ifItDoesntWork: TRUST,
  },
  masks: {
    whoItsFor:
      "A short, scheduled drink of water or calm, not a replacement for cleanser, serum, and SPF.",
    skinTypes: ["Dry", "Sensitive", "Dull"],
    timeToNotice:
      "Plumpness is often immediate and fades by the next day. Weekly use is the habit that shows.",
    howToUse:
      "On clean skin, 10 to 20 minutes, then press leftover essence in. Follow with cream. Two to three times a week unless the pack says otherwise.",
    ifItDoesntWork: TRUST,
  },
  lips: {
    whoItsFor:
      "Colour for days you want a face, not a full base. Cushions, tints, and cheeks from the same house so undertones do not fight.",
    skinTypes: ["All"],
    timeToNotice: "Immediate. Wear time is the honest test over a few days of real meals and weather.",
    howToUse:
      "Skincare and SPF first. Press colour; build. Remove gently at night so you do not undo the barrier work.",
    ifItDoesntWork: TRUST,
  },
  toners: {
    whoItsFor: "A water-light layer after cleansing when skin feels tight or product pills.",
    skinTypes: ["Most types"],
    timeToNotice: "Comfort is immediate. Texture is a 2 to 4 week habit.",
    howToUse: "Press into damp skin. Do not cotton-pad if the formula is meant to stay on.",
    ifItDoesntWork: TRUST,
  },
};

const FALLBACK: ProductEditorial = {
  whoItsFor:
    "A Korean formula from the Lorraine Beauté edit. Match it to the job on your skin, not to a trend.",
  skinTypes: ["Most types"],
  timeToNotice:
    "Feel can change in days. Visible tone and texture usually need 4 to 8 weeks of steady use and daily SPF.",
  howToUse:
    "Cleanse, treat, moisturise, SPF in the day. Introduce one new leave-on at a time.",
  ifItDoesntWork: TRUST,
};

export function getProductEditorial(product: Product): ProductEditorial {
  if (product.fragrance) {
    return {
      whoItsFor: product.fragrance.whoItsFor,
      skinTypes: product.fragrance.wear,
      timeToNotice:
        "The opening is immediate. Drydown usually runs 4 to 8 hours on skin, longer on fabric. Heat and how much you spray change that.",
      howToUse:
        "One or two sprays on pulse points. Do not rub. Clothes and hair hold it longer than skin. Start light. These bottles project.",
      ifItDoesntWork: TRUST,
    };
  }
  return (
    BY_SKU[product.sku] ??
    BY_CATEGORY[product.category] ??
    FALLBACK
  );
}
