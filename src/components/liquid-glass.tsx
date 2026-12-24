"use client";

import { useEffect } from "react";

const GLASS_SELECTOR =
  ".glass, .glass-card, .glass-panel, .glass-nav, .glass-fab, .glass-accent";

/** Pointer-following gloss, matching the VILATECH studio site. */
export function LiquidGlass() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    let frame = 0;
    let last: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = (e.target as Element | null)?.closest?.(GLASS_SELECTOR) as HTMLElement | null;
        if (last && last !== el) last.style.removeProperty("--lg-o");
        last = el;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--lg-x", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--lg-y", `${((e.clientY - r.top) / r.height) * 100}%`);
        el.style.setProperty("--lg-o", "1");
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
