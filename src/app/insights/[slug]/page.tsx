import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import { absoluteUrl } from "@/lib/seo/site";
import { articles, getArticle, getArticleSlugs, type ContentBlock } from "@/lib/articles";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle(params.slug);
  if (!article) return {};

  const url = absoluteUrl(`/insights/${article.slug}`);
  const publishedIso = parseDateOrNow(article.date);

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    authors: [{ name: article.author }],
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: publishedIso,
      modifiedTime: publishedIso,
      authors: [article.author],
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

function parseDateOrNow(input: string): string {
  const parsed = new Date(input);
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

export default function ArticlePage({ params }: Props) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const currentIndex = articles.findIndex((a) => a.slug === article.slug);
  const related = articles.filter((_, i) => i !== currentIndex).slice(0, 2);

  return (
    <main>
      <JsonLd
        data={[
          blogPostingSchema({
            slug: article.slug,
            title: article.title,
            excerpt: article.excerpt,
            category: article.category,
            date: article.date,
            author: article.author,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/insights" },
            { name: article.title, path: `/insights/${article.slug}` },
          ]),
        ]}
      />
      {/* ─── Article header ─── */}
      <section className="pt-16 pb-10 md:pt-24 md:pb-12">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 max-w-[68ch]">
              <div className="flex items-center gap-2 text-xs">
                <Link
                  href="/insights"
                  className="font-mono uppercase tracking-[0.15em] text-fg-muted hover:text-fg-secondary transition-colors"
                >
                  Insights
                </Link>
                <span className="text-fg-subtle">/</span>
                <span className="font-mono uppercase tracking-[0.15em] text-accent">
                  {article.category}
                </span>
              </div>
              <h1 className="text-3xl font-medium tracking-tighter text-fg md:text-4xl lg:text-5xl">
                {article.title}
              </h1>
              <p className="text-base text-fg-secondary leading-relaxed">
                {article.excerpt}
              </p>
              <div className="flex items-center gap-4 border-t border-border pt-5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 font-mono text-xs font-medium text-accent">
                  {article.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-fg">{article.author}</p>
                  <p className="text-xs text-fg-muted">
                    {article.date} · {article.readTime}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ─── Article body ─── */}
      <section className="border-t border-border pb-16 pt-10 md:pb-20 md:pt-12">
        <Container>
          <div className="max-w-[68ch]">
            {article.body.map((block, i) => (
              <ArticleBlock key={i} block={block} />
            ))}
          </div>
        </Container>
      </section>

      {/* ─── Related ─── */}
      {related.length > 0 && (
        <section className="border-t border-border py-14 md:py-18">
          <Container>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle mb-8">
                More from Insights
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.07}>
                  <Link
                    href={`/insights/${r.slug}`}
                    className="group flex flex-col gap-3 rounded-xl border border-border bg-bg-elevated p-6 transition-colors duration-200 hover:border-border-strong"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-muted">
                      {r.category}
                    </span>
                    <p className="text-sm font-medium text-fg group-hover:text-fg leading-snug">
                      {r.title}
                    </p>
                    <span className="text-xs text-fg-subtle group-hover:text-fg-secondary mt-auto transition-colors">
                      Read → 
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}

/* ── Content block renderer ─────────────────────────────────────── */

function ArticleBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="mt-5 text-base text-fg-secondary leading-relaxed first:mt-0">
          {block.text}
        </p>
      );

    case "h2":
      return (
        <h2 className="mt-10 mb-1 text-xl font-medium tracking-tight text-fg">
          {block.text}
        </h2>
      );

    case "h3":
      return (
        <h3 className="mt-7 mb-1 text-base font-medium text-fg">
          {block.text}
        </h3>
      );

    case "ul":
      return (
        <ul className="mt-5 flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-fg-secondary leading-relaxed">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      );

    case "quote":
      return (
        <blockquote className="mt-8 mb-8 border-l-2 border-accent pl-6">
          <p className="text-base italic text-fg leading-relaxed">&ldquo;{block.text}&rdquo;</p>
          {block.attribution && (
            <footer className="mt-2 text-xs text-fg-muted">— {block.attribution}</footer>
          )}
        </blockquote>
      );

    case "cta":
      return (
        <div className="mt-12 rounded-xl border border-border bg-bg-elevated p-7 md:p-8">
          <p className="text-lg font-medium tracking-tight text-fg">{block.heading}</p>
          <p className="mt-2 text-sm text-fg-secondary leading-relaxed">{block.body}</p>
          <div className="mt-5">
            <Button href={block.href} size="sm">
              {block.label}
            </Button>
          </div>
        </div>
      );

    default:
      return null;
  }
}
