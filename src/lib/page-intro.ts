import { collections } from "@/lib/products";
import { getShopConcern } from "@/lib/shop-concerns";

export type PageIntroCopy = { title: string; subtitle: string };

const SKIP_PREFIXES = ["/quotation"];

export function shouldSkipPageIntro(pathname: string) {
  return SKIP_PREFIXES.some((p) => pathname.startsWith(p));
}

export function introForPath(
  pathname: string,
  category: string | null = null,
  concern: string | null = null
): PageIntroCopy | null {
  if (shouldSkipPageIntro(pathname)) return null;

  if (pathname === "/") return null;

  if (pathname === "/shop") {
    const aisle = getShopConcern(concern);
    if (aisle) {
      return { title: "Shop", subtitle: aisle.label };
    }
    if (category) {
      const col =
        collections.find((c) => c.slug === category) ??
        (category === "skincare"
          ? { name: "Korean Skincare", description: "The houses we ship" }
          : null);
      if (col) return { title: "Shop", subtitle: col.name };
    }
    return {
      title: "Shop",
      subtitle: "The Korean houses we ship worldwide",
    };
  }

  if (pathname === "/skin-analysis") {
    return {
      title: "Skin analysis",
      subtitle: "A private read, then formulas from this shop",
    };
  }

  if (pathname === "/checkout") {
    return {
      title: "Checkout",
      subtitle: "Secure checkout. Authentic formulas. Worldwide from the house.",
    };
  }

  if (pathname === "/journal" || pathname.startsWith("/journal/")) {
    return {
      title: "The house journal",
      subtitle: "How to choose the ritual for your skin",
    };
  }

  if (pathname === "/quiz") {
    return {
      title: "Find your ritual",
      subtitle: "A sixty-second match, then the decoder",
    };
  }

  if (pathname === "/about") {
    return {
      title: "Our story",
      subtitle: "The Glow You Deserve, Backed by Real Science.",
    };
  }

  if (pathname === "/devices") {
    return {
      title: "Tools",
      subtitle: "Parnell under-eye patches, and tools we ship today.",
    };
  }

  if (pathname.startsWith("/product/")) {
    return {
      title: "Product",
      subtitle: "What it is for, then checkout",
    };
  }

  return {
    title: "Lorraine Beauté",
    subtitle: "The Korean houses we carry",
  };
}

export function introTitleForHref(href: string): { title: string; variant: "brand" | "page" } {
  const url = href.split("#")[0] || "/";
  const [pathPart, query = ""] = url.split("?");
  const pathname = pathPart || "/";
  const params = new URLSearchParams(query);
  const intro = introForPath(pathname, params.get("category"), params.get("concern"));
  if (!intro) {
    return { title: "Lorraine Beauté", variant: "brand" };
  }
  return { title: intro.title, variant: "page" };
}
