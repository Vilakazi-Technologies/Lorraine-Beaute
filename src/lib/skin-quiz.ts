export const QUIZ_FRUSTRATIONS = [
  {
    value: "dark-spots",
    title: "The Dark Spots",
    body: "Stubborn marks or leftover scars that will not lift.",
    href: "/shop?concern=dark-spots",
  },
  {
    value: "pores",
    title: "The Midday Shine",
    body: "The T-zone films over by afternoon. Pores look larger than they are.",
    href: "/shop?concern=pores",
  },
  {
    value: "breakouts",
    title: "The Breakout Cycle",
    body: "Painful hormonal bumps along the jaw or forehead that keep returning.",
    href: "/shop?concern=pores",
  },
  {
    value: "combination",
    title: "The split face",
    body: "Flaky, dry cheeks with a shiny nose and forehead.",
    href: "/shop?concern=dryness",
  },
] as const;

export const QUIZ_AFTER_WASH = [
  {
    value: "barrier",
    title: "Tight, burning, or slightly red.",
    flag: "Damaged Skin Barrier",
  },
  {
    value: "sebum",
    title: "Slick and oily within 30 minutes.",
    flag: "Overactive Sebum",
  },
  {
    value: "combination",
    title: "Normal on the cheeks but shiny on the nose.",
    flag: "Classic Combination",
  },
] as const;

export const QUIZ_ROUTINE_LENGTH = [
  {
    value: "streaming",
    title: "Skin Streaming",
    body: "Two or three bottles. That is the whole ritual.",
  },
  {
    value: "glass",
    title: "The Glass Skin Experience",
    body: "The full layering ritual. Time is not the constraint.",
  },
] as const;

export const INGREDIENT_DECODER = [
  {
    name: "Snail Secretion Filtrate (Snail Mucin)",
    what: "A nutrient-rich filtrate snails produce to protect their own skin. Harvested without harm.",
    does: "Feeds a depleted barrier. Holds water, eases the look of lines, and supports leftover marks.",
    found: "COSRX Advanced Snail 96 Mucin Power Essence.",
  },
  {
    name: "Heartleaf (Houttuynia Cordata)",
    what: "A traditional Southeast Asian herb renowned for its intense medical soothing properties.",
    does: "Cools heat and redness, calms angry bumps, and steadies oil without stripping the face.",
    found: "Anua Heartleaf Pore Control Cleansing Oil & Foam.",
  },
  {
    name: "Rice Extract & Fermented Probiotics",
    what: "An ancient Korean royal court beauty secret combined with modern skin-microbiome science.",
    does: "Naturally brightens dullness and smooths out rough skin texture. It acts like a daily shield to prevent environmental pollution from triggering dark spots.",
    found: "Beauty of Joseon Relief Sun SPF50+.",
  },
  {
    name: "PDRN (Salmon DNA)",
    what: "A clinical-grade bio-active molecule derived from salmon DNA, highly compatible with human skin cells.",
    does: "Clinical-grade repair language for tired, marked skin. Used in mists, creams, and patches we carry.",
    found: "Medicube PDRN Lines.",
  },
] as const;
