"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";
import { storefrontReviews } from "@/data/storefront-reviews";
import { isLiveReviewUrl, REVIEW_PLATFORMS } from "@/lib/review-links";

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Reviews
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold">
            Customer reviews
          </h2>
          <p className="mt-4 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Notes from the house. Trustpilot and Google, when those pages are
            connected.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-14">
          {REVIEW_PLATFORMS.map((platform) => {
            const livePage = isLiveReviewUrl(platform.pageUrl);
            const liveWrite = isLiveReviewUrl(platform.writeUrl);
            return (
              <div
                key={platform.id}
                className="border border-border/80 bg-paper px-6 py-6 text-center"
              >
                <p className="text-[10px] tracking-[0.24em] uppercase text-gold mb-2">
                  {platform.name}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {platform.blurb}
                </p>
                <div className="flex flex-col gap-2">
                  {livePage ? (
                    <a
                      href={platform.pageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-foreground text-background px-5 py-3 text-[11px] tracking-[0.16em] uppercase font-medium hover:bg-accent transition-colors"
                    >
                      Open {platform.name}
                    </a>
                  ) : (
                    <p className="text-[11px] tracking-[0.12em] uppercase text-muted-foreground">
                      Page opens when the profile is live
                    </p>
                  )}
                  {liveWrite ? (
                    <a
                      href={platform.writeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center border border-foreground/25 px-5 py-3 text-[11px] tracking-[0.16em] uppercase font-medium hover:border-foreground transition-colors"
                    >
                      Leave a review
                    </a>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Leave a {platform.name} review once the page is connected.
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storefrontReviews.slice(0, 6).map((review, i) => (
            <motion.blockquote
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5 sm:p-8 rounded-sm"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="font-serif text-lg sm:text-xl italic leading-relaxed mb-6 text-foreground/90">
                &ldquo;{review.body}&rdquo;
              </p>
              <footer className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{review.author}</p>
                  <p className="text-xs text-muted-foreground">{review.location}</p>
                </div>
                {review.verified && (
                  <span className="flex items-center gap-1 text-xs text-sage">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Verified
                  </span>
                )}
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
