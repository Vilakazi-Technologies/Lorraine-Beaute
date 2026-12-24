"use client";

import { useCurrency } from "@/lib/currency-context";
import { cn } from "@/lib/utils";

const NAMES: Record<string, string> = {
  ZAR: "South African Rand",
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  AED: "UAE Dirham",
  NGN: "Nigerian Naira",
  KES: "Kenyan Shilling",
  AUD: "Australian Dollar",
  CAD: "Canadian Dollar",
  NZD: "New Zealand Dollar",
  JPY: "Japanese Yen",
  INR: "Indian Rupee",
  SGD: "Singapore Dollar",
  CHF: "Swiss Franc",
  SAR: "Saudi Riyal",
  GHS: "Ghanaian Cedi",
};

type Tone = "onDark" | "onLight" | "onGoldBar";

export function CurrencySwitcher({
  tone = "onLight",
  className,
}: {
  tone?: Tone;
  className?: string;
}) {
  const { currency, setCurrency, switcherCurrencies } = useCurrency();

  const tones: Record<Tone, string> = {
    onDark:
      "text-white/70 border-white/20 bg-transparent hover:text-white focus:border-gold",
    onLight:
      "text-foreground/70 border-border bg-background hover:text-foreground focus:border-accent",
    onGoldBar:
      "text-gold border-gold/35 bg-[#141210] hover:text-[#efe8dc] focus:border-gold",
  };

  return (
    <label className={cn("inline-flex items-center shrink-0", className)}>
      <span className="sr-only">Currency</span>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
        aria-label="Display currency"
        title="Prices display in this currency. Payment is taken in rand."
        className={cn(
          "appearance-none cursor-pointer rounded-sm border px-2 py-1 pr-6 text-[10px] tracking-[0.16em] uppercase font-medium leading-none",
          "bg-[length:10px_6px] bg-[right_0.4rem_center] bg-no-repeat",
          "focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/70",
          tones[tone]
        )}
        style={{
          backgroundImage:
            tone === "onLight"
              ? "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath fill='%236d6560' d='M0 0h10L5 6z'/%3E%3C/svg%3E\")"
              : "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' fill='none'%3E%3Cpath fill='%23c9a56a' d='M0 0h10L5 6z'/%3E%3C/svg%3E\")",
        }}
      >
        {switcherCurrencies.map((code) => (
          <option key={code} value={code} title={NAMES[code] || code}>
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}
