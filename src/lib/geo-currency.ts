/** Shop prices are stored in ZAR. Display converts from this base. Checkout still settles in ZAR. */

export const BASE_CURRENCY = "ZAR";
export const CURRENCY_COOKIE = "lb_currency";
export const CURRENCY_STORAGE_KEY = "lb_currency";

const EUROZONE = new Set([
  "AT",
  "BE",
  "CY",
  "DE",
  "EE",
  "ES",
  "FI",
  "FR",
  "GR",
  "HR",
  "IE",
  "IT",
  "LT",
  "LU",
  "LV",
  "MT",
  "NL",
  "PT",
  "SI",
  "SK",
]);

const COUNTRY_CURRENCY: Record<string, string> = {
  ZA: "ZAR",
  NA: "ZAR",
  LS: "ZAR",
  SZ: "ZAR",
  BW: "ZAR",
  MZ: "ZAR",
  GB: "GBP",
  US: "USD",
  CA: "CAD",
  AU: "AUD",
  NZ: "NZD",
  JP: "JPY",
  KR: "KRW",
  SG: "SGD",
  HK: "HKD",
  TW: "TWD",
  IN: "INR",
  BR: "BRL",
  MX: "MXN",
  AR: "ARS",
  CL: "CLP",
  CO: "COP",
  CH: "CHF",
  SE: "SEK",
  NO: "NOK",
  DK: "DKK",
  PL: "PLN",
  CZ: "CZK",
  HU: "HUF",
  RO: "RON",
  BG: "BGN",
  TR: "TRY",
  TH: "THB",
  MY: "MYR",
  PH: "PHP",
  ID: "IDR",
  VN: "VND",
  IL: "ILS",
  CN: "CNY",
  AE: "AED",
  SA: "SAR",
  QA: "QAR",
  KW: "KWD",
  BH: "BHD",
  OM: "OMR",
  NG: "NGN",
  KE: "KES",
  GH: "GHS",
  EG: "EGP",
  TZ: "TZS",
  UG: "UGX",
  RW: "RWF",
  ZM: "ZMW",
};

const LOCALES: Record<string, string> = {
  ZAR: "en-ZA",
  USD: "en-US",
  GBP: "en-GB",
  EUR: "en-IE",
  AUD: "en-AU",
  CAD: "en-CA",
  NZD: "en-NZ",
  JPY: "ja-JP",
  KRW: "ko-KR",
  SGD: "en-SG",
  HKD: "en-HK",
  TWD: "zh-TW",
  INR: "en-IN",
  BRL: "pt-BR",
  MXN: "es-MX",
  ARS: "es-AR",
  CLP: "es-CL",
  COP: "es-CO",
  CHF: "de-CH",
  SEK: "sv-SE",
  NOK: "nb-NO",
  DKK: "da-DK",
  PLN: "pl-PL",
  CZK: "cs-CZ",
  HUF: "hu-HU",
  RON: "ro-RO",
  BGN: "bg-BG",
  TRY: "tr-TR",
  THB: "th-TH",
  MYR: "en-MY",
  PHP: "en-PH",
  IDR: "id-ID",
  VND: "vi-VN",
  ILS: "he-IL",
  CNY: "zh-CN",
  AED: "en-AE",
  SAR: "en-SA",
  QAR: "en-QA",
  KWD: "en-KW",
  BHD: "en-BH",
  OMR: "en-OM",
  NGN: "en-NG",
  KES: "en-KE",
  GHS: "en-GH",
  EGP: "en-EG",
  TZS: "en-TZ",
  UGX: "en-UG",
  RWF: "en-RW",
  ZMW: "en-ZM",
};

/** Currencies the switcher offers. IP detection may pick others if FX has a rate. */
export const SWITCHER_CURRENCIES = [
  "ZAR",
  "USD",
  "EUR",
  "GBP",
  "AED",
  "NGN",
  "KES",
  "AUD",
  "CAD",
  "NZD",
  "JPY",
  "INR",
  "SGD",
  "CHF",
  "SAR",
  "GHS",
] as const;

const ZERO_DECIMAL = new Set(["ZAR", "JPY", "KRW", "VND", "CLP", "UGX", "RWF"]);

export type FxSnapshot = {
  country: string;
  currency: string;
  rate: number;
  locale: string;
  rates?: Record<string, number>;
};

export function currencyForCountry(country: string | null | undefined): string {
  const code = (country || "ZA").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || code === "XX" || code === "T1") {
    return BASE_CURRENCY;
  }
  if (EUROZONE.has(code)) return "EUR";
  return COUNTRY_CURRENCY[code] || BASE_CURRENCY;
}

export function localeForCurrency(currency: string): string {
  return LOCALES[currency] || "en-US";
}

export function isKnownCurrency(code: string | null | undefined): code is string {
  if (!code) return false;
  const c = code.trim().toUpperCase();
  return c === BASE_CURRENCY || c in LOCALES;
}

export function formatMoney(amount: number, currency: string, locale: string) {
  const zeroDecimal = ZERO_DECIMAL.has(currency);
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: zeroDecimal ? 0 : 2,
      maximumFractionDigits: zeroDecimal ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(zeroDecimal ? 0 : 2)}`;
  }
}

export function convertFromZar(zar: number, rate: number, currency: string) {
  if (currency === BASE_CURRENCY || !rate) return zar;
  return zar * rate;
}

export function parseCurrencyCookie(cookieHeader: string | null | undefined): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/(?:^|;\s*)lb_currency=([A-Za-z]{3})/);
  const code = match?.[1]?.toUpperCase();
  return isKnownCurrency(code) ? code : null;
}

export function persistCurrencyChoice(code: string) {
  const value = code.trim().toUpperCase();
  if (!isKnownCurrency(value) || typeof document === "undefined") return;
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, value);
  } catch {
    /* private mode */
  }
  document.cookie = `${CURRENCY_COOKIE}=${value}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function readPersistedCurrency(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (isKnownCurrency(stored)) return stored.trim().toUpperCase();
  } catch {
    /* private mode */
  }
  return parseCurrencyCookie(document.cookie);
}

export function clearPersistedCurrency() {
  if (typeof document === "undefined") return;
  try {
    localStorage.removeItem(CURRENCY_STORAGE_KEY);
  } catch {
    /* private mode */
  }
  document.cookie = `${CURRENCY_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
