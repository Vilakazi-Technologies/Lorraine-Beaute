"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CAMPAIGN_GREEN_CLEANSE,
  CAMPAIGN_ROSE_SERUM,
  CAMPAIGN_CREAM_SMEAR,
} from "@/lib/products";
import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";
import type { ReactNode } from "react";

const notes: { kicker: string; title: string; body: ReactNode }[] = [
  {
    kicker: "Range",
    title: "Anua, Isntree, rom&nd, and the prestige houses",
    body: "Heartleaf for congestion, niacinamide for marks, watery SPF, colour, Laneige, Sulwhasoo. Only bottles we can ship.",
  },
  {
    kicker: "Delivery",
    title: "Worldwide from this shop",
    body: (
      <>
        Prices show in your currency. Payment is taken in rand.{" "}
        <ComplimentaryShippingSentence worldwide={false} /> Rates for your address show at
        checkout.
      </>
    ),
  },
  {
    kicker: "After purchase",
    title: "If a product does not suit you",
    body: "Unopened items can be returned within 30 days. If you used a formula as directed and it still does not work, contact us with your order number. After a review we issue 30% off the next order.",
  },
];

export function RitualRead() {
  return (
    <section className="py-20 sm:py-28 bg-cream/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5 ritual-collage">
            <figure className="ritual-collage-a relative overflow-hidden bg-[#cfc6b8]">
              <Image
                src={CAMPAIGN_GREEN_CLEANSE}
                alt="Heartleaf foam on stone"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </figure>
            <figure className="ritual-collage-b relative overflow-hidden bg-[#cfc6b8]">
              <Image
                src={CAMPAIGN_ROSE_SERUM}
                alt="Niacinamide serum on stone"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </figure>
            <figure className="ritual-collage-c relative overflow-hidden bg-[#cfc6b8]">
              <Image
                src={CAMPAIGN_CREAM_SMEAR}
                alt="Watery sun gel on stone"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 22vw"
              />
            </figure>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[10px] sm:text-xs tracking-[0.32em] uppercase text-gold mb-3">
              Lorraine Beauté
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight mb-6">
              What we sell
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10 max-w-xl">
              Certified Korean skincare and colour, priced for your currency, delivered
              internationally. Product pages list ingredients, use, and typical
              timelines.
            </p>
            <ol className="space-y-8">
              {notes.map((note, i) => (
                <li key={note.kicker} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-6">
                  <span className="font-serif text-2xl text-accent/70 w-8">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-muted-foreground mb-1">
                      {note.kicker}
                    </p>
                    <h3 className="font-serif text-2xl mb-2">{note.title}</h3>
                    <p className="text-sm sm:text-[0.95rem] leading-relaxed text-foreground/80">
                      {note.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <Link
              href="/journal"
              className="inline-flex mt-10 text-xs tracking-[0.18em] uppercase text-accent hover:text-accent-dark"
            >
              Continue in the journal
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
