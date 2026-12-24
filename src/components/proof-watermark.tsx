import { isProofStill } from "@/lib/campaign-still";
import { cn } from "@/lib/utils";

/** Overlay stamp for /campaign archive proofs only, never on live merchandising. */
export function ProofWatermark({ src, className }: { src?: string; className?: string }) {
  if (!isProofStill(src)) return null;
  return (
    <div className={cn("proof-mark", className)} aria-hidden="true">
      <span className="proof-mark-stamp">PROOF · HD LICENSE</span>
    </div>
  );
}
