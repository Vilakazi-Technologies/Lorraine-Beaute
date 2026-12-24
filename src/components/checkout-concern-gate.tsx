"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/products";
import { SKIN_SHOP_CONCERNS } from "@/lib/shop-concerns";
import {
  cartItemFit,
  loadSavedConcerns,
  loadSiAnalysis,
  saveConcerns,
  type StoredSiAnalysis,
} from "@/lib/skin-concern-store";

export function CheckoutConcernGate({
  items,
  onReadyChange,
}: {
  items: { product: Product }[];
  onReadyChange: (ready: boolean, payload: { concerns: string[]; hasSi: boolean }) => void;
}) {
  const [si, setSi] = useState<StoredSiAnalysis | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const storedSi = loadSiAnalysis();
    setSi(storedSi);
    const saved = loadSavedConcerns();
    setSelected(saved.length ? saved : []);
  }, []);

  const ready = selected.length > 0 && confirmed;

  useEffect(() => {
    onReadyChange(ready, { concerns: selected, hasSi: Boolean(si) });
  }, [ready, selected, si, onReadyChange]);

  const fits = useMemo(
    () =>
      items.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        fit: cartItemFit(item.product, si),
      })),
    [items, si]
  );

  const toggle = (slug: string) => {
    setConfirmed(false);
    setSelected((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      saveConcerns(next);
      return next;
    });
  };

  return (
    <section className="border border-border/80 bg-paper p-5 sm:p-6">
      <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-2">Skin concerns</p>
      <h2 className="font-serif text-2xl mb-2">Confirm what we should follow up on</h2>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">
        Tell us what you are working on, so we can follow up after you have used the formulas.
        Required before you place the order.
      </p>

      {si ? (
        <p className="text-xs text-accent mb-4">
          SI analysis on file{si.skinType ? ` · ${si.skinType} profile` : ""}. Matched bottles
          stay allowed, we only flag anything that sits outside that read.
        </p>
      ) : (
        <p className="text-xs text-muted-foreground mb-4">
          No SI scan on this device. Choose at least one concern, then confirm.
        </p>
      )}

      <fieldset>
        <legend className="sr-only">Skin concerns</legend>
        <div className="flex flex-wrap gap-2">
          {SKIN_SHOP_CONCERNS.map((concern) => {
            const checked = selected.includes(concern.slug);
            return (
              <label
                key={concern.slug}
                className={`cursor-pointer px-4 py-2 rounded-full text-xs tracking-wide border transition-colors ${
                  checked
                    ? "bg-accent text-white border-accent"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={checked}
                  onChange={() => toggle(concern.slug)}
                />
                {concern.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {si && (
        <ul className="mt-5 space-y-2">
          {fits.map((row) => (
            <li key={row.id} className="text-sm flex gap-2">
              <span
                className={
                  row.fit === "matched" ? "text-sage" : "text-accent"
                }
              >
                {row.fit === "matched" ? "Matches your SI results" : "Off your SI routine"}
              </span>
              <span className="text-muted-foreground">{row.name}</span>
            </li>
          ))}
        </ul>
      )}

      <label className="mt-5 flex items-start gap-3 text-sm leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          className="mt-1"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          aria-required
        />
        <span>
          I confirm {selected.length ? "these concerns" : "my skin concerns"} so Lorraine Beauté
          can follow up after use.
        </span>
      </label>
    </section>
  );
}
