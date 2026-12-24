"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { STORE_NAME } from "@/lib/utils";
import { introForPath, introTitleForHref, shouldSkipPageIntro } from "@/lib/page-intro";
import { hideRouteVeil, showRouteVeil } from "@/lib/route-veil";
import { PageIntroOverlay } from "@/components/page-intro";

const SCROLL_KEY = "lorraine-beaute-scroll";

const LOGO_CLASS =
  "font-cursive text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-accent-dark leading-[1.35] py-3 overflow-visible";

function CursiveTypewriter({
  runKey,
  onComplete,
}: {
  runKey: string;
  onComplete: () => void;
}) {
  const [displayed, setDisplayed] = useState("");
  const [phase, setPhase] = useState<"typing" | "hold" | "exit">("typing");
  const letters = STORE_NAME;

  useEffect(() => {
    setDisplayed("");
    setPhase("typing");
  }, [runKey]);

  useEffect(() => {
    if (phase !== "typing") return;

    if (displayed.length < letters.length) {
      const char = letters[displayed.length];
      const delay =
        char === " " ? 220 : char === "é" ? 160 : 110 + Math.random() * 40;

      const timer = setTimeout(() => {
        setDisplayed(letters.slice(0, displayed.length + 1));
      }, delay);

      return () => clearTimeout(timer);
    }

    const holdTimer = setTimeout(() => setPhase("hold"), 500);
    return () => clearTimeout(holdTimer);
  }, [displayed, phase, letters]);

  useEffect(() => {
    if (phase !== "hold") return;
    const exitTimer = setTimeout(() => setPhase("exit"), 1600);
    return () => clearTimeout(exitTimer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "exit") return;
    const doneTimer = setTimeout(onComplete, 800);
    return () => clearTimeout(doneTimer);
  }, [phase, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[2147483001] flex flex-col items-center justify-center bg-[#faf7f2]"
      initial={{ opacity: 1 }}
      animate={phase === "exit" ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading Lorraine Beauté"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-rose/25 via-transparent to-cream/40 pointer-events-none" />

      <div className="relative text-center px-6 overflow-visible">
        <p className={LOGO_CLASS}>{displayed}</p>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 6 }}
        animate={{
          opacity: phase === "hold" || phase === "exit" ? 0.55 : 0,
          y: phase === "hold" || phase === "exit" ? 0 : 6,
        }}
        transition={{ duration: 0.45 }}
        className="mt-8 text-[10px] sm:text-xs tracking-[0.35em] uppercase text-muted-foreground"
      >
        Curated beauty, personalised for you
      </motion.p>
    </motion.div>
  );
}

type GateMode = "brand" | "page" | "flash" | "off";

function modeForPath(pathname: string, brandBootDone: boolean): GateMode {
  if (shouldSkipPageIntro(pathname)) return "off";
  if (pathname === "/") return brandBootDone ? "flash" : "brand";
  return "page";
}

export function PreloaderGate({
  children,
  onPreloaderComplete,
}: {
  children: React.ReactNode;
  onPreloaderComplete?: () => void;
}) {
  return (
    <Suspense fallback={<div className="fixed inset-0 z-[2147483000] bg-[#faf7f2]" aria-hidden />}>
      <PreloaderGateInner onPreloaderComplete={onPreloaderComplete}>{children}</PreloaderGateInner>
    </Suspense>
  );
}

function PreloaderGateInner({
  children,
  onPreloaderComplete,
}: {
  children: React.ReactNode;
  onPreloaderComplete?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const skipPreloader = shouldSkipPageIntro(pathname);
  const brandBootDone = useRef(skipPreloader || pathname !== "/");
  const [gate, setGate] = useState(() => ({
    path: pathname,
    mode: modeForPath(pathname, false),
  }));

  const routeKey = `${pathname}?${searchParams.get("category") ?? ""}&${searchParams.get("concern") ?? ""}`;

  if (!skipPreloader && routeKey !== gate.path) {
    setGate({
      path: routeKey,
      mode: modeForPath(pathname, brandBootDone.current),
    });
  }

  const covering = gate.mode !== "off";
  const intro = introForPath(
    pathname,
    searchParams.get("category"),
    searchParams.get("concern")
  );

  useEffect(() => {
    if (skipPreloader) {
      hideRouteVeil();
      onPreloaderComplete?.();
      return;
    }

    if (gate.mode === "off") {
      hideRouteVeil();
    } else if (gate.mode === "brand") {
      showRouteVeil({ title: STORE_NAME, variant: "brand" });
    } else if (gate.mode === "page" && intro) {
      showRouteVeil({ title: intro.title, variant: "page" });
    } else {
      showRouteVeil({ title: STORE_NAME, variant: "page" });
    }

    const saveScroll = () => {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    };
    window.addEventListener("beforeunload", saveScroll);

    const coverBeforeNavigate = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const href = anchor.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("/quotation")) return;
      const nextPath = href.split("?")[0] || "/";
      const currentPath = pathname.split("?")[0] || "/";
      const currentHref = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
      if (href.split("#")[0] === currentHref) return;
      if (nextPath === currentPath && !href.includes("?")) return;
      const veil = introTitleForHref(href);
      const goingHomeAfterBoot = nextPath === "/" && brandBootDone.current;
      showRouteVeil(
        goingHomeAfterBoot
          ? { title: STORE_NAME, variant: "page" }
          : { title: veil.title, variant: veil.variant }
      );
    };
    document.addEventListener("click", coverBeforeNavigate, true);

    return () => {
      window.removeEventListener("beforeunload", saveScroll);
      document.removeEventListener("click", coverBeforeNavigate, true);
    };
  }, [skipPreloader, onPreloaderComplete, pathname, gate.mode, intro, searchParams]);

  const handleComplete = useCallback(() => {
    setGate((current) => {
      if (current.mode === "brand") {
        brandBootDone.current = true;
      }
      return { ...current, mode: "off" };
    });
    hideRouteVeil();
    onPreloaderComplete?.();

    requestAnimationFrame(() => {
      const saved = sessionStorage.getItem(SCROLL_KEY);
      if (saved) {
        window.scrollTo(0, parseInt(saved, 10));
        sessionStorage.removeItem(SCROLL_KEY);
      } else {
        window.scrollTo(0, 0);
      }
    });
  }, [onPreloaderComplete]);

  useEffect(() => {
    if (gate.mode !== "flash") return;
    const timer = window.setTimeout(handleComplete, 280);
    return () => window.clearTimeout(timer);
  }, [gate.mode, handleComplete]);

  if (skipPreloader) {
    return <>{children}</>;
  }

  return (
    <>
      {covering && (
        <div className="fixed inset-0 z-[2147483000] bg-[#faf7f2]" aria-hidden />
      )}

      <AnimatePresence>
        {covering && gate.mode === "brand" && (
          <CursiveTypewriter key="brand-boot" runKey="home" onComplete={handleComplete} />
        )}
        {covering && gate.mode === "page" && intro && (
          <PageIntroOverlay key={routeKey} content={intro} onComplete={handleComplete} />
        )}
      </AnimatePresence>

      <div
        className={covering ? "invisible pointer-events-none h-0 overflow-hidden" : undefined}
        aria-hidden={covering || undefined}
      >
        {children}
      </div>
    </>
  );
}
