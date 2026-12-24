import { K_BEAUTY_GUIDE_BLOCKS, type JournalBlock } from "@/data/k-beauty-guide";

export type { JournalBlock };

export type JournalArticle = {
  slug: string;
  title: string;
  cardTitle: string;
  dek: string;
  date: string;
  image: string;
  imageAlt: string;
  productHref: string;
  productLabel: string;
  body: string[];
  blocks?: JournalBlock[];
};

export const JOURNAL: JournalArticle[] = [
  {
    slug: "k-beauty-master-guide",
    title: "How to choose the ritual for your skin",
    cardTitle: "The house guide to Korean care",
    dek: "Marks, pores, oil, barrier, sun. How Lorraine Beauté matches a formula to the job, with notes from houses the journal respects.",
    date: "Master guide",
    image: "/campaign/hd/hero-editorial-wide.jpg",
    imageAlt: "Korean formulas on stone, Lorraine Beauté journal",
    productHref: "/shop?concern=dark-spots",
    productLabel: "by your Skin Goal",
    body: [],
    blocks: K_BEAUTY_GUIDE_BLOCKS,
  },
  {
    slug: "how-long-until-niacinamide-shows",
    title: "How long until a brightening serum may show",
    cardTitle: "An honest window for niacinamide",
    dek: "Typical timelines for Anua Niacinamide 10% + TXA 4% Serum, and what to do if it still does not suit you.",
    date: "House notes",
    image: "/campaign/hd/niacinamide-serum-abstract.jpg",
    imageAlt: "Anua niacinamide serum on stone",
    productHref:
      "/product/kd-anua-niacinamide-10-txa-4-serum-30ml-refill-set-refill-30ml-1qh6m7843l800",
    productLabel: "Anua Niacinamide 10 TXA 4 Serum",
    body: [
      "Surface brightness can show in one to two weeks. Post-acne marks and uneven patches usually need four to eight weeks of morning and night use, with SPF in the day.",
      "Stop if stinging lasts more than a few minutes or if the skin peels. Do not increase the dose on irritated skin.",
      "If you used it as directed for a fair trial and it still does not suit you, email Lorraine Beauté with your order number and what you noticed. After review we issue 30% off the next order.",
    ],
  },
  {
    slug: "watery-spf-on-deeper-skin",
    title: "A watery SPF, on purpose",
    cardTitle: "A watery SPF, on purpose",
    dek: "Isntree Hyaluronic Acid Watery Sun Gel is listed for a light finish, including on deeper skin tones.",
    date: "House notes",
    image: "/campaign/hd/sun-gel-smear-only.jpg",
    imageAlt: "Isntree watery sun gel on stone",
    productHref: "/product/kd-isntree-hyaluronic-acid-watery-sun-gel-50ml-1qh6i18drl800",
    productLabel: "Isntree Hyaluronic Acid Watery Sun Gel",
    body: [
      "White cast is usually the filter system. This gel is a hyaluronic SPF designed to sit like a moisturiser, including under cushion.",
      "UV protection still depends on amount. Use about two fingers of product for face and neck. Reapply outdoors, or use the Anua glow stick over makeup.",
      "If the finish does not work after a fair week, email us with your order number. After review we issue 30% off the next order.",
    ],
  },
  {
    slug: "repair-the-barrier-then-the-glow",
    title: "Barrier care before brightening actives",
    cardTitle: "Barrier care first",
    dek: "If skin stings after cleansing, pause acids and retinoids until the barrier is comfortable.",
    date: "House notes",
    image: "/campaign/hd/anua-foam-low-angle.jpg",
    imageAlt: "Heartleaf cleanser formula on stone",
    productHref: "/shop?category=cleansers",
    productLabel: "Heartleaf foam and cream",
    body: [
      "Tightness after washing, heat, or sting are signs to keep the routine short: cleanser, moisturiser, SPF. Do not stack niacinamide, retinoid, and acids on irritated skin.",
      "Comfort usually returns over one to two weeks of a reduced routine. Brightening serums can wait until that settles.",
      "If a cleanser still leaves skin tight after a fair trial, email us with your order number. After review we issue 30% off the next order.",
    ],
  },
  {
    slug: "a-small-ritual-is-enough",
    title: "A four-step routine",
    cardTitle: "A four-step routine",
    dek: "Cleanse, treat, moisturise, SPF. Colour is optional.",
    date: "House notes",
    image: "/campaign/hd/juicy-tint-on-stone.jpg",
    imageAlt: "Cream formula smear on stone",
    productHref: "/shop",
    productLabel: "Shop",
    body: [
      "A workable order is cleanse, a leave-on treatment, moisturiser, then SPF. rom&nd colour can sit after SPF if you wear makeup.",
      "Extra serums are optional. We stock the steps we can ship: Anua, Isntree, and rom&nd.",
      "If a product does not suit you after use as directed, email us with your order number. After review we issue 30% off the next order.",
    ],
  },
];

export function getJournalArticle(slug: string) {
  return JOURNAL.find((a) => a.slug === slug);
}
