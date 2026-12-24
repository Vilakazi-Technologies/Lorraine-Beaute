import Image from "next/image";
import { LIFESTYLE_GROUP } from "@/lib/lifestyle-stills";

export function LifestyleGroup() {
  return (
    <section className="bg-paper border-t border-border/40" aria-label="The house, at the table">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <p className="text-[10px] tracking-[0.32em] uppercase text-gold mb-2">The house</p>
        <h2 className="font-serif text-2xl sm:text-3xl font-medium mb-6 sm:mb-8">
          The ritual, shared.
        </h2>
        <div className="relative aspect-[16/9] min-h-[280px] overflow-hidden bg-[#f2ebe2]">
          <Image
            src={LIFESTYLE_GROUP}
            alt="Five women at a cream stone table using cream, serum, gua sha, and tint"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </div>
    </section>
  );
}
