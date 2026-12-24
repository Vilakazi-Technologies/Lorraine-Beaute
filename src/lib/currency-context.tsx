"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CURRENCY } from "@/lib/utils";
import {
  BASE_CURRENCY,
  convertFromZar,
  formatMoney,
  isKnownCurrency,
  localeForCurrency,
  persistCurrencyChoice,
  readPersistedCurrency,
  SWITCHER_CURRENCIES,
  type FxSnapshot,
} from "@/lib/geo-currency";

const FALLBACK: FxSnapshot = {
  country: "ZA",
  currency: BASE_CURRENCY,
  rate: 1,
  locale: "en-ZA",
  rates: { ZAR: 1 },
};

type CurrencyApi = FxSnapshot & {
  format: (zarAmount: number) => string;
  formatZar: (zarAmount: number) => string;
  isZar: boolean;
  ready: boolean;
  setCurrency: (code: string) => void;
  switcherCurrencies: string[];
};

const CurrencyContext = createContext<CurrencyApi>({
  ...FALLBACK,
  format: (zar) => formatMoney(zar, BASE_CURRENCY, "en-ZA"),
  formatZar: (zar) => formatMoney(zar, BASE_CURRENCY, "en-ZA"),
  isZar: true,
  ready: false,
  setCurrency: () => undefined,
  switcherCurrencies: [...SWITCHER_CURRENCIES],
});

function applyCurrency(snapshot: FxSnapshot, code: string): FxSnapshot {
  const next = code.trim().toUpperCase();
  if (!isKnownCurrency(next)) return snapshot;
  const rate = next === BASE_CURRENCY ? 1 : snapshot.rates?.[next];
  if (next !== BASE_CURRENCY && !(typeof rate === "number" && rate > 0)) {
    return snapshot;
  }
  return {
    ...snapshot,
    currency: next,
    rate: next === BASE_CURRENCY ? 1 : (rate as number),
    locale: localeForCurrency(next),
  };
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [fx, setFx] = useState<FxSnapshot>(FALLBACK);
  const [ready, setReady] = useState(false);

  const load = useCallback(async (preferred?: string | null) => {
    const choice = preferred || readPersistedCurrency();
    const url = choice ? `/api/fx?currency=${encodeURIComponent(choice)}` : "/api/fx";
    const res = await fetch(url, { credentials: "same-origin", cache: "no-store" });
    const data = (await res.json()) as FxSnapshot;
    if (!data?.currency || typeof data.rate !== "number") {
      throw new Error("FX_BAD_PAYLOAD");
    }
    const snapshot: FxSnapshot = {
      country: data.country || "ZA",
      currency: data.currency,
      rate: data.rate,
      locale: data.locale || localeForCurrency(data.currency),
      rates: data.rates && typeof data.rates === "object" ? { ZAR: 1, ...data.rates } : { ZAR: 1 },
    };
    if (choice && isKnownCurrency(choice)) {
      return applyCurrency(snapshot, choice);
    }
    return snapshot;
  }, []);

  useEffect(() => {
    let cancelled = false;
    load()
      .then((snapshot) => {
        if (!cancelled) setFx(snapshot);
      })
      .catch(() => {
        if (!cancelled) setFx(FALLBACK);
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [load]);

  const setCurrency = useCallback(
    (code: string) => {
      const next = code.trim().toUpperCase();
      if (!isKnownCurrency(next)) return;
      persistCurrencyChoice(next);
      setFx((prev) => applyCurrency(prev, next));
      load(next)
        .then((snapshot) => setFx(snapshot))
        .catch(() => undefined);
    },
    [load]
  );

  const value = useMemo<CurrencyApi>(() => {
    const isZar = fx.currency === BASE_CURRENCY;
    const extras = (SWITCHER_CURRENCIES as readonly string[]).includes(fx.currency)
      ? []
      : [fx.currency];
    return {
      ...fx,
      isZar,
      ready,
      setCurrency,
      switcherCurrencies: [...SWITCHER_CURRENCIES, ...extras],
      formatZar: (zarAmount: number) => formatMoney(zarAmount, BASE_CURRENCY, "en-ZA"),
      format: (zarAmount: number) =>
        formatMoney(convertFromZar(zarAmount, fx.rate, fx.currency), fx.currency, fx.locale),
    };
  }, [fx, ready, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}

/** Shopper display. Catalog amounts stay in ZAR in data. */
export function useFormatPrice() {
  const { format } = useCurrency();
  return format;
}

export { CURRENCY };
