/** Client-facing ZAR from a listing sell price or cost. Never shown as USD. */

function asNumber(value: number | string | undefined): number {
  if (value === undefined || value === "") return 0;
  const n = typeof value === "string" ? parseFloat(value.replace(/[^0-9.]/g, "")) : value;
  return Number.isFinite(n) ? n : 0;
}

function toZar(amount: number, currency?: string): number {
  const code = (currency ?? "ZAR").toUpperCase();
  if (code === "USD" || code === "US") return amount * 18.5;
  if (code === "KRW") return amount * 0.013;
  return amount;
}

/** Nice retail amounts: 150, 290, 390, 790, never .99 USD. */
export function niceZar(amount: number): number {
  if (amount <= 0) return 0;
  if (amount < 80) return Math.max(90, Math.round(amount / 10) * 10);
  const stepped = Math.round(amount / 10) * 10;
  if (stepped >= 200 && stepped % 100 === 0) return stepped - 10;
  return stepped;
}

const COST_MARKUP = 1.2;

export function toClientZarPrice(input: {
  sell?: number | string;
  cost?: number | string;
  currency?: string;
  fallback?: number;
}): number {
  const sell = asNumber(input.sell);
  const cost = asNumber(input.cost);
  if (cost > 0) return Math.round(toZar(cost, input.currency) * COST_MARKUP);
  if (sell > 0) return niceZar(toZar(sell, input.currency));
  return input.fallback ? niceZar(input.fallback) : 0;
}

export function compareAtFromSell(sell: number): number {
  return niceZar(sell * 1.18);
}
