import Image from "next/image";
import { LIFESTYLE_CAST } from "@/lib/lifestyle-stills";

export function LifestyleCast() {
  return (
    <section className="py-7 sm:py-10 bg-paper border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-[10px] tracking-[0.32em] uppercase text-gold mb-2">The house</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium">Four faces, one atelier.</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            Black, Coloured, White, and Korean, the same room as the hero still.
          </p>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {LIFESTYLE_CAST.map((still) => (
            <li key={still.src}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[#2a2422]">
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <p className="mt-2 text-[10px] tracking-[0.18em] uppercase text-muted-foreground">
                {still.caption}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
