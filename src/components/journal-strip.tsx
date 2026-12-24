import Image from "next/image";
import Link from "next/link";
import { JOURNAL } from "@/data/journal";

export function JournalStrip() {
  return (
    <section className="py-16 sm:py-24 border-y border-border/70 bg-paper">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.32em] uppercase text-gold mb-3">Journal</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
              How to choose the ritual for your skin
            </h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Marks, pores, oil, barrier, sun. Written for the shopper.
            </p>
          </div>
          <Link
            href="/journal"
            className="text-xs tracking-[0.18em] uppercase text-accent hover:text-accent-dark"
          >
            All notes
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {JOURNAL.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#2a2422] mb-3">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="font-serif text-xl leading-snug group-hover:text-accent transition-colors">
                {article.cardTitle}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
