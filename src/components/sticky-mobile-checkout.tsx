"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Product } from "@/lib/products";
import { useFormatPrice } from "@/lib/currency-context";
import { useCart } from "@/lib/cart-context";

interface StickyMobileCheckoutProps {
  product: Product;
  quantity: number;
}

export function StickyMobileCheckout({ product, quantity }: StickyMobileCheckoutProps) {
  const { addItem, openCart } = useCart();
  const formatPrice = useFormatPrice();
  const router = useRouter();

  const lineTotal = product.price * quantity;

  useEffect(() => {
    document.body.classList.add("has-mobile-buy");
    return () => document.body.classList.remove("has-mobile-buy");
  }, []);

  return (
    <div className="glass-nav fixed bottom-0 inset-x-0 z-[90] lg:hidden px-3 sm:px-4 py-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]">
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative w-10 h-12 sm:w-12 sm:h-14 rounded-sm overflow-hidden bg-muted shrink-0">
          <Image src={product.image} alt="" fill className="object-cover" sizes="48px" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium truncate">{product.name}</p>
          <p className="text-accent font-semibold text-sm">{formatPrice(lineTotal)}</p>
        </div>
        <button
          type="button"
          onClick={() => {
            addItem(product, quantity);
            openCart();
          }}
          className="shrink-0 h-9 px-4 bg-muted text-foreground text-[10px] tracking-[0.12em] uppercase font-medium rounded-full"
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => {
            addItem(product, quantity);
            router.push("/checkout");
          }}
          className="shrink-0 h-9 px-5 bg-accent text-white text-[10px] tracking-[0.12em] uppercase font-medium rounded-full"
        >
          Buy Now
        </button>
      </div>
      <Link
        href="/checkout"
        className="sr-only"
      >
        Checkout
      </Link>
    </div>
  );
}
