"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useBodyScrollLock } from "@/lib/hooks/use-body-scroll-lock";

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");

  useBodyScrollLock(open);

  useEffect(() => {
    if (sessionStorage.getItem("newsletter-dismissed")) {
      setDismissed(true);
      return;
    }
    const timer = window.setTimeout(() => setOpen(true), 2500);
    return () => window.clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setOpen(false);
    setDismissed(true);
    sessionStorage.setItem("newsletter-dismissed", "true");
  };

  if (dismissed) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[210] flex items-center justify-center bg-black/50 p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
          onClick={handleDismiss}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-title"
            className="glass-panel w-full max-w-md max-h-full overflow-y-auto rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-accent-dark text-white px-5 py-6 sm:p-8 text-center relative">
              <button
                type="button"
                onClick={handleDismiss}
                className="absolute top-3 right-3 p-2 hover:bg-white/10 rounded-full transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 id="newsletter-title" className="font-serif text-2xl sm:text-3xl font-semibold mb-2 pr-6">
                Join the house
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {joined
                  ? "You are in. We will write with what you need for 15% off your first order."
                  : "Leave your email and we will send 15% off your first order."}
              </p>
            </div>
            <div className="px-5 py-6 sm:p-8">
              {joined ? (
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-full h-9 bg-gold text-accent-dark rounded-full text-sm tracking-[0.08em] font-medium hover:bg-[#d4b57a] transition-colors"
                >
                  Continue shopping
                </button>
              ) : (
                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (!email.trim()) return;
                    setError("");
                    try {
                      const res = await fetch("/api/newsletter", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email, source: "popup" }),
                      });
                      if (!res.ok) {
                        setError("That email did not save. Try again.");
                        return;
                      }
                      setJoined(true);
                    } catch {
                      setError("That email did not save. Try again.");
                    }
                  }}
                  className="space-y-4"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    required
                    aria-required="true"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-9 border border-border rounded-full px-5 text-base sm:text-sm leading-none focus:outline-none focus:border-accent transition-colors"
                  />
                  {error ? <p className="text-xs text-accent">{error}</p> : null}
                  <button
                    type="submit"
                    className="w-full h-9 bg-gold text-accent-dark rounded-full text-sm tracking-[0.08em] font-medium hover:bg-[#d4b57a] transition-colors"
                  >
                    Get 15% off
                  </button>
                </form>
              )}
              {!joined && (
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="w-full text-center text-xs text-muted-foreground mt-4 hover:text-foreground transition-colors"
                >
                  Continue without the list
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
