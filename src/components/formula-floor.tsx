"use client";

import Image from "next/image";
import Link from "next/link";
import { HOME_FORMULA_STILLS } from "@/lib/homepage-stills";

export function FormulaFloor() {
  return (
    <section className="py-16 sm:py-24 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-14">
          <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
            Shop by formula
          </h2>
          <p className="mt-4 text-sm sm:text-[0.95rem] text-muted-foreground leading-relaxed">
            Foam for congestion. Serum for marks. Gel SPF you will wear. Tint that holds.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {HOME_FORMULA_STILLS.map((item) => (
            <Link key={item.src} href={item.href} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#efe8dc]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <p className="mt-3 font-serif text-xl sm:text-2xl">{item.title}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.caption}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
