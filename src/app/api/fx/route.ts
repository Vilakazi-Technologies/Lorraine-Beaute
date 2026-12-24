import { cookies, headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import {
  BASE_CURRENCY,
  CURRENCY_COOKIE,
  currencyForCountry,
  isKnownCurrency,
  localeForCurrency,
  SWITCHER_CURRENCIES,
} from "@/lib/geo-currency";
import { detectVisitorCountry } from "@/lib/geo-ip";

export const dynamic = "force-dynamic";

const RATE_TTL_MS = 6 * 60 * 60 * 1000;
let ratesMemo: { at: number; rates: Record<string, number> } | null = null;

async function frankfurterRates(): Promise<Record<string, number>> {
  const res = await fetch("https://api.frankfurter.app/latest?from=ZAR", {
    next: { revalidate: 21600 },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error("FX_FRANKFURTER");
  const data = (await res.json()) as { rates?: Record<string, number> };
  return data.rates ?? {};
}

async function openErRates(): Promise<Record<string, number>> {
  const res = await fetch("https://open.er-api.com/v6/latest/ZAR", {
    next: { revalidate: 21600 },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error("FX_ER");
  const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
  if (data.result && data.result !== "success") return {};
  return data.rates ?? {};
}

function keepSwitcherRates(all: Record<string, number>, extra: string[]) {
  const keep = new Set<string>(["ZAR", ...SWITCHER_CURRENCIES, ...extra]);
  const slim: Record<string, number> = { ZAR: 1 };
  for (const code of keep) {
    const rate = all[code];
    if (typeof rate === "number" && rate > 0) slim[code] = rate;
  }
  return slim;
}

async function ratesFromZar(): Promise<Record<string, number>> {
  if (ratesMemo && Date.now() - ratesMemo.at < RATE_TTL_MS) {
    return ratesMemo.rates;
  }

  const merged: Record<string, number> = { ZAR: 1 };
  const settled = await Promise.allSettled([frankfurterRates(), openErRates()]);
  for (const result of settled) {
    if (result.status !== "fulfilled") continue;
    for (const [code, rate] of Object.entries(result.value)) {
      if (typeof rate === "number" && rate > 0 && merged[code] == null) {
        merged[code] = rate;
      }
    }
  }
  merged.ZAR = 1;
  ratesMemo = { at: Date.now(), rates: merged };
  return merged;
}

function pickRate(
  currency: string,
  rates: Record<string, number>
): { currency: string; rate: number } {
  if (currency === BASE_CURRENCY) return { currency, rate: 1 };
  const direct = rates[currency];
  if (typeof direct === "number" && direct > 0) return { currency, rate: direct };
  if (typeof rates.USD === "number" && rates.USD > 0) {
    return { currency: "USD", rate: rates.USD };
  }
  return { currency: BASE_CURRENCY, rate: 1 };
}

export async function GET(request: NextRequest) {
  const h = await headers();
  const jar = await cookies();
  const wanted = (
    request.nextUrl.searchParams.get("currency") ||
    jar.get(CURRENCY_COOKIE)?.value ||
    ""
  )
    .trim()
    .toUpperCase();
  const override = isKnownCurrency(wanted) ? wanted : null;

  const country = await detectVisitorCountry(h);
  const detected = currencyForCountry(country);
  const requested = override || detected;

  const payload = {
    country,
    currency: BASE_CURRENCY,
    rate: 1,
    locale: localeForCurrency(BASE_CURRENCY),
    rates: { ZAR: 1 } as Record<string, number>,
  };

  try {
    const rates = await ratesFromZar();
    const picked = pickRate(requested, rates);
    payload.currency = picked.currency;
    payload.rate = picked.rate;
    payload.locale = localeForCurrency(picked.currency);
    payload.rates = keepSwitcherRates(rates, [picked.currency, requested, detected]);
  } catch {
    if (requested === BASE_CURRENCY) {
      payload.currency = BASE_CURRENCY;
    }
  }

  const res = NextResponse.json(payload);
  res.headers.set("Cache-Control", "private, no-store");
  if (override) {
    res.cookies.set(CURRENCY_COOKIE, override, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return res;
}
