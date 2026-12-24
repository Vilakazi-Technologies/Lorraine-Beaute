"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/lib/cart-context";
import { cn, STORE_NAME } from "@/lib/utils";
import { AnnouncementBar } from "./announcement-bar";
import { BrandMark } from "@/components/brand-mark";
import { CurrencySwitcher } from "@/components/currency-switcher";
import { SHOW_SI } from "@/lib/preview-flags";

const primaryNav = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?concern=pores", label: "Concerns" },
  { href: "/shop?category=skincare", label: "Skincare" },
  { href: "/fragrances", label: "Fragrances" },
  { href: "/devices", label: "Tools" },
  { href: "/journal", label: "Journal" },
  { href: "/quiz", label: "Quiz" },
  { href: "/about", label: "Our story" },
];

const drawerLinks = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop#shop-by-brand", label: "Shop by brand" },
  { href: "/shop?concern=pores", label: "Shop by concern" },
  { href: "/shop?category=skincare", label: "Skincare" },
  { href: "/fragrances", label: "Fragrances" },
  { href: "/shop?category=serums", label: "Serums" },
  { href: "/shop?category=cleansers", label: "Cleansers" },
  { href: "/shop?category=suncare", label: "Sun care" },
  { href: "/shop?category=lips", label: "Lip therapy" },
  { href: "/devices", label: "Tools for the skin" },
  { href: "/journal", label: "Journal" },
  { href: "/quiz", label: "Quiz" },
  { href: "/about", label: "Our story" },
];

function BrandLogo({
  className,
  mark = 28,
}: {
  className?: string;
  mark?: number;
}) {
  return (
    <span className="brand-lockup">
      <BrandMark size={mark} priority />
      <span className={cn("brand-logo text-foreground", className)}>
        {STORE_NAME}
      </span>
    </span>
  );
}

function NavLink({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      prefetch={href === "/shop" ? false : undefined}
      onClick={onClick}
      className={cn("site-nav-link", active && "is-active")}
    >
      {label}
    </Link>
  );
}

function MobileMenuPortal({
  open,
  onClose,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("nav-drawer-open");
    return () => {
      document.body.style.overflow = prev;
      document.body.classList.remove("nav-drawer-open");
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1c1917]/40 z-[360] lg:hidden"
            onClick={onClose}
            aria-label="Close menu overlay"
          />
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="site-drawer fixed top-0 left-0 bottom-0 w-[min(86vw,22rem)] z-[361] lg:hidden flex flex-col"
            aria-label="Mobile navigation"
          >
            <div className="flex items-center justify-between px-6 min-h-[5.25rem] py-2 border-b border-foreground/10 shrink-0">
              <BrandLogo mark={28} className="!text-[1.5rem] !px-0" />
              <button
                type="button"
                className="p-2 -mr-2 text-foreground"
                onClick={onClose}
                aria-label="Close menu"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-10">
              <div className="flex flex-col">
                {drawerLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      "py-3.5 text-[11px] tracking-[0.28em] uppercase border-b border-foreground/10",
                      isActive(link.href)
                        ? "text-accent"
                        : "text-foreground/80"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="px-6 py-8 border-t border-foreground/10 flex items-center justify-between gap-4">
              <CurrencySwitcher tone="onLight" />
              {SHOW_SI ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.dispatchEvent(
                      new CustomEvent("lorraine:open-skin-analysis")
                    );
                  }}
                  className="text-[11px] tracking-[0.28em] uppercase text-accent"
                >
                  SI Skin Analysis
                </button>
              ) : null}
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}

function HeaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const concern = searchParams.get("concern");
  const { itemCount, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/shop") return pathname === "/shop" && !category && !concern;
    if (href === "/fragrances") {
      return (
        pathname === "/fragrances" ||
        (pathname === "/shop" && (category === "fragrance" || concern === "fragrance"))
      );
    }
    if (href.includes("concern=")) {
      return pathname === "/shop" && Boolean(concern) && concern !== "fragrance";
    }
    if (!href.includes("category=")) return pathname === href;
    const cat = href.split("category=")[1];
    return pathname === "/shop" && category === cat;
  };

  return (
    <>
      <header className="site-header sticky top-0 z-[100]">
        <AnnouncementBar />

        <div className="lg:hidden grid grid-cols-[2.75rem_1fr_2.75rem] items-center min-h-[5.35rem] py-2 px-4">
          <button
            type="button"
            className="justify-self-start p-2 -ml-1"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <Link
            href="/"
            className="justify-self-center min-w-0 overflow-visible"
            aria-label={STORE_NAME}
          >
            <BrandLogo mark={26} className="!text-[clamp(1.28rem,4.8vw,1.62rem)] !leading-none !px-0" />
          </Link>
          <button
            type="button"
            className="justify-self-end p-2 -mr-1 relative"
            onClick={openCart}
            aria-label={`Cart (${itemCount} items)`}
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute top-1 right-0.5 min-w-4 h-4 px-0.5 bg-foreground text-gold text-[9px] rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </button>
        </div>

        <div className="hidden lg:block">
          <div className="relative max-w-[92rem] mx-auto px-8 xl:px-12">
            <div className="flex items-center justify-center pt-5 pb-3 min-h-[5.75rem]">
              <Link href="/" className="overflow-visible bg-transparent" aria-label={STORE_NAME}>
                <BrandLogo mark={46} className="!text-[2.05rem] xl:!text-[2.28rem] !px-0" />
              </Link>
              <div className="absolute right-8 xl:right-12 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <CurrencySwitcher tone="onLight" className="mr-1" />
                <Link
                  href="/shop"
                  prefetch={false}
                  className="p-2.5 text-foreground/70 hover:text-foreground transition-colors"
                  aria-label="Search the shop"
                >
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
                </Link>
                <button
                  type="button"
                  className="p-2.5 relative text-foreground/70 hover:text-foreground transition-colors"
                  onClick={openCart}
                  aria-label={`Cart (${itemCount} items)`}
                >
                  <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                  {itemCount > 0 && (
                    <span className="absolute top-1 right-1 min-w-4 h-4 px-0.5 bg-foreground text-gold text-[9px] rounded-full flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
          <nav
            className="site-nav-bar flex items-center justify-center gap-5 xl:gap-10 px-4 overflow-x-auto scrollbar-none"
            aria-label="Primary"
          >
              {primaryNav.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={isActive(link.href)}
                />
              ))}
              {SHOW_SI ? (
                <button
                  type="button"
                  className="site-nav-link"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("lorraine:open-skin-analysis")
                    )
                  }
                >
                  Analysis
                </button>
              ) : null}
            </nav>
        </div>
      </header>

      <MobileMenuPortal
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        isActive={isActive}
      />
    </>
  );
}

export function Header() {
  return (
    <Suspense fallback={null}>
      <HeaderInner />
    </Suspense>
  );
}
