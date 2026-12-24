import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { getProductEditorial } from "@/lib/product-editorial";
import { isHouseStill } from "@/lib/campaign-still";
import { HOUSE_STILLS } from "@/lib/campaign-gallery";
import { isHomepageReservedStill } from "@/lib/homepage-stills";
import { isFragranceProduct } from "@/lib/fragrance";

export function ProductEditorialBlock({ product }: { product: Product }) {
  const copy = getProductEditorial(product);
  const fragrance = isFragranceProduct(product);
  const leftover = (HOUSE_STILLS[product.sku]?.stills ?? []).find(
    (src) => isHouseStill(src) && !isHomepageReservedStill(src)
  );
  const still = fragrance ? undefined : leftover;

  return (
    <section className="mt-16 sm:mt-24 border-t border-border pt-14 sm:pt-20">
      <p className="text-[10px] tracking-[0.28em] uppercase text-gold mb-3">
        How to live with it
      </p>
      <h2 className="font-serif text-[1.85rem] sm:text-5xl font-medium mb-6 max-w-2xl leading-tight">
        {fragrance
          ? "Who it is for, how to wear it, how long it lasts"
          : "Who it is for, how to use it, when you may notice"}
      </h2>
      <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-12">
        {fragrance
          ? "Scent sits differently on every skin. Unopened returns sit under thirty days. If you wore it as directed and it still does not suit you, write to the house."
          : "Results vary. Unopened returns sit under thirty days. If you used it as directed and it still does not suit you, write to the house."}
      </p>

      {still && (
        <div className="relative aspect-[16/8] sm:aspect-[16/6] overflow-hidden bg-[#cfc6b8] mb-12 max-w-4xl">
          <Image
            src={still}
            alt={`${product.name} on stone`}
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 800px"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <div>
          <h3 className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground mb-4">
            Who it is for
          </h3>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">{copy.whoItsFor}</p>
        </div>
        <div>
          <h3 className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground mb-4">
            {fragrance ? "Wear" : "Skin types"}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {copy.skinTypes.map((t) => (
              <li
                key={t}
                className="text-[11px] tracking-[0.12em] uppercase border border-border px-3 py-1.5 text-foreground/80"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground mb-4">
            {fragrance ? "How long it lasts" : "How long until you may notice"}
          </h3>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">{copy.timeToNotice}</p>
        </div>
        <div>
          <h3 className="text-[11px] tracking-[0.22em] uppercase text-muted-foreground mb-4">
            {fragrance ? "How to wear it" : "How to use: the ritual"}
          </h3>
          <p className="text-base sm:text-lg leading-relaxed text-foreground/90">{copy.howToUse}</p>
        </div>
      </div>

      <div className="mt-14 bg-cream/80 border border-border/80 px-5 py-8 sm:px-10 sm:py-10">
        <p className="text-[10px] tracking-[0.22em] uppercase text-gold mb-2">
          The house guarantee
        </p>
        <h3 className="font-serif text-2xl sm:text-3xl mb-4">If it does not work, you are not stuck.</h3>
        <p className="text-base leading-relaxed text-muted-foreground max-w-2xl">
          {copy.ifItDoesntWork}
        </p>
        <p className="mt-5 text-sm">
          <Link href="/returns" className="underline underline-offset-4 hover:text-accent">
            Returns &amp; after-use care
          </Link>
        </p>
      </div>
    </section>
  );
}
