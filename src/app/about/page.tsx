import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { LetterSeal } from "@/components/letter-seal";
import {
  OUR_STORY_CLOSE,
  OUR_STORY_HEADER,
  OUR_STORY_PROMISE_TITLE,
  OUR_STORY_PROMISES,
  OUR_STORY_SECTIONS,
} from "@/data/our-story";
import { SHOW_LETTER, SHOW_SI } from "@/lib/preview-flags";
import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";

export const metadata: Metadata = {
  title: "Our story | Lorraine Beauté",
  description:
    "The Glow You Deserve, Backed by Real Science. Silindile founded Lorraine Beauté to make authentic Korean skincare affordable, accessible, and safe.",
};

const STILLS = [
  {
    src: "/campaign/hd/rock-oil-b.jpg",
    alt: "Heartleaf cleansing oil smear on taupe stone",
    caption: "Heartleaf oil, the first cleanse",
  },
  {
    src: "/campaign/hd/rock-sunstick-c.jpg",
    alt: "Glow sun stick lying on honey limestone",
    caption: "Glow stick for the hours outdoors",
  },
  {
    src: "/campaign/hd/rock-sungel-c.jpg",
    alt: "Sun gel tube lying on blush sandstone",
    caption: "Watery SPF you will wear",
  },
  {
    src: "/campaign/hd/heartleaf-oil-on-rock.jpg",
    alt: "Heartleaf oil on warm rock",
    caption: "Double cleanse, as it should be",
  },
  {
    src: "/campaign/hd/mugwort-mask-overhead.jpg",
    alt: "Mugwort gauze mask overhead",
    caption: "Mugwort for days the face says stop",
  },
  {
    src: "/campaign/hd/glow-sunstick-overhead.jpg",
    alt: "Glow sun stick overhead",
    caption: "SPF without a liquid",
  },
];

const [battle, koreanSecret, whyItMatters] = OUR_STORY_SECTIONS;

export default function AboutPage() {
  return (
    <main className="bg-paper min-h-screen">
      <section className="relative w-full overflow-hidden bg-[#141210] text-white">
        <div className="relative w-full min-h-[30rem] sm:min-h-[28rem] lg:min-h-[32rem]">
          <Image
            src="/campaign/hd/hero-about-wide.jpg"
            alt="Korean formulas on honey stone, Lorraine Beauté"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/40 to-transparent" />
          <div className="absolute inset-0 max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 flex flex-col justify-end">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <BrandMark size={40} className="brightness-110" />
              <p className="text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.34em] uppercase text-white/80">
                Lorraine Beauté · Our story
              </p>
            </div>
            <h1 className="font-serif text-[1.85rem] sm:text-5xl lg:text-6xl font-medium leading-[1.05] max-w-3xl">
              {OUR_STORY_HEADER}
            </h1>
            <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-white/82">
              {OUR_STORY_CLOSE} <ComplimentaryShippingSentence />
            </p>
            <div className="mt-5 sm:mt-6 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-white text-[#141210] px-6 py-3 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-gold transition-colors"
              >
                Shop the house
              </Link>
              <Link
                href="/shop?concern=pores"
                className="inline-flex items-center justify-center border border-white/40 px-6 py-3 text-[11px] tracking-[0.18em] uppercase font-medium text-white hover:border-white transition-colors"
              >
                Shop by concern
              </Link>
            </div>
          </div>
        </div>
      </section>

      {SHOW_LETTER ? <LetterSeal /> : null}

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="relative lg:col-span-6 aspect-[4/5] overflow-hidden bg-[#2a2422]">
          <Image
            src="/campaign/hd/plum-peptide-on-pebbles.jpg"
            alt="Anua niacinamide serum on stone"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="lg:col-span-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">The founder</p>
          <h2 className="font-serif text-[1.85rem] sm:text-4xl font-medium leading-tight mb-6">
            {battle.title}
          </h2>
          {battle.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-[0.95rem] leading-relaxed text-muted-foreground mb-5"
            >
              {paragraph}
            </p>
          ))}
          <h3 className="font-serif text-2xl font-medium mb-4">{koreanSecret.title}</h3>
          {koreanSecret.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="text-[0.95rem] leading-relaxed text-muted-foreground mb-5 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-cream/60 border-y border-border/50">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">Why it matters</p>
          <h2 className="font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight max-w-3xl">
            {whyItMatters.title}
          </h2>
          {whyItMatters.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 40)}
              className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground"
            >
              {paragraph}
            </p>
          ))}
          <h3 className="font-serif text-2xl sm:text-3xl font-medium mt-12 mb-6">
            {OUR_STORY_PROMISE_TITLE}
          </h3>
          <div className="mt-4 grid sm:grid-cols-3 gap-8">
            {OUR_STORY_PROMISES.map((promise) => (
              <div key={promise.title}>
                <h3 className="font-serif text-xl mb-3">{promise.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {promise.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
            {OUR_STORY_CLOSE}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium">The formulas we keep</h2>
          <Link href="/journal" className="text-[11px] tracking-[0.18em] uppercase text-accent">
            Read the journal
          </Link>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7">
          {STILLS.map((still) => (
            <li key={still.src} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#f6f3ee]">
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <p className="mt-3 font-serif text-lg">{still.caption}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-col sm:flex-row gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center bg-foreground text-background px-8 py-4 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-accent transition-colors"
          >
            Shop the house
          </Link>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center border border-foreground/25 px-8 py-4 text-[11px] tracking-[0.18em] uppercase font-medium hover:border-foreground transition-colors"
          >
            Find your ritual
          </Link>
          {SHOW_SI ? (
            <Link
              href="/skin-analysis"
              className="inline-flex items-center justify-center border border-foreground/25 px-8 py-4 text-[11px] tracking-[0.18em] uppercase font-medium hover:border-foreground transition-colors"
            >
              SI Skin Analysis
            </Link>
          ) : null}
        </div>
      </section>
    </main>
  );
}
