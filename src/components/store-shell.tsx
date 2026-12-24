"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { CartProvider } from "@/lib/cart-context";
import { CatalogProvider } from "@/lib/catalog-context";
import { CurrencyProvider } from "@/lib/currency-context";
import { PreloaderGate } from "@/components/preloader";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageTransition } from "@/components/page-transition";
import { LiquidGlass } from "@/components/liquid-glass";
import { SHOW_CHAT, SHOW_SI } from "@/lib/preview-flags";

const CartDrawer = dynamic(() => import("@/components/cart-drawer").then((m) => m.CartDrawer), {
  ssr: false,
});
const Chatbot = dynamic(() => import("@/components/chatbot").then((m) => m.Chatbot), {
  ssr: false,
});
const SkinAnalysisFab = dynamic(
  () => import("@/components/skin-analysis").then((m) => m.SkinAnalysisFab),
  { ssr: false }
);
const RecentlyPurchased = dynamic(
  () => import("@/components/recently-purchased").then((m) => m.RecentlyPurchased),
  { ssr: false }
);
const NewsletterPopup = dynamic(
  () => import("@/components/newsletter-popup").then((m) => m.NewsletterPopup),
  { ssr: false }
);

export function StoreShell({ children }: { children: React.ReactNode }) {
  const [preloaderDone, setPreloaderDone] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  return (
    <CurrencyProvider>
    <CartProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:bg-accent focus:text-white focus:px-4 focus:py-2 focus:rounded-sm focus:text-sm"
      >
        Skip to main content
      </a>
      <CatalogProvider>
        <PreloaderGate onPreloaderComplete={handlePreloaderComplete}>
          <LiquidGlass />
          <Header />
          <PageTransition>{children}</PageTransition>
          <Footer />
          {preloaderDone && (
            <>
              <CartDrawer />
              <RecentlyPurchased />
              <NewsletterPopup />
            </>
          )}
        </PreloaderGate>
        {SHOW_CHAT ? <Chatbot /> : null}
        {SHOW_SI ? <SkinAnalysisFab /> : null}
      </CatalogProvider>
    </CartProvider>
    </CurrencyProvider>
  );
}
