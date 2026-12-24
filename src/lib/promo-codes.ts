export type PromoCode = {
  code: string;
  percent: number;
  label: string;
};

export const WELCOME15: PromoCode = {
  code: "WELCOME15",
  percent: 15,
  label: "15% off a first order (email list)",
};

export const TRUST30: PromoCode = {
  code: "TRUST30",
  percent: 30,
  label: "30% off the next order (issued after we verify a fair trial)",
};

/** Shopper-facing copy, never print TRUST30.code on public pages. */
export const AFTER_USE_POLICY =
  "If you used a product as directed and you are still unhappy, contact Lorraine Beauté. Tell us your order number, how you used it, and what you noticed on your skin: dryness, oil, marks, sting, whatever is true. We check that it was a fair trial. Then we send you 30% off the next purchase. This is a conversation, not a public coupon you paste at checkout.";

export const AFTER_USE_POLICY_SHORT =
  "Unhappy after using it? Write to us. We send 30% off next.";

const CODES: Record<string, PromoCode> = {
  [WELCOME15.code]: WELCOME15,
  [TRUST30.code]: TRUST30,
};

export function resolvePromoCode(raw: string): PromoCode | null {
  const code = raw.trim().toUpperCase();
  return CODES[code] ?? null;
}

export function applyPromo(subtotal: number, promo: PromoCode | null) {
  if (!promo) {
    return { discount: 0, total: subtotal };
  }
  const discount = Math.round(subtotal * (promo.percent / 100));
  return { discount, total: Math.max(0, subtotal - discount) };
}
