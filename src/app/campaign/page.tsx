import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CAMPAIGN_PROOFS } from "@/data/campaign-proofs";

export const metadata: Metadata = {
  title: "The house stills | Lorraine Beauté",
  description:
    "The formulas as Lorraine Beauté photographs them. Shop the bottles that ship today.",
  robots: { index: false, follow: false },
};

export default function CampaignProofsPage() {
  return (
    <main className="bg-paper min-h-screen">
      <section className="border-b border-border/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <p className="text-[10px] tracking-[0.34em] uppercase text-gold mb-5">
            The house
          </p>
          <h1 className="font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight text-foreground max-w-2xl">
            The house stills
          </h1>
          <p className="mt-6 max-w-xl text-sm sm:text-[0.95rem] leading-relaxed text-muted-foreground">
            Anua, Isntree, rom&amp;nd. The formulas as we keep them. Shop the bottles
            that ship today. Complimentary worldwide over R900.
          </p>
          <p className="mt-4 text-[11px] tracking-[0.16em] uppercase text-foreground/55">
            The Korean edit
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-accent text-white px-8 py-4 rounded-full text-sm tracking-[0.14em] uppercase font-medium hover:bg-accent-dark transition-colors"
            >
              Shop the house
            </Link>
            <a
              href="/campaign/lorraine-beaute-proofs.zip"
              download
              className="inline-flex items-center justify-center border border-foreground/20 px-8 py-4 rounded-full text-sm tracking-[0.14em] uppercase font-medium hover:border-foreground transition-colors"
            >
              Download the stills
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
          {CAMPAIGN_PROOFS.map((proof) => (
            <figure key={proof.file} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#2a2422]">
                <Image
                  src={`/campaign/proofs/${proof.file}`}
                  alt={`${proof.brand} ${proof.name}, Lorraine Beauté`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-gold">
                    {proof.brand} · {proof.treatment}
                  </p>
                  <p className="mt-1 font-serif text-lg text-foreground leading-snug">
                    {proof.name}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground tracking-wide">
                    SKU {proof.sku}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] tracking-[0.18em] uppercase text-foreground/40 pt-1">
                  Archive
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
