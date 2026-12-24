"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_CONCERN_STILLS } from "@/lib/homepage-stills";

export function ConcernRow() {
  return (
    <section className="border-y border-border/70 bg-background">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-14">
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium mb-8 sm:mb-10">
          Shop by concern
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOME_CONCERN_STILLS.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/shop?concern=${item.slug}`}
                className="block h-full border border-border/80 bg-paper hover:border-accent/40 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[16/10] bg-[#efe8dc]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="px-5 py-5">
                  <p className="font-serif text-xl sm:text-2xl">{item.label}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-snug">{item.purpose}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
