"use client";

import { FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { useFormatPrice } from "@/lib/currency-context";

export function useShippingThresholdLabel() {
  const formatPrice = useFormatPrice();
  return formatPrice(FREE_SHIPPING_THRESHOLD);
}

/** Complimentary shipping copy. The rule itself stays R900 ZAR. */
export function ComplimentaryShippingSentence({
  worldwide = true,
}: {
  worldwide?: boolean;
}) {
  const threshold = useShippingThresholdLabel();
  return (
    <>
      Complimentary {worldwide ? "worldwide " : ""}shipping over {threshold}.
    </>
  );
}
