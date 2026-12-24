"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HOME_GROUP_STILL, HOME_GROUP_STILL_MOBILE } from "@/lib/homepage-stills";
import { SHOW_SI } from "@/lib/preview-flags";

const HERO_ALT =
  "Lorraine Beauté. Three women with glowing skin, house formulas on cream silk.";

export function Hero() {
  const common = {
    alt: HERO_ALT,
    quality: 92 as const,
    priority: true,
    fill: true,
  };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: HOME_GROUP_STILL,
    sizes: "58vw",
  });
  const {
    props: { srcSet: mobileSrcSet, ...img },
  } = getImageProps({
    ...common,
    src: HOME_GROUP_STILL_MOBILE,
    sizes: "100vw",
  });

  return (
    <section className="bg-paper">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[86vh]">
        <div className="relative lg:col-span-7 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto min-h-0 lg:min-h-full overflow-hidden bg-[#f2ebe2]">
          <picture>
            <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="58vw" />
            <img
              {...img}
              srcSet={mobileSrcSet}
              alt={HERO_ALT}
              className="absolute inset-0 h-full w-full object-cover object-[center_36%] sm:object-[center_40%] lg:object-[center_42%]"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-black/28 via-transparent to-black/4 lg:bg-gradient-to-r lg:from-transparent lg:to-black/8" />
        </div>

        <div className="lg:col-span-5 flex flex-col justify-center px-5 sm:px-12 py-10 sm:py-12 lg:py-16 pb-24 sm:pb-12 lg:pb-16 bg-paper">
          <p className="text-[10px] sm:text-xs tracking-[0.28em] sm:tracking-[0.34em] uppercase text-muted-foreground mb-5">
            Lorraine Beauté
          </p>
          <h1 className="font-serif text-[2.35rem] sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.08] text-foreground">
            Skin you
            <br />
            no longer
            <br />
            hide.
          </h1>
          <p className="mt-6 text-sm sm:text-[0.95rem] leading-relaxed text-muted-foreground max-w-md">
            Authentic Korean formulas from Anua, Isntree, rom&amp;nd, Laneige, and
            Sulwhasoo. Shipped worldwide from Lorraine Beauté. Complimentary over R900.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-accent transition-colors"
            >
              Shop the house
              <ArrowRight className="w-4 h-4" />
            </Link>
            {SHOW_SI ? (
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("lorraine:open-skin-analysis"))
                }
                className="inline-flex items-center justify-center gap-2 border border-foreground/25 px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium hover:border-foreground transition-colors"
              >
                SI Skin Analysis
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
