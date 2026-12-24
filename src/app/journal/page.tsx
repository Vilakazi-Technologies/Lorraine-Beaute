import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JOURNAL } from "@/data/journal";
import { BrandMark } from "@/components/brand-mark";

export const metadata: Metadata = {
  title: "Journal | Lorraine Beauté",
  description:
    "How to choose Korean care for marks, pores, oil, barrier, and sun. Written for the shopper, from Lorraine Beauté.",
};

const HERO = JOURNAL[0];

export default function JournalIndexPage() {
  return (
    <main className="bg-paper min-h-screen">
      <section className="relative w-full overflow-hidden bg-[#2a2422] text-white">
        <div className="relative w-full min-h-[32rem] sm:min-h-[28rem] lg:min-h-[32rem]">
          <Image
            src="/campaign/hd/hero-editorial-wide.jpg"
            alt="Niacinamide formula on stone, Lorraine Beauté journal"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917] via-[#1c1917]/45 to-transparent" />
          <div className="absolute inset-0 max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 flex flex-col justify-end">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <BrandMark size={38} className="brightness-110" />
              <p className="text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.34em] uppercase text-white/80">
                Lorraine Beauté · Journal
              </p>
            </div>
            <p className="font-serif italic text-base sm:text-xl text-white/75 mb-2">
              The house journal
            </p>
            <h1 className="font-serif text-[1.85rem] sm:text-5xl lg:text-6xl font-medium leading-[1.05] max-w-3xl">
              How to choose the ritual for your skin
            </h1>
            <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/78">
              Marks, pores, oil, barrier, sun. Korean formulas matched to the job,
              not to a trend.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-wrap gap-3">
              <Link
                href="/journal/k-beauty-master-guide"
                className="inline-flex items-center justify-center bg-white text-[#141210] px-6 py-3 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-gold transition-colors"
              >
                Read the guide
              </Link>
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center border border-white/40 px-6 py-3 text-[11px] tracking-[0.18em] uppercase font-medium text-white hover:border-white transition-colors"
              >
                Take the quiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <Link href={`/journal/${HERO.slug}`} className="group grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16 sm:mb-24">
          <div className="relative lg:col-span-7 aspect-[4/5] sm:aspect-[5/4] overflow-hidden bg-[#2a2422]">
            <Image
              src={HERO.image}
              alt={HERO.imageAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">Lead note</p>
            <h2 className="font-serif text-[1.85rem] sm:text-4xl leading-tight group-hover:text-accent transition-colors">
              {HERO.cardTitle}
            </h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{HERO.dek}</p>
            <p className="mt-6 text-[11px] tracking-[0.18em] uppercase text-accent">Open the note</p>
          </div>
        </Link>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {JOURNAL.slice(1).map((article) => (
            <li key={article.slug}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#2a2422] mb-4">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2">
                  {article.date}
                </p>
                <h2 className="font-serif text-2xl leading-snug group-hover:text-accent transition-colors">
                  {article.cardTitle}
                </h2>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
