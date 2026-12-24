export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "meta"; text: string };

export const K_BEAUTY_GUIDE_BLOCKS: JournalBlock[] = [
  {
    type: "p",
    text: "If you have spent a great deal on bottles that promised everything and left the barrier irritated, dry, or broken out, you are in the right house.",
  },
  {
    type: "p",
    text: "Korean care is not cover-up. It is barrier work, then brightness, then sun. Below: formulas matched to a job. The shop holds Anua, Isntree, rom&nd, Laneige, Sulwhasoo, Amorepacific, and Parnell. The journal may name other houses you will meet in Seoul.",
  },
  {
    type: "h2",
    text: "1. Target: Hyperpigmentation, Dark Spots & Uneven Tone",
  },
  {
    type: "meta",
    text: "Best for: Stubborn dark marks left behind by hormonal breakouts, sun damage, and melasma.",
  },
  {
    type: "p",
    text: "Hyperpigmentation requires targeted ingredients that safely stop excess melanin production at a cellular level without using dangerous or bleaching chemicals.",
  },
  {
    type: "h3",
    text: "The Gold Standard: Anua Niacinamide 10% + TXA 4% Serum",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5",
  },
  {
    type: "p",
    text: "Key Ingredients: 10% Niacinamide, 4% Tranexamic Acid, 2% Alpha-Arbutin.",
  },
  {
    type: "p",
    text: "The Science: This is a clinical-grade powerhouse. Tranexamic Acid blocks the inflammatory pathways that cause dark marks, while Niacinamide stops those marks from rising to the surface of your skin.",
  },
  {
    type: "p",
    text: "Best For: Fast-acting clearance of deep, stubborn pigmentation.",
  },
  {
    type: "h3",
    text: "The Daily Brightener: Goodal Green Tangerine Vita C Dark Spot Serum",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 4.5/5",
  },
  {
    type: "p",
    text: "Key Ingredients: 70% Green Tangerine Extract (Natural Vitamin C), Niacinamide.",
  },
  {
    type: "p",
    text: "The Science: A multi-year global bestseller praised for its gentle nature. It safely breaks up surface sun damage and brightens overall dullness without causing skin irritation.",
  },
  {
    type: "p",
    text: "Best For: Everyday radiance and fading fresh acne marks.",
  },
  {
    type: "h2",
    text: "2. Target: Active Acne, Hormonal Breakouts & Blemishes",
  },
  {
    type: "meta",
    text: "Best for: Angry, red bumps, painful hormonal jawline acne, and clogged pores.",
  },
  {
    type: "p",
    text: "Acne-prone skin needs a delicate balance: you must clear away blemish-causing bacteria and dead skin cells without stripping your protective skin barrier, which actually triggers more oil production.",
  },
  {
    type: "h3",
    text: "The Ultimate Calm: Anua Heartleaf Quercetinol Pore Deep Cleansing Foam",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. Awarded Best Cleanser by Byrdie.",
  },
  {
    type: "p",
    text: "Key Ingredients: Houttuynia Cordata (Heartleaf), Salicylic Acid (BHA).",
  },
  {
    type: "p",
    text: "The Science: Heartleaf is Korea's premier anti-inflammatory ingredient. It calms swollen, red skin on contact, while a gentle dose of oil-soluble BHA flows into your pores to dissolve the grease plugs that feed acne.",
  },
  {
    type: "p",
    text: "Best For: Active breakouts and deep pore decongestion.",
  },
  {
    type: "h3",
    text: "The Overnight Solution: Innisfree Gentle Retinol Salicylic Acne Serum",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. Voted Best for Acne by Elle.",
  },
  {
    type: "p",
    text: "Key Ingredients: Pure Retinol, Salicylic Acid, Madecassoside.",
  },
  {
    type: "p",
    text: "The Science: This serum accelerates your skin's natural cell turnover to push acne out quickly, while standard skin-soothers prevent the flaking and peeling normally associated with retinol.",
  },
  {
    type: "p",
    text: "Best For: Clearing stubborn texture and preventing future hormonal flare-ups.",
  },
  {
    type: "h2",
    text: "3. Target: Excess Oil, Sebum & Enlarged Pores",
  },
  {
    type: "meta",
    text: "Best for: A shiny forehead and nose, visible pores, and recurring blackheads.",
  },
  {
    type: "p",
    text: "Oily skin thrives on weightless, watery hydration. If you use heavy products, your pores will clog; if you dry your skin out too much, your glands will overcompensate and produce double the grease.",
  },
  {
    type: "h3",
    text: "The Pore Refiner: Medicube Zero Pore Pads",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. Allure Editor's Choice.",
  },
  {
    type: "p",
    text: "Key Ingredients: Natural AHA Fruit Acids, Beta-Salicylate (BHA).",
  },
  {
    type: "p",
    text: "The Science: These dual-textured, pre-soaked cotton pads are a global phenomenon. One side physically sweeps away dead skin cells, while the active formula chemically shrinks the appearance of enlarged pore walls.",
  },
  {
    type: "p",
    text: "Best For: Achieving a smooth texture and controlling midday shine.",
  },
  {
    type: "h3",
    text: "The Sebum Melter: COSRX BHA Blackhead Power Liquid",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 4.5/5",
  },
  {
    type: "p",
    text: "Key Ingredients: 4% Betaine Salicylate, Willow Bark Water.",
  },
  {
    type: "p",
    text: "The Science: Unlike harsh scrubs, this liquid sinks deep into the oily lining of your pores to melt away trapped blackheads from the inside out.",
  },
  {
    type: "p",
    text: "Best For: Clearing blackheads on the nose and chin.",
  },
  {
    type: "h2",
    text: "4. Target: Combination Skin & Damaged Skin Barriers",
  },
  {
    type: "meta",
    text: "Best for: Dry, flaky cheeks paired with an oily T-zone, or skin that feels tight, burning, and sensitive.",
  },
  {
    type: "p",
    text: "Combination skin requires bio-compatible hydration layers. It needs lightweight moisture that repairs dry, damaged skin patches without adding unnecessary grease to your naturally oily zones.",
  },
  {
    type: "h3",
    text: "The Holy Grail Repair: COSRX Advanced Snail 96 Mucin Power Essence",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. Awarded Best Essence by Byrdie.",
  },
  {
    type: "p",
    text: "Key Ingredients: 96.3% Snail Secretion Filtrate.",
  },
  {
    type: "p",
    text: "The Science: This ingredient acts like pure food for your skin barrier. It is incredibly rich in vitamins and peptides that instantly seal moisture into dry cheek patches, reduce redness, and smooth out rough texture.",
  },
  {
    type: "p",
    text: "Best For: Immediate skin barrier repair and achieving a healthy plumpness.",
  },
  {
    type: "h3",
    text: "The Hydration Layer: Round Lab 1025 Dokdo Toner",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. #1 Ranked Toner in South Korea.",
  },
  {
    type: "p",
    text: "Key Ingredients: Ulleungdo Deep Sea Water, Protease, Panthenol.",
  },
  {
    type: "p",
    text: "The Science: A water-weight toner packed with 72 types of natural minerals. It balances your skin's natural oil-water ratios while gently exfoliating away dead flakes using mild enzymes.",
  },
  {
    type: "p",
    text: "Best For: Lightweight, everyday layering for perfectly balanced skin.",
  },
  {
    type: "h2",
    text: "5. The Ultimate Universal Daily Essential (All Skin Types)",
  },
  {
    type: "p",
    text: "If you only introduce one single item into your routine today, make it this one.",
  },
  {
    type: "h3",
    text: "The Global Icon: Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+",
  },
  {
    type: "p",
    text: "Lorraine Beauté Rating: 5/5. Global Award Winner.",
  },
  {
    type: "p",
    text: "Key Ingredients: 30% Rice Extract, Grain Fermented Probiotics.",
  },
  {
    type: "p",
    text: "The Science: This completely revolutionized the global sunscreen market. Formulated with zero heavy minerals, it applies exactly like a weightless, luxury daily moisturizer. It leaves absolute zero white cast or purple ashiness on any skin tone, making it 100% universal.",
  },
  {
    type: "p",
    text: "Best For: Essential daily protection to stop sun damage from turning into permanent dark marks.",
  },
  {
    type: "h2",
    text: "The Lorraine Beauté Authenticity Promise",
  },
  {
    type: "p",
    text: "Every bottle we ship comes through certified Korean export channels. Fresh, original formulas. Complimentary worldwide shipping over R900. Rates for your destination sit at checkout.",
  },
  {
    type: "p",
    text: "Shop by the concern you came in with. The house is already edited.",
  },
];
