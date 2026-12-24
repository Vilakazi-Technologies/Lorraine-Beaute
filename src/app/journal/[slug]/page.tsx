import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getJournalArticle, JOURNAL } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) return { title: "Journal | Lorraine Beauté" };
  return { title: `${article.title} | Lorraine Beauté`, description: article.dek };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalArticle(slug);
  if (!article) notFound();

  return (
    <main className="bg-paper min-h-screen">
      <div className="relative min-h-[52vh] sm:min-h-[64vh] bg-[#2a2422]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          priority
          className="object-contain object-center p-6 sm:p-10"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-black/20" />
      </div>
      <article className="relative max-w-2xl mx-auto px-5 sm:px-8 -mt-16 sm:-mt-24 pb-16 sm:pb-24">
        <div className="bg-paper/95 backdrop-blur-sm border border-border/50 px-5 sm:px-10 py-10 sm:py-14">
          <Link
            href="/journal"
            className="text-[10px] tracking-[0.22em] uppercase text-gold hover:text-accent"
          >
            Journal
          </Link>
          <p className="mt-6 text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
            {article.date}
          </p>
          <h1 className="mt-3 font-serif text-[1.85rem] sm:text-5xl font-medium leading-tight">
            {article.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{article.dek}</p>
          <div className="mt-10 space-y-5">
            {article.blocks?.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={`${block.type}-${i}`}
                    className="font-serif text-2xl sm:text-3xl font-medium pt-6"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "h3") {
                return (
                  <h3
                    key={`${block.type}-${i}`}
                    className="font-serif text-xl font-medium pt-3"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "meta") {
                return (
                  <p
                    key={`${block.type}-${i}`}
                    className="text-sm text-muted-foreground leading-relaxed italic"
                  >
                    {block.text}
                  </p>
                );
              }
              if (block.text.startsWith("Ready to transform")) {
                return (
                  <p
                    key={`${block.type}-${i}`}
                    className="text-[0.95rem] leading-relaxed text-foreground/90"
                  >
                    Ready to transform your skin barrier?{" "}
                    <Link
                      href={article.productHref}
                      className="text-accent hover:text-accent-dark underline underline-offset-4"
                    >
                      Click here to shop by your Skin Goal today.
                    </Link>
                  </p>
                );
              }
              return (
                <p
                  key={`${block.type}-${i}`}
                  className="text-[0.95rem] leading-relaxed text-foreground/90"
                >
                  {block.text}
                </p>
              );
            })}
            {!article.blocks &&
              article.body.map((p) => (
                <p key={p.slice(0, 40)} className="text-[0.95rem] leading-relaxed text-foreground/90">
                  {p}
                </p>
              ))}
          </div>
          <p className="mt-12 pt-8 border-t border-border/70 flex flex-col sm:flex-row gap-4">
            <Link
              href={article.productHref}
              className="text-sm tracking-[0.08em] uppercase text-accent hover:text-accent-dark"
            >
              {article.slug === "k-beauty-master-guide"
                ? "Click here to shop by your Skin Goal today."
                : `Shop ${article.productLabel}`}
            </Link>
            <Link
              href="/quiz"
              className="text-sm tracking-[0.08em] uppercase text-muted-foreground hover:text-accent"
            >
              Take the 60-second quiz
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}
