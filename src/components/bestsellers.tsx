"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCatalog } from "@/lib/catalog-context";
import { ProductCard } from "./product-card";

/** Named house bottles, not a review-count shuffle. */
const BESTSELLER_SKUS = [
  "1QH6L775RL800", // Heartleaf foam
  "1QH6M7843L800", // Niacinamide 10 TXA 4
  "1QH6I18DRL800", // Watery sun gel
  "1QH6L6HCJL800", // Heartleaf cleansing oil
  "1QH6I4NT7L800", // Plum peptide booster
  "1QH6M5R3BL800", // Collagen retinol gua sha cream
  "1QH6JCCVFL800", // Juicy lasting tint
  "1QH6L0LKVL800", // PDRN hydrating mist
] as const;

export function Bestsellers() {
  const { products } = useCatalog();
  const bySku = new Map(products.map((p) => [p.sku, p]));
  const bestsellers = BESTSELLER_SKUS.map((sku) => bySku.get(sku)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14"
        >
          <div className="min-w-0">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
              Bestsellers
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium">
              The bottles people keep
            </h2>
            <p className="mt-3 text-sm text-muted-foreground max-w-md leading-relaxed">
              Heartleaf foam, niacinamide for marks, watery SPF, peptide, cream,
              tint. The core of the house.
            </p>
          </div>
          <Link
            href="/shop?category=skincare"
            className="hidden sm:inline-flex items-center gap-2 text-sm tracking-wide uppercase text-accent font-medium hover:text-accent-dark transition-colors"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
          {bestsellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
