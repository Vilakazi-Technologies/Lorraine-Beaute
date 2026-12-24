"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HOME_STORY_STILL } from "@/lib/homepage-stills";

export function StorySection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/5] overflow-hidden rounded-sm"
          >
            <Image
              src={HOME_STORY_STILL}
              alt="PDRN hydrating mist on warm stone"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Our story
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight mb-6">
              Founded by Silindile
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5 text-[0.95rem]">
              Silindile started Lorraine Beauté after hormonal marks that would
              not lift, and a year inside Korean care. The house exists so you
              can buy the formula as packed, shipped worldwide.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8 text-[0.95rem]">
              Anua, Isntree, rom&amp;nd, Laneige, Sulwhasoo, Amorepacific. Read
              the full account on Our Story.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 border border-foreground px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium hover:bg-foreground hover:text-background transition-colors"
              >
                Read the story
              </Link>
              <Link
                href="/journal"
                className="inline-flex items-center justify-center gap-2 border border-accent text-accent px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium hover:bg-accent hover:text-white transition-colors"
              >
                The journal
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
