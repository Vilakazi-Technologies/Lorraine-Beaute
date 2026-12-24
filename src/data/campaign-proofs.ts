export type CampaignProof = {
  file: string;
  sku: string;
  brand: string;
  name: string;
  treatment: "Portrait" | "Formula smear";
};

/** Watermarked proofs only, HD lives in campaign-pack/hd, not on this page. */
export const CAMPAIGN_PROOFS: CampaignProof[] = [
  {
    file: "anua-heartleaf-foam-hold.jpg",
    sku: "1QH6L775RL800",
    brand: "Anua",
    name: "Heartleaf Quercetinol Pore Deep Cleansing Foam",
    treatment: "Portrait",
  },
  {
    file: "anua-heartleaf-foam-smear.jpg",
    sku: "1QH6L775RL800",
    brand: "Anua",
    name: "Heartleaf Quercetinol Pore Deep Cleansing Foam",
    treatment: "Formula smear",
  },
  {
    file: "anua-niacinamide-serum-hold.jpg",
    sku: "1QH6M7843L800",
    brand: "Anua",
    name: "Niacinamide 10 TXA 4 Serum",
    treatment: "Portrait",
  },
  {
    file: "anua-niacinamide-serum-smear.jpg",
    sku: "1QH6M7843L800",
    brand: "Anua",
    name: "Niacinamide 10 TXA 4 Serum",
    treatment: "Formula smear",
  },
  {
    file: "isntree-watery-sun-gel-hold.jpg",
    sku: "1QH6I18DRL800",
    brand: "Isntree",
    name: "Hyaluronic Acid Watery Sun Gel",
    treatment: "Portrait",
  },
  {
    file: "isntree-watery-sun-gel-smear.jpg",
    sku: "1QH6I18DRL800",
    brand: "Isntree",
    name: "Hyaluronic Acid Watery Sun Gel",
    treatment: "Formula smear",
  },
  {
    file: "romand-juicy-lasting-tint-hold.jpg",
    sku: "1QH6JCCVFL800",
    brand: "rom&nd",
    name: "The Juicy Lasting Tint Mini",
    treatment: "Portrait",
  },
  {
    file: "romand-ufo-cushion-hold.jpg",
    sku: "1QH6JK457L800",
    brand: "rom&nd",
    name: "UFO Cover Cushion",
    treatment: "Portrait",
  },
  {
    file: "anua-collagen-retinol-cream-smear.jpg",
    sku: "1QH6M5R3BL800",
    brand: "Anua",
    name: "Collagen Retinol Refining Gua Sha Cream",
    treatment: "Formula smear",
  },
  {
    file: "anua-glow-sunstick-hold.jpg",
    sku: "1QH6L955FL800",
    brand: "Anua",
    name: "Invisible Glow Finish Sunscreen Stick",
    treatment: "Portrait",
  },
  {
    file: "anua-pdrn-mist-hold.jpg",
    sku: "1QH6L0LKVL800",
    brand: "Anua",
    name: "PDRN Hyaluronic Acid Hydrating Capsule Mist",
    treatment: "Portrait",
  },
  {
    file: "isntree-plum-peptide-smear.jpg",
    sku: "1QH6I4NT7L800",
    brand: "Isntree",
    name: "Plum Peptide Booster 2000S",
    treatment: "Formula smear",
  },
];
