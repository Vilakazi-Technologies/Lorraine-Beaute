"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export const LORRAINE_MARK = "/brand/lorraine-mark.png";
const LORRAINE_MARK_FALLBACK = "/brand/lorraine-logo.jpg";
const MARK_RATIO = 823 / 932;

export function BrandMark({
  size = 36,
  className,
  priority = false,
}: {
  size?: number;
  className?: string;
  priority?: boolean;
}) {
  const [src, setSrc] = useState(LORRAINE_MARK);
  const height = Math.round(size * MARK_RATIO);

  return (
    // Native img: public PNG must render even if the optimizer 404s.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={size}
      height={height}
      className={cn("brand-mark", className)}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      aria-hidden="true"
      onError={() => {
        if (src !== LORRAINE_MARK_FALLBACK) setSrc(LORRAINE_MARK_FALLBACK);
      }}
      style={{
        width: size,
        height,
        background: "transparent",
        objectFit: "contain",
      }}
    />
  );
}
