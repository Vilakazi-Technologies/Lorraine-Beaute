import { VILATECH, VILATECH_SITE } from "@/lib/brand";
import { cn } from "@/lib/utils";

export function StudioCredit({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <a
      href={VILATECH_SITE}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] uppercase transition-colors",
        tone === "light"
          ? "text-white/55 hover:text-white"
          : "text-muted-foreground hover:text-accent",
        className
      )}
    >
      <span>A house of</span>
      <span className="text-current font-medium tracking-[0.18em]">{VILATECH}</span>
    </a>
  );
}
