"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { collections, type Product } from "@/lib/products";
import { useCatalog } from "@/lib/catalog-context";
import { ProductCard } from "@/components/product-card";
import { FragranceCompareCard } from "@/components/fragrance-compare";
import { FragranceDeliveryNotice } from "@/components/fragrance-delivery-notice";
import { isFragranceProduct } from "@/lib/fragrance";
import { SHOP_CONCERNS, getShopConcern, productMatchesConcern } from "@/lib/shop-concerns";
import { cn, FREE_SHIPPING_THRESHOLD } from "@/lib/utils";
import { useFormatPrice } from "@/lib/currency-context";

const baseCategories = [
  { slug: "all", name: "All" },
  { slug: "skincare", name: "Skincare" },
];

const categoryDescriptions: Record<string, string> = {
  skincare: "Serums, creams, SPF, and masks for the job on your skin.",
  fragrance: "Dubai-house colognes, each shown inspired by the designer scent you already know.",
};

function countBrands(products: Product[], predicate: (product: Product) => boolean) {
  const counts = new Map<string, number>();
  for (const product of products) {
    if (!predicate(product)) continue;
    const brand = (product.brand ?? "").trim();
    if (!brand) continue;
    counts.set(brand, (counts.get(brand) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
}

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function productMatchesQuery(product: Product, terms: string[]) {
  const f = product.fragrance;
  const hay = normalizeText(
    [
      product.name,
      product.brand ?? "",
      product.category,
      product.description,
      product.longDescription ?? "",
      ...(product.tags ?? []),
      product.sku,
      f?.inspiredBy ?? "",
      f?.inspiredByHouse ?? "",
      f?.scentFamily ?? "",
      f?.notes?.top ?? "",
      f?.notes?.heart ?? "",
      f?.notes?.base ?? "",
    ].join(" ")
  );
  return terms.every((term) => hay.includes(term));
}

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const formatPrice = useFormatPrice();
  const categoryParam = searchParams.get("category");
  const concernParam = searchParams.get("concern");
  const brandParam = searchParams.get("brand") ?? "";
  const qParam = searchParams.get("q") ?? "";
  const [activeCategory, setActiveCategory] = useState(categoryParam ?? "all");
  const [activeConcern, setActiveConcern] = useState(concernParam ?? "");
  const [activeBrand, setActiveBrand] = useState(brandParam);
  const [query, setQuery] = useState(qParam);
  const [sortBy, setSortBy] = useState("popular");
  const [visible, setVisible] = useState(48);
  const { products, loading } = useCatalog();

  const kbeautyBrands = useMemo(
    () => countBrands(products, (product) => !isFragranceProduct(product)),
    [products]
  );
  const fragranceBrands = useMemo(
    () => countBrands(products, (product) => isFragranceProduct(product)),
    [products]
  );
  const allBrands = useMemo(
    () => [...kbeautyBrands, ...fragranceBrands],
    [kbeautyBrands, fragranceBrands]
  );

  const activeBrandKey = activeBrand.trim().toLowerCase();
  const canonicalBrand = useMemo(() => {
    if (!activeBrandKey) return "";
    return (
      allBrands.find((brand) => brand.name.toLowerCase() === activeBrandKey)?.name ??
      activeBrand.trim()
    );
  }, [activeBrand, activeBrandKey, allBrands]);
  const brandIsFragrance = useMemo(
    () => fragranceBrands.some((brand) => brand.name.toLowerCase() === activeBrandKey),
    [activeBrandKey, fragranceBrands]
  );

  const shopCategories = [
    ...baseCategories,
    ...collections.filter((c) => products.some((p) => p.category === c.slug)),
  ];

  useEffect(() => {
    setActiveCategory(categoryParam ?? "all");
    setActiveConcern(concernParam ?? "");
    setActiveBrand(brandParam);
    setQuery(qParam);
    setVisible(48);
  }, [categoryParam, concernParam, brandParam, qParam]);

  const pushShop = (next: { category?: string; concern?: string; brand?: string; q?: string }) => {
    const category = next.category ?? activeCategory;
    const concern = next.concern ?? activeConcern;
    const brand = next.brand ?? activeBrand;
    const q = next.q ?? query;
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (concern) params.set("concern", concern);
    if (brand.trim()) params.set("brand", brand.trim());
    if (q.trim()) params.set("q", q.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const selectConcern = (slug: string) => {
    setActiveConcern(slug);
    setVisible(48);
    const next: { concern: string; category?: string; brand?: string } = { concern: slug };
    if (slug === "fragrance") {
      if (activeBrand && !brandIsFragrance) {
        next.brand = "";
        setActiveBrand("");
      }
    } else {
      if (activeCategory === "fragrance") {
        next.category = "all";
        setActiveCategory("all");
      }
      if (brandIsFragrance) {
        next.brand = "";
        setActiveBrand("");
      }
    }
    pushShop(next);
  };

  const selectCategory = (slug: string) => {
    setActiveCategory(slug);
    setVisible(48);
    const next: { category: string; concern?: string; brand?: string } = { category: slug };
    if (slug === "fragrance") {
      if (activeConcern && activeConcern !== "fragrance") {
        next.concern = "";
        setActiveConcern("");
      }
    } else {
      if (activeConcern === "fragrance") {
        next.concern = "";
        setActiveConcern("");
      }
      if (brandIsFragrance) {
        next.brand = "";
        setActiveBrand("");
      }
    }
    pushShop(next);
  };

  const selectBrand = (brand: string) => {
    const trimmed = brand.trim();
    setActiveBrand(trimmed);
    setVisible(48);
    const pickedFragrance = fragranceBrands.some((item) => item.name === trimmed);
    const next: { brand: string; category?: string; concern?: string } = { brand: trimmed };
    if (trimmed) {
      if (pickedFragrance) {
        if (activeCategory !== "all" && activeCategory !== "fragrance") {
          next.category = "fragrance";
          setActiveCategory("fragrance");
        }
        if (activeConcern && activeConcern !== "fragrance") {
          next.concern = "";
          setActiveConcern("");
        }
      } else {
        if (activeConcern === "fragrance") {
          next.concern = "";
          setActiveConcern("");
        }
        if (activeCategory === "fragrance") {
          next.category = "all";
          setActiveCategory("all");
        }
      }
    }
    pushShop(next);
  };

  const qTerms = normalizeText(query.trim()).split(/\s+/).filter(Boolean);
  const filtered = products
    .filter((p) => {
      const isFg = isFragranceProduct(p);
      if (activeConcern === "fragrance" || activeCategory === "fragrance") {
        if (!isFg) return false;
      } else if (brandIsFragrance) {
        if (!isFg) return false;
      } else if (isFg) {
        return false;
      }

      if (activeConcern !== "fragrance" && activeCategory !== "fragrance") {
        if (activeCategory === "skincare") {
          if (p.supplier !== "k-beauty") return false;
        } else if (activeCategory !== "all") {
          if (p.category !== activeCategory) return false;
        }
      }

      if (
        activeConcern &&
        activeConcern !== "fragrance" &&
        !productMatchesConcern(p, activeConcern)
      ) {
        return false;
      }

      if (activeBrandKey && (p.brand ?? "").trim().toLowerCase() !== activeBrandKey) {
        return false;
      }

      if (qTerms.length > 0 && !productMatchesQuery(p, qTerms)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviewCount - a.reviewCount;
    });

  const activeLabel =
    shopCategories.find((c) => c.slug === activeCategory)?.name ?? "Shop";
  const concernMeta = getShopConcern(activeConcern);

  const description = canonicalBrand
    ? brandIsFragrance
      ? "Dubai-house colognes, each shown inspired by the designer scent you already know."
      : `Korean skincare and colour from ${canonicalBrand}, with the full house routine.`
    : concernMeta?.note ??
      categoryDescriptions[activeCategory] ??
      `The Korean houses we ship worldwide, plus a fragrance aisle. Complimentary over ${formatPrice(FREE_SHIPPING_THRESHOLD)}.`;

  const heading = canonicalBrand
    ? canonicalBrand
    : concernMeta
      ? `Shop ${concernMeta.label.toLowerCase()}`
      : activeCategory === "all"
        ? "All Products"
        : activeLabel;
  const fragranceAisle =
    activeConcern === "fragrance" || activeCategory === "fragrance" || brandIsFragrance;
  const shown = fragranceAisle ? filtered.slice(0, visible) : filtered;
  const fragranceSearchSuggestion =
    !fragranceAisle &&
    filtered.length === 0 &&
    qTerms.length > 0 &&
    products.some((p) => isFragranceProduct(p) && productMatchesQuery(p, qTerms));

  return (
    <main className="py-10 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h1 className="font-serif text-[1.85rem] sm:text-4xl lg:text-[3.15rem] font-medium mb-3 sm:mb-4">
            {heading}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-lg mx-auto px-2">
            {description}
          </p>
          {fragranceAisle ? (
            <FragranceDeliveryNotice className="max-w-2xl mx-auto mt-5 sm:mt-6 text-center" />
          ) : null}
        </motion.div>

        <div className="flex flex-col gap-6 mb-8 sm:mb-10">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              pushShop({ q: query });
            }}
            className="w-full"
          >
            <label htmlFor="shop-search" className="sr-only">
              Search the shop
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(48);
              }}
              placeholder="Search products, brands, or concerns"
              className="w-full border border-border rounded-full px-4 py-2.5 text-sm bg-background focus:outline-none focus:border-accent"
            />
          </form>

          <div id="shop-by-brand" className="scroll-mt-36">
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-[10px] tracking-[0.28em] uppercase text-gold">
                Shop by brand
              </p>
              {!loading && allBrands.length > 0 ? (
                <span className="text-[11px] text-muted-foreground">
                  {allBrands.length} brands
                </span>
              ) : null}
            </div>
            <div className="flex flex-col gap-2.5">
              <div className="overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="flex gap-2 min-w-max sm:min-w-0 sm:flex-wrap pb-1">
                  <button
                    type="button"
                    onClick={() => selectBrand("")}
                    className={cn(
                      "shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap",
                      !canonicalBrand
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    All brands
                  </button>
                  {kbeautyBrands.map((brand) => (
                    <button
                      key={brand.name}
                      type="button"
                      onClick={() => selectBrand(brand.name)}
                      className={cn(
                        "shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap",
                        activeBrandKey === brand.name.toLowerCase()
                          ? "bg-accent text-white"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {brand.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <label
                  htmlFor="shop-brand-select"
                  className="text-[11px] text-muted-foreground sm:shrink-0"
                >
                  Every brand, including fragrance houses
                </label>
                <select
                  id="shop-brand-select"
                  value={canonicalBrand}
                  onChange={(e) => selectBrand(e.target.value)}
                  className="border border-border rounded-full px-4 py-2 text-xs sm:text-sm bg-background focus:outline-none focus:border-accent sm:min-w-[14rem] sm:max-w-xs"
                >
                  <option value="">All brands ({allBrands.length})</option>
                  {canonicalBrand &&
                  !allBrands.some(
                    (brand) => brand.name.toLowerCase() === canonicalBrand.toLowerCase()
                  ) ? (
                    <option value={canonicalBrand}>{canonicalBrand}</option>
                  ) : null}
                  <optgroup label="Korean skincare & colour">
                    {kbeautyBrands.map((brand) => (
                      <option key={brand.name} value={brand.name}>
                        {brand.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Fragrance houses">
                    {fragranceBrands.map((brand) => (
                      <option key={brand.name} value={brand.name}>
                        {brand.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>
          </div>

          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">
              Shop by concern
            </p>
            <div className="overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="flex gap-2 min-w-max sm:min-w-0 sm:flex-wrap pb-1">
                <button
                  type="button"
                  onClick={() => selectConcern("")}
                  className={cn(
                    "shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap",
                    !activeConcern
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  Any concern
                </button>
                {SHOP_CONCERNS.map((concern) => (
                  <button
                    key={concern.slug}
                    type="button"
                    onClick={() => selectConcern(concern.slug)}
                    className={cn(
                      "shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap",
                      activeConcern === concern.slug
                        ? "bg-accent text-white"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {concern.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="flex gap-2 min-w-max sm:min-w-0 sm:flex-wrap pb-1 sm:pb-0">
              {shopCategories.map((col) => (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => selectCategory(col.slug)}
                  className={cn(
                    "shrink-0 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm transition-colors whitespace-nowrap",
                    activeCategory === col.slug
                      ? "bg-accent text-white"
                      : "border border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  {col.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">
              {loading ? "…" : `${filtered.length} product${filtered.length !== 1 ? "s" : ""}`}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="ml-auto border border-border rounded-full px-4 py-2 text-xs sm:text-sm bg-background focus:outline-none focus:border-accent min-w-[9.5rem]"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-muted-foreground py-20">Loading catalog…</p>
        ) : (
          <div
            className={
              fragranceAisle
                ? "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
                : "grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8"
            }
          >
            {shown.map((product, i) =>
              fragranceAisle && isFragranceProduct(product) ? (
                <FragranceCompareCard key={product.id} product={product} index={i} />
              ) : (
                <ProductCard key={product.id} product={product} index={i} />
              )
            )}
          </div>
        )}

        {!loading && fragranceAisle && shown.length < filtered.length ? (
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => setVisible((n) => n + 48)}
              className="px-8 py-3 bg-foreground text-background text-xs tracking-[0.15em] uppercase font-medium hover:bg-accent transition-colors"
            >
              Load more
            </button>
          </div>
        ) : null}

        {!loading && filtered.length === 0 && (
          <div className="text-center text-muted-foreground py-20 space-y-4">
            <p>Nothing in this aisle today. Try another brand, search, or concern.</p>
            {fragranceSearchSuggestion ? (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("fragrance");
                  setActiveConcern("");
                  setActiveBrand("");
                  setVisible(48);
                  pushShop({ category: "fragrance", concern: "", brand: "" });
                }}
                className="text-accent text-sm tracking-wide uppercase font-medium"
              >
                Search fragrances for “{query.trim()}”
              </button>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
