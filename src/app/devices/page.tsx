import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { loadMergedCatalog } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export const metadata: Metadata = {
  title: "Tools for the skin | Lorraine Beauté",
  description: "Parnell bakuchiol retinol wild yam eye patches, and tools Lorraine Beauté ships today.",
};

export default async function DevicesPage() {
  const catalog = await loadMergedCatalog(true);
  const tools = catalog.filter((p) => p.category === "tools");

  return (
    <main className="bg-paper min-h-screen">
      <section className="relative w-full overflow-hidden bg-[#141210] text-white">
        <div className="relative w-full min-h-[24rem] sm:min-h-[24rem] lg:min-h-[28rem]">
          <Image
            src="/campaign/hd/hero-devices-wide.jpg"
            alt="Tools for the skin, Lorraine Beauté"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141210] via-[#141210]/45 to-transparent" />
          <div className="absolute inset-0 max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 flex flex-col justify-end">
            <p className="text-[10px] tracking-[0.28em] sm:tracking-[0.34em] uppercase text-gold mb-4">Tools</p>
            <h1 className="font-serif text-[1.85rem] sm:text-6xl font-medium leading-[1.05] max-w-3xl">
              Tools for the skin
            </h1>
            <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-white/80">
              {tools.length > 0
                ? "Parnell hydrogel patches for under-eye slack, puff, and leftover darkness. The tools we ship today."
                : "Tools from the house appear here when they are in."}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        {tools.length > 0 ? (
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {tools.map((product, i) => (
              <li key={product.id}>
                <ProductCard product={product} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            No tools in today. Shop formulas in the meantime.
          </p>
        )}
        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center border border-foreground/25 px-7 py-3.5 text-[11px] tracking-[0.18em] uppercase font-medium hover:border-foreground transition-colors"
          >
            Shop formulas
          </Link>
        </div>
      </section>
    </main>
  );
}
