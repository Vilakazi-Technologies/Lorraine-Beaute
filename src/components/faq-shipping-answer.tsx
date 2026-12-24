"use client";

import { ComplimentaryShippingSentence } from "@/components/shipping-threshold-copy";

export function FaqShippingAnswer() {
  return (
    <>
      Yes. We deliver internationally from the store. Prices show in your currency.
      Payment is taken in South African Rand. <ComplimentaryShippingSentence worldwide={false} />{" "}
      Rates for your destination are shown at checkout.
    </>
  );
}
