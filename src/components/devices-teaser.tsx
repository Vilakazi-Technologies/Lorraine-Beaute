"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_DEVICES_STILL } from "@/lib/homepage-stills";
import { useCatalog } from "@/lib/catalog-context";

export function DevicesTeaser() {
  const { products } = useCatalog();
  const tools = products.filter((p) => p.category === "tools");
  const lead = tools[0];

  return (
    <section className="py-16 sm:py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        <div className="relative lg:col-span-5 aspect-[4/5] overflow-hidden bg-[#2a2422]">
          <Image
            src={lead?.image ?? HOME_DEVICES_STILL}
            alt={lead?.name ?? "Tools for the skin"}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>
        <div className="lg:col-span-7">
          <p className="text-[10px] tracking-[0.32em] uppercase text-gold mb-3">Tools</p>
          <h2 className="font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight mb-5">
            {lead ? lead.name : "Tools for the skin"}
          </h2>
          <p className="text-sm sm:text-[0.95rem] leading-relaxed text-background/70 max-w-xl mb-8">
            {lead
              ? lead.description
              : "Parnell under-eye patches and tools from the house, when they are in."}
          </p>
          <Link
            href={lead ? `/product/${lead.slug}` : "/devices"}
            className="inline-flex items-center justify-center border border-gold/50 text-gold px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-gold hover:text-foreground transition-colors"
          >
            {lead ? "Shop this tool" : "Open tools"}
          </Link>
        </div>
      </div>
    </section>
  );
}
