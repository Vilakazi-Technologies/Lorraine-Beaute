"use client";

import { FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { useFormatPrice } from "@/lib/currency-context";
import { CurrencySwitcher } from "@/components/currency-switcher";

export function AnnouncementBar() {
  const formatPrice = useFormatPrice();
  const threshold = formatPrice(FREE_SHIPPING_THRESHOLD);

  return (
    <div
      className="site-announce"
      role="region"
      aria-label="Store announcements"
    >
      <div className="flex items-center justify-between gap-2 max-w-[92rem] mx-auto">
        <p className="flex-1 min-w-0 text-center truncate sm:whitespace-normal">
          Complimentary worldwide shipping over {threshold}
        </p>
        <CurrencySwitcher tone="onGoldBar" className="lg:hidden" />
      </div>
    </div>
  );
}
