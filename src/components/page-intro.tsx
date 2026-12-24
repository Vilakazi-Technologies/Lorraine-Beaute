"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import type { PageIntroCopy } from "@/lib/page-intro";

export function PageIntroOverlay({
  content,
  onComplete,
}: {
  content: PageIntroCopy;
  onComplete: () => void;
}) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1100);
    return () => window.clearTimeout(timer);
  }, [onComplete, content.title]);

  return (
    <motion.div
      className="fixed inset-0 z-[2147483001] flex items-center justify-center bg-[#faf7f2] pointer-events-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label={content.title}
    >
      <motion.div
        initial={{ opacity: 0.88, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="text-center px-8 max-w-lg"
      >
        <p className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-4">
          Lorraine Beauté
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-accent-dark mb-3 leading-tight">
          {content.title}
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          {content.subtitle}
        </p>
      </motion.div>
    </motion.div>
  );
}
