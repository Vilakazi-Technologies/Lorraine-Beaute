import type { Metadata } from "next";
import Link from "next/link";
import { AFTER_USE_POLICY } from "@/lib/promo-codes";
import { FaqShippingAnswer } from "@/components/faq-shipping-answer";

export const metadata: Metadata = {
  title: "FAQ | Lorraine Beauté",
  description: "Authenticity, worldwide shipping, timelines, and after-use care from Lorraine Beauté.",
};

const FAQS: { q: string; a: string | "shipping" }[] = [
  {
    q: "Are these authentic Korean formulas?",
    a: "Yes. Anua, Isntree, rom&nd, Laneige, Sulwhasoo, Amorepacific, and Parnell, as the houses pack them, through certified Korean export channels.",
  },
  {
    q: "How long until I may see a change?",
    a: "Comfort can change within days. Tone and texture usually need 4 to 8 weeks plus daily SPF. Product pages list typical timelines.",
  },
  {
    q: "What if a product does not work for me?",
    a: AFTER_USE_POLICY,
  },
  {
    q: "Do you ship worldwide?",
    a: "shipping",
  },
];

export default function FaqPage() {
  return (
    <main className="bg-paper min-h-screen">
      <section className="max-w-2xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <p className="text-[10px] tracking-[0.34em] uppercase text-gold mb-5">Support</p>
        <h1 className="font-serif text-[1.85rem] sm:text-5xl font-medium">FAQ</h1>
        <dl className="mt-12 space-y-8">
          {FAQS.map((item) => (
            <div key={item.q} className="border-t border-border/70 pt-6">
              <dt className="font-serif text-xl">{item.q}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.a === "shipping" ? <FaqShippingAnswer /> : item.a}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-12 text-sm">
          <Link href="/returns" className="text-accent underline underline-offset-4">
            Returns &amp; after-use care
          </Link>
        </p>
      </section>
    </main>
  );
}
