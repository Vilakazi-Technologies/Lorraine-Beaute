import { cn } from "@/lib/utils";
import { BrandMark } from "@/components/brand-mark";

export function WaxSeal({
  className,
  size = 128,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: Math.round(size * 1.1) }}
      aria-hidden="true"
    >
      <BrandMark size={size} className="!h-full !w-auto brand-mark-seal" />
    </span>
  );
}
