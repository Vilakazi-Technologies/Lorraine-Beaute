"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { FRAGRANCE_LEGAL, fragranceInspiredLine } from "@/lib/fragrance";
import { useFormatPrice } from "@/lib/currency-context";
import { useCart } from "@/lib/cart-context";
import { productPurpose } from "@/lib/product-purpose";
import { cn } from "@/lib/utils";

export function FragrancePairVisual({
  product,
  size = "card",
}: {
  product: Product;
  size?: "card" | "pdp";
}) {
  const f = product.fragrance;
  if (!f) return null;
  const tall = size === "pdp";

  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-px bg-border/80",
        tall ? "min-h-[22rem] sm:min-h-[28rem]" : "min-h-[13.5rem] sm:min-h-[16rem]"
      )}
    >
      <figure className="relative bg-[#f4eee4] flex flex-col">
        <div className={cn("relative flex-1", tall ? "min-h-[18rem]" : "min-h-[10.5rem]")}>
          <Image
            src={product.image}
            alt={`${product.name}, the bottle we sell`}
            fill
            className="object-contain p-4 sm:p-6"
            sizes={tall ? "(max-width: 768px) 50vw, 420px" : "(max-width: 768px) 50vw, 280px"}
          />
        </div>
        <figcaption className="px-3 pb-3 pt-1 text-center">
          <p className="text-[9px] tracking-[0.22em] uppercase text-gold">We sell</p>
          <p className="text-[11px] sm:text-xs text-foreground mt-0.5 leading-snug">
            {product.brand}
          </p>
        </figcaption>
      </figure>
      <figure className="relative bg-[#ece6dc] flex flex-col">
        <div className={cn("relative flex-1", tall ? "min-h-[18rem]" : "min-h-[10.5rem]")}>
          <Image
            src={f.inspiredByImage}
            alt={`Inspired by ${f.inspiredByHouse} ${f.inspiredBy}. Editorial comparison, not for sale.`}
            fill
            className="object-contain p-4 sm:p-6"
            sizes={tall ? "(max-width: 768px) 50vw, 420px" : "(max-width: 768px) 50vw, 280px"}
          />
        </div>
        <figcaption className="px-3 pb-3 pt-1 text-center">
          <p className="text-[9px] tracking-[0.22em] uppercase text-silver">Inspired by</p>
          <p className="text-[11px] sm:text-xs text-foreground mt-0.5 leading-snug">
            {f.inspiredByHouse} {f.inspiredBy}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}

export function FragranceCompareCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const f = product.fragrance;
  const formatPrice = useFormatPrice();
  const { addItem } = useCart();
  if (!f) return null;

  return (
    <article
      className="group border border-border/80 bg-paper hover:border-gold/50 transition-colors"
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <Link href={`/product/${product.slug}`} className="block">
        <FragrancePairVisual product={product} />
        <div className="px-4 sm:px-5 py-4 space-y-2">
          <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
            {f.scentFamily}
          </p>
          <h3 className="font-serif text-xl sm:text-2xl leading-snug group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground">{fragranceInspiredLine(product)}</p>
          <p className="text-sm text-foreground/80 leading-snug line-clamp-2">
            {productPurpose(product)}
          </p>
          <p className="text-xs text-muted-foreground">
            {f.size} · {f.concentration}
          </p>
          <div className="flex items-baseline gap-2 pt-1">
            <span className="font-medium">{formatPrice(product.price)}</span>
            {product.compareAtPrice ? (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
      <div className="px-4 sm:px-5 pb-4">
        <button
          type="button"
          onClick={() => addItem(product)}
          className="w-full bg-foreground text-background py-3 text-xs tracking-[0.15em] uppercase font-medium hover:bg-accent transition-colors"
        >
          Add to bag
        </button>
      </div>
    </article>
  );
}

export function FragranceCompareBlock({ product }: { product: Product }) {
  const f = product.fragrance;
  if (!f) return null;

  return (
    <section className="mt-10 mb-4 border border-gold/35 bg-cream/60">
      <div className="px-4 sm:px-6 pt-5 pb-3">
        <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-1">
          What to expect
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl leading-tight">
          {product.name}{" "}
          <span className="text-muted-foreground font-normal">inspired by</span>{" "}
          {f.inspiredByHouse} {f.inspiredBy}
        </h2>
        <p className="text-sm text-muted-foreground mt-2 max-w-2xl leading-relaxed">
          {FRAGRANCE_LEGAL}
        </p>
      </div>
      <FragrancePairVisual product={product} size="pdp" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 sm:px-6 py-6">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">
            Top
          </p>
          <p className="text-sm leading-relaxed">{f.notes.top}</p>
        </div>
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">
            Heart
          </p>
          <p className="text-sm leading-relaxed">{f.notes.heart}</p>
        </div>
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">
            Base
          </p>
          <p className="text-sm leading-relaxed">{f.notes.base}</p>
        </div>
      </div>
    </section>
  );
}

export function FragranceLegalNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-xs text-muted-foreground leading-relaxed", className)}>
      {FRAGRANCE_LEGAL}
    </p>
  );
}
