"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useCatalog } from "@/lib/catalog-context";
import { isFragranceProduct } from "@/lib/fragrance";
import { FragranceCompareCard, FragranceLegalNote } from "@/components/fragrance-compare";
import { FragranceDeliveryNotice } from "@/components/fragrance-delivery-notice";
import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";

const PAGE_SIZE = 48;

export function FragrancesIndex() {
  const { products, loading } = useCatalog();
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const fragrances = products.filter(isFragranceProduct);
  const brands = useMemo(() => {
    const set = new Set(fragrances.map((p) => p.brand).filter(Boolean) as string[]);
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [fragrances]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return fragrances.filter((p) => {
      if (brand !== "all" && p.brand !== brand) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.brand} ${p.fragrance?.inspiredBy ?? ""} ${p.fragrance?.inspiredByHouse ?? ""} ${p.fragrance?.scentFamily ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [fragrances, query, brand]);

  const shown = filtered.slice(0, visible);

  return (
    <main className="py-10 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 sm:mb-14 max-w-2xl mx-auto"
        >
          <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">
            The fragrance aisle
          </p>
          <h1 className="font-serif text-[1.85rem] sm:text-4xl lg:text-[3.15rem] font-medium mb-4">
            Fragrances
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Dubai houses we sell, shown next to the designer scent each one is
            inspired by, so you know what to expect.{" "}
            <ComplimentaryShippingSentence />
          </p>
        </motion.div>

        {!loading && fragrances.length > 0 ? (
          <FragranceDeliveryNotice className="max-w-2xl mx-auto mb-8 text-center" />
        ) : null}

        {!loading && fragrances.length > 0 ? (
          <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-8">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              placeholder="Search clone, house, or inspired-by"
              className="flex-1 border border-border rounded-full px-4 py-2.5 text-sm bg-background focus:outline-none focus:border-accent"
            />
            <select
              value={brand}
              onChange={(e) => {
                setBrand(e.target.value);
                setVisible(PAGE_SIZE);
              }}
              className="border border-border rounded-full px-4 py-2.5 text-sm bg-background focus:outline-none focus:border-accent sm:min-w-[12rem]"
            >
              <option value="all">All houses ({fragrances.length})</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <p className="text-xs text-muted-foreground mb-6">
          {loading
            ? "Loading catalog…"
            : `${filtered.length} bottle${filtered.length === 1 ? "" : "s"}${
                shown.length < filtered.length ? `, showing ${shown.length}` : ""
              }`}
        </p>

        {loading ? (
          <p className="text-center text-muted-foreground py-20">Loading catalog…</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {shown.map((product, i) => (
              <FragranceCompareCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        {!loading && shown.length < filtered.length ? (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setVisible((n) => n + PAGE_SIZE)}
              className="px-8 py-3 bg-foreground text-background text-xs tracking-[0.15em] uppercase font-medium hover:bg-accent transition-colors"
            >
              Load more
            </button>
          </div>
        ) : null}

        {!loading && fragrances.length === 0 ? (
          <p className="text-center text-muted-foreground py-20">
            The fragrance aisle is restocking. Shop Korean skincare in the meantime.
          </p>
        ) : null}

        <FragranceLegalNote className="mt-12 max-w-2xl mx-auto text-center" />
      </div>
    </main>
  );
}
