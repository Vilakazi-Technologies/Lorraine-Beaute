"use client";

import { FormEvent, useId, useState } from "react";
import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { STORE_NAME } from "@/lib/utils";
import { StudioCredit } from "@/components/studio-credit";
import { BrandMark } from "@/components/brand-mark";
import { CurrencySwitcher } from "@/components/currency-switcher";
import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";
import { SHOW_SI } from "@/lib/preview-flags";

function NewsletterJoin() {
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setStatus("saving");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <p className="text-sm text-gold leading-relaxed">
        You are in. We will write with what you need for 15% off your first order.
      </p>
    );
  }

  return (
    <form className="newsletter-join" onSubmit={onSubmit}>
      <label htmlFor={inputId} className="sr-only">
        Email
      </label>
      <input
        id={inputId}
        type="email"
        required
        aria-required="true"
        autoComplete="email"
        inputMode="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="newsletter-join-input"
      />
      <button
        type="submit"
        disabled={status === "saving"}
        className="newsletter-join-btn"
      >
        {status === "saving" ? "Joining…" : "Get 15% off"}
      </button>
      {status === "error" ? (
        <p className="text-xs text-[#e8c9a0]" role="alert">
          That email did not save. Try again.
        </p>
      ) : null}
    </form>
  );
}

export function Footer() {
  return (
    <footer className="site-footer bg-accent-dark text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-[5.75rem] lg:pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-3 min-w-0">
            <div className="brand-lockup brand-lockup-on-dark mb-5">
              <BrandMark size={48} />
              <p className="brand-logo text-gold !text-[clamp(1.7rem,6.4vw,2.35rem)] !px-0">
                {STORE_NAME}
              </p>
            </div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">
              Worldwide delivery
            </p>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Authentic Korean skincare and colour, plus a fragrance aisle of Dubai
              house colognes. <ComplimentaryShippingSentence /> Rates at checkout.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-2">
            <h4 className="text-xs tracking-[0.2em] uppercase mb-4 text-white/40">Shop</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/shop#shop-by-brand" className="hover:text-white transition-colors">Shop by brand</Link></li>
              <li><Link href="/shop?concern=pores" className="hover:text-white transition-colors">Shop by concern</Link></li>
              <li><Link href="/devices" className="hover:text-white transition-colors">Tools for the skin</Link></li>
              <li><Link href="/fragrances" className="hover:text-white transition-colors">Fragrances</Link></li>
              <li><Link href="/shop?category=skincare" className="hover:text-white transition-colors">Korean Skincare</Link></li>
              <li><Link href="/shop?category=serums" className="hover:text-white transition-colors">Serums & Essences</Link></li>
              <li><Link href="/shop?category=suncare" className="hover:text-white transition-colors">SPF & Suncare</Link></li>
              <li><Link href="/shop?category=masks" className="hover:text-white transition-colors">Masks</Link></li>
              <li><Link href="/shop?category=lips" className="hover:text-white transition-colors">Makeup & Lips</Link></li>
              {SHOW_SI ? (
                <li><Link href="/skin-analysis" className="hover:text-white transition-colors">SI Skin Analysis</Link></li>
              ) : null}
            </ul>
          </div>

          <div className="min-w-0 lg:col-span-3">
            <h4 className="text-xs tracking-[0.2em] uppercase mb-4 text-white/40">Support</h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">Our story</Link></li>
              <li><Link href="/journal" className="hover:text-white transition-colors">Journal</Link></li>
              <li><Link href="/quiz" className="hover:text-white transition-colors">Find your ritual</Link></li>
              <li><Link href="/returns" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/#reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/campaign" className="hover:text-white transition-colors">The house stills</Link></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-4 min-w-0">
            <h4 className="text-xs tracking-[0.2em] uppercase mb-4 text-white/40">The list</h4>
            <p className="text-sm text-white/60 mb-4 max-w-sm leading-relaxed">
              Leave your email. We will write with 15% off your first order.
            </p>
            <NewsletterJoin />
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="Instagram" className="text-white/50 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Facebook" className="text-white/50 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter" className="text-white/50 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <p>&copy; {new Date().getFullYear()} {STORE_NAME}. All rights reserved.</p>
            <StudioCredit />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <CurrencySwitcher tone="onDark" />
            <Link href="#" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/60 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
