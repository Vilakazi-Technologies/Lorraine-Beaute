import { FRAGRANCE_DELIVERY_NOTICE } from "@/lib/fragrance-delivery";
import { cn } from "@/lib/utils";

export function FragranceDeliveryNotice({ className }: { className?: string }) {
  return (
    <p
      role="note"
      className={cn(
        "border border-gold/35 bg-cream/60 px-4 py-3 text-xs sm:text-sm text-foreground/80 leading-relaxed",
        className
      )}
    >
      {FRAGRANCE_DELIVERY_NOTICE}
    </p>
  );
}
