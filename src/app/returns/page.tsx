import type { Metadata } from "next";
import Link from "next/link";
import { AFTER_USE_POLICY } from "@/lib/promo-codes";
import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";

export const metadata: Metadata = {
  title: "Returns & after-use care | Lorraine Beauté",
  description:
    "30-day returns for unopened items, and 30% off a later order if a used formula still does not suit you, after we speak.",
};

export default function ReturnsPage() {
  return (
    <main className="bg-paper min-h-screen">
      <section className="max-w-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <p className="text-[10px] tracking-[0.34em] uppercase text-gold mb-5">Support</p>
        <h1 className="font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight">Returns &amp; after-use care</h1>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/90">
          <div>
            <h2 className="font-serif text-2xl mb-3">Worldwide delivery</h2>
            <p className="text-muted-foreground">
              We ship worldwide. <ComplimentaryShippingSentence worldwide={false} /> Rates for your
              destination sit at checkout. Parcels leave from the house.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-3">30-day returns</h2>
            <p className="text-muted-foreground">
              Unused, unopened items can come back within 30 days of delivery. Opened skincare is
              harder to restock. If the formula is simply wrong for your face after you used it,
              write to us instead of forcing a used bottle into the parcel stream.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-3">If you used it and you are still unhappy</h2>
            <p className="text-muted-foreground">{AFTER_USE_POLICY}</p>
          </div>
          <p>
            <Link href="/faq" className="text-accent underline underline-offset-4">
              FAQ
            </Link>
            {" · "}
            <Link href="/shop" className="text-accent underline underline-offset-4">
              Shop
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
