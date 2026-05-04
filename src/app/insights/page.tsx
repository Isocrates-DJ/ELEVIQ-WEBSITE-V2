import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical thinking on AI, growth strategy, and building a business that compounds. Written by the team running ELVQ.",
};

const categories = [...new Set(articles.map((a) => a.category))];

export default function InsightsPage() {
  const [featured, ...rest] = articles;

  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[58ch]">
            <Reveal>
              <Eyebrow>Insights</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                Thinking out loud.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                Practical writing on AI, growth strategy, and building a
                business that compounds. No recycled advice — only what
                we&apos;ve tested in real client work.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Featured article ─── */}
      <section className="border-t border-border py-14 md:py-18">
        <Container>
          <Reveal>
            <Link
              href={`/insights/${featured.slug}`}
              className="group block rounded-xl border border-border bg-bg-elevated p-8 md:p-10 transition-colors duration-200 hover:border-border-strong"
            >
              <div className="flex flex-col gap-5 md:grid md:grid-cols-[1fr_auto] md:items-start">
                <div className="flex flex-col gap-4 max-w-[60ch]">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                      {featured.category}
                    </span>
                    <span className="text-fg-subtle">·</span>
                    <span className="font-mono text-xs text-fg-subtle">{featured.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-medium tracking-tight text-fg group-hover:text-fg transition-colors md:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    {featured.excerpt}
                  </p>
                </div>
                <div className="self-center text-2xl text-fg-subtle group-hover:text-fg-secondary transition-colors md:text-3xl">
                  →
                </div>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 font-mono text-[10px] font-medium text-accent">
                  {featured.author.charAt(0)}
                </div>
                <span className="text-xs text-fg-muted">{featured.author}</span>
                <span className="text-fg-subtle">·</span>
                <span className="text-xs text-fg-muted">{featured.date}</span>
              </div>
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* ─── Article grid ─── */}
      {rest.length > 0 && (
        <section className="border-t border-border py-14 md:py-18">
          <Container>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {rest.map((article, i) => (
                <Reveal key={article.slug} delay={i * 0.07}>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="group flex h-full flex-col gap-4 rounded-xl border border-border bg-bg-elevated p-6 transition-colors duration-200 hover:border-border-strong"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-muted">
                        {article.category}
                      </span>
                      <span className="text-fg-subtle">·</span>
                      <span className="font-mono text-xs text-fg-subtle">{article.readTime}</span>
                    </div>
                    <h2 className="text-lg font-medium tracking-tight text-fg group-hover:text-fg transition-colors">
                      {article.title}
                    </h2>
                    <p className="flex-1 text-sm text-fg-secondary leading-relaxed">
                      {article.excerpt}
                    </p>
                    <div className="flex items-center justify-between border-t border-border pt-4 mt-auto">
                      <span className="text-xs text-fg-muted">{article.date}</span>
                      <span className="text-sm text-fg-subtle group-hover:text-fg-secondary transition-colors">
                        Read →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ─── Categories ─── */}
      <section className="border-t border-border py-10">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle mr-2">
                Topics
              </span>
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-border px-3 py-1 font-mono text-xs text-fg-muted"
                >
                  {cat}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
