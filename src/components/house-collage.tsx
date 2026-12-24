"use client";

import Image from "next/image";
import Link from "next/link";
import { HOUSE_COLLAGE } from "@/lib/house-collage";
import { cn } from "@/lib/utils";

export function HouseCollage() {
  return (
    <section
      className="shelf-field border-y border-black/20 overflow-hidden"
      aria-label="The Korean edit from Lorraine Beauté"
    >
      <div className="relative z-[2] px-5 sm:px-6 pt-7 pb-4 sm:pt-9 sm:pb-5 max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] tracking-[0.28em] sm:tracking-[0.34em] uppercase text-[#d4b07a] mb-2 drop-shadow-[0_1px_8px_rgba(40,12,8,0.65)]">
            The house
          </p>
          <h2 className="font-serif text-[1.85rem] sm:text-4xl font-medium text-[#f4eee6] drop-shadow-[0_2px_10px_rgba(40,12,8,0.7)]">
            The Korean edit, on the shelf
          </h2>
        </div>
        <Link
          href="/shop"
          className="text-[11px] tracking-[0.18em] uppercase font-medium text-[#f4eee6]/85 hover:text-[#d4b07a] transition-colors"
        >
          Shop the house
        </Link>
      </div>
      <ul className="shelf-collage">
        {HOUSE_COLLAGE.map((tile) => (
          <li
            key={tile.sku}
            className={cn("shelf-tile", `shelf-${tile.size}`)}
            style={{
              transform: `rotate(${tile.rot}deg)`,
              zIndex: tile.z,
            }}
          >
            <Link href={tile.href} className="absolute inset-0 group">
              <Image
                src={tile.src}
                alt={tile.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 768px) 30vw, 12vw"
              />
              <span className="sr-only">{tile.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
