"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Lock, CheckCircle } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { useCurrency, useFormatPrice } from "@/lib/currency-context";
import { applyPromo, resolvePromoCode, type PromoCode } from "@/lib/promo-codes";
import { CheckoutAiCoach } from "@/components/checkout-ai-coach";
import { CheckoutConcernGate } from "@/components/checkout-concern-gate";
import { FragranceDeliveryNotice } from "@/components/fragrance-delivery-notice";
import { isFragranceProduct } from "@/lib/fragrance";
import {
  FRAGRANCE_DELIVERY_CITY_ERROR,
  isAllowedFragranceDeliveryCity,
} from "@/lib/fragrance-delivery";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const formatPrice = useFormatPrice();
  const { isZar, formatZar } = useCurrency();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState("");
  const [cityError, setCityError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [concernsReady, setConcernsReady] = useState(false);
  const [concernPayload, setConcernPayload] = useState<{ concerns: string[]; hasSi: boolean }>({
    concerns: [],
    hasSi: false,
  });

  const onConcernReady = useCallback(
    (ready: boolean, payload: { concerns: string[]; hasSi: boolean }) => {
      setConcernsReady(ready);
      setConcernPayload(payload);
    },
    []
  );

  const { discount } = applyPromo(subtotal, promo);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 89;
  const total = subtotal - discount + shipping;
  const hasFragrance = items.some((item) => isFragranceProduct(item.product));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!concernsReady || loading) return;
    setCityError("");
    setSubmitError("");

    const form = new FormData(e.currentTarget);
    const city = String(form.get("city") ?? "");

    if (hasFragrance && !isAllowedFragranceDeliveryCity(city)) {
      setCityError(FRAGRANCE_DELIVERY_CITY_ERROR);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/claude/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerEmail: form.get("email"),
          customerName: `${form.get("firstName")} ${form.get("lastName")}`,
          items: items.map((i) => ({
            sku: i.product.sku,
            name: i.product.name,
            quantity: i.quantity,
            price: i.product.price,
          })),
          subtotal,
          discount,
          shipping,
          promoCode: promo?.code ?? "",
          total,
          skinConcerns: concernPayload.concerns,
          siAnalysisOnFile: concernPayload.hasSi,
          shippingAddress: {
            line1: form.get("address"),
            city,
            state: form.get("state"),
            postalCode: form.get("zip"),
            country: form.get("country") ?? "ZA",
          },
        }),
      });
      const data = (await res.json().catch(() => null)) as
        | { success?: boolean; error?: string }
        | null;

      if (!res.ok || !data?.success) {
        const message =
          data?.error || "We could not place your order. Please try again.";
        if (hasFragrance && !isAllowedFragranceDeliveryCity(city)) {
          setCityError(message);
        } else {
          setSubmitError(message);
        }
        return;
      }

      clearCart();
      setSubmitted(true);
    } catch {
      setSubmitError(
        "We could not reach the house. Check your connection and try again. Your bag is saved."
      );
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !submitted) {
    return (
      <main className="py-20 text-center">
        <p className="text-muted-foreground mb-6">Your bag is empty</p>
        <Link href="/shop" className="text-accent text-sm tracking-wide uppercase font-medium">
          Continue Shopping
        </Link>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center px-4"
        >
          <CheckCircle className="w-16 h-16 text-sage mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-semibold mb-4">The house has it.</h1>
          <p className="text-muted-foreground mb-8">
            Your order is placed. A confirmation email follows.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-accent text-white px-8 py-4 rounded-full text-sm tracking-[0.15em] uppercase font-medium"
          >
            Continue Shopping
          </Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="py-8 sm:py-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold mb-10">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8">
            <CheckoutAiCoach subtotal={subtotal} />
            {hasFragrance ? <FragranceDeliveryNotice /> : null}
            <section>
              <h2 className="text-sm tracking-[0.2em] uppercase font-medium mb-4">Contact</h2>
              <input
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="w-full border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent"
              />
            </section>

            <section>
              <h2 className="text-sm tracking-[0.2em] uppercase font-medium mb-4">Shipping</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="firstName" required placeholder="First name" className="border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
                <input name="lastName" required placeholder="Last name" className="border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
              </div>
              <input name="address" required placeholder="Address" className="w-full mt-4 border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <input
                  name="city"
                  required
                  placeholder="City"
                  aria-invalid={Boolean(cityError)}
                  aria-describedby={cityError ? "shipping-city-error" : undefined}
                  onChange={() => {
                    if (cityError) setCityError("");
                    if (submitError) setSubmitError("");
                  }}
                  className="border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent"
                />
                <input name="state" required placeholder="State" className="border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
                <input name="zip" required placeholder="ZIP" className="border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
              </div>
              {cityError ? (
                <p id="shipping-city-error" role="alert" className="mt-2 text-xs text-accent leading-relaxed">
                  {cityError}
                </p>
              ) : null}
              <input name="country" defaultValue="ZA" className="w-full mt-4 border border-border rounded-sm px-4 py-3.5 text-sm focus:outline-none focus:border-accent" />
            </section>

            <section>
              <h2 className="text-sm tracking-[0.2em] uppercase font-medium mb-4">Promo code</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  name="promo"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Email-list code"
                  className="flex-1 h-11 border border-border rounded-sm px-4 text-sm focus:outline-none focus:border-accent uppercase"
                />
                <button
                  type="button"
                  onClick={() => {
                    const found = resolvePromoCode(promoInput);
                    if (!found) {
                      setPromo(null);
                      setPromoError("Code not recognised.");
                      return;
                    }
                    setPromo(found);
                    setPromoError("");
                  }}
                  className="h-11 px-7 border border-accent text-accent text-xs tracking-[0.14em] uppercase rounded-sm hover:bg-accent hover:text-white transition-colors"
                >
                  Apply
                </button>
              </div>
              {promo && (
                <p className="mt-2 text-xs text-sage">
                  {promo.code} applied, {promo.label}
                </p>
              )}
              {promoError && <p className="mt-2 text-xs text-accent">{promoError}</p>}
              <p className="mt-2 text-[11px] text-muted-foreground">
                One code per order. If a formula did not suit you after you used it, contact us.
                We issue 30% off the next order once we have checked how you used it. Codes do
                not stack.
              </p>
            </section>

            <CheckoutConcernGate items={items} onReadyChange={onConcernReady} />

            <section>
              <h2 className="text-sm tracking-[0.2em] uppercase font-medium mb-4">Payment</h2>
              <div className="border border-border rounded-sm p-6 text-center text-muted-foreground text-sm">
                <Lock className="w-5 h-5 mx-auto mb-2" />
                Secure payment processing
                {!isZar ? (
                  <p className="mt-3 text-[11px] leading-relaxed">
                    Charged in ZAR {formatZar(total)} (approx {formatPrice(total)})
                  </p>
                ) : null}
              </div>
            </section>

            {submitError ? (
              <p role="alert" className="text-sm text-accent leading-relaxed">
                {submitError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading || !concernsReady}
              className="w-full bg-accent text-white py-4 rounded-full text-sm tracking-[0.15em] uppercase font-medium hover:bg-accent-dark transition-colors disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : !concernsReady
                  ? "Confirm skin concerns to pay"
                  : `Place order: ${formatPrice(total)}`}
            </button>
          </form>

          <div className="lg:col-span-2">
            <div className="bg-muted/50 border border-border rounded-sm p-6 sticky top-28">
              <h2 className="text-sm tracking-[0.2em] uppercase font-medium mb-6">Order Summary</h2>
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative w-14 h-16 bg-muted rounded-sm overflow-hidden shrink-0">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-accent text-white text-[10px] rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-snug">{item.product.name}</p>
                      <p className="text-xs text-muted-foreground">{formatPrice(item.product.price)}</p>
                    </div>
                    <p className="text-sm font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sage">
                    <span>{promo?.code}</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-medium text-base pt-2 border-t border-border">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                {!isZar && (
                  <p className="text-[11px] text-muted-foreground leading-relaxed pt-2">
                    Charged in ZAR {formatZar(total)} (approx {formatPrice(total)}).
                    Complimentary shipping is free over {formatZar(FREE_SHIPPING_THRESHOLD)} (
                    {formatPrice(FREE_SHIPPING_THRESHOLD)}).
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
