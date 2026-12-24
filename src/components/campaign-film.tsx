"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/hooks/use-prefers-reduced-motion";

const SRC = "/campaign/hd/house-film.mp4?v=gold-ritual-end-v3";
const POSTER = "/campaign/hd/house-film-poster.jpg?v=gold-ritual-end-v3";

export function CampaignFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const userPaused = useRef(false);
  const reduced = usePrefersReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.12),
      { threshold: [0, 0.12, 0.35, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.setAttribute("playsinline", "true");
    video.setAttribute("webkit-playsinline", "true");
    video.muted = true;
    video.playsInline = true;

    if (reduced || !inView || userPaused.current) {
      video.pause();
      setPlaying(false);
      return;
    }

    const play = video.play();
    if (play) {
      play
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [inView, reduced]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      userPaused.current = true;
      video.pause();
      setPlaying(false);
      return;
    }
    userPaused.current = false;
    video.muted = true;
    video
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#141210] text-background overflow-hidden"
      aria-labelledby="house-film-heading"
    >
      <div className="relative min-h-[78vh] sm:min-h-[86vh] lg:min-h-[92vh]">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Lorraine Beauté. Korean skincare and colour from the house edit."
        >
          <source src={SRC} type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30 pointer-events-none" />

        <div className="relative z-10 min-h-[78vh] sm:min-h-[86vh] lg:min-h-[92vh] flex flex-col justify-end px-5 sm:px-12 lg:px-16 pb-12 sm:pb-16 pr-[5.5rem] sm:pr-32">
          <p className="text-[10px] tracking-[0.28em] sm:tracking-[0.34em] uppercase text-gold mb-3">
            Lorraine Beauté
          </p>
          <h2
            id="house-film-heading"
            className="font-serif text-[1.85rem] sm:text-5xl lg:text-[3.45rem] font-medium leading-[1.08] max-w-xl"
          >
            A private Korean edit.
          </h2>
          <p className="mt-4 text-sm sm:text-[0.95rem] text-background/80 max-w-md leading-relaxed">
            The houses Korea keeps on the vanity. Heartleaf for congestion, niacinamide
            for marks, watery SPF you will wear, colour from rom&amp;nd. Shipped worldwide.
            Complimentary over R900.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex w-fit items-center justify-center bg-gold text-foreground px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-background hover:text-foreground transition-colors"
          >
            Shop the house
          </Link>
        </div>

        <button
          type="button"
          onClick={toggle}
          className="absolute z-20 bottom-6 right-6 sm:bottom-10 sm:right-10 inline-flex items-center gap-2 min-h-12 px-4 py-3 border border-background/40 bg-black/45 backdrop-blur-sm text-[11px] tracking-[0.18em] uppercase text-background hover:border-gold hover:text-gold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          aria-pressed={playing}
          aria-label={playing ? "Pause house film" : "Play house film"}
        >
          {playing ? <Pause className="w-4 h-4" aria-hidden /> : <Play className="w-4 h-4" aria-hidden />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </section>
  );
}
