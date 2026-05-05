import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About",
  description:
    "ELVQ is built by a growth practitioner who ran out of patience with AI tools that forget who you are. Here's the full story.",
};

export default async function AboutPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const a = tr.about;

  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[58ch]">
            <Reveal>
              <Eyebrow>{a.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                {a.headline}<br />{a.headlineSub}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                {a.subheadline}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Founder ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20 md:items-start">
            <Reveal>
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {a.founder.title}
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {a.founder.role}
                </p>
                <div className="flex flex-col gap-4 text-sm text-fg-secondary leading-relaxed">
                  <p>{a.founder.p1}</p>
                  <p>{a.founder.p2}</p>
                  <p>{a.founder.p3}</p>
                  <p>{a.founder.p4}</p>
                </div>
                <div className="flex gap-4 pt-2">
                  <Link
                    href="https://linkedin.com/in/julianpeters"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-fg-muted hover:text-fg-secondary transition-colors"
                  >
                    {a.founder.linkedIn}
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex flex-col gap-6">
                <div className="aspect-[4/5] w-full max-w-sm rounded-xl border border-border bg-bg-elevated flex items-end p-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-fg">Julian Peters</p>
                    <p className="text-xs text-fg-muted">Founder, ELVQ</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 rounded-lg border border-border bg-bg-elevated p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                    {a.founder.currentlyLabel}
                  </p>
                  <ul className="flex flex-col gap-2">
                    {a.founder.currentlyItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── The model ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.5fr] md:gap-20 md:items-start">
            <Reveal>
              <div className="flex flex-col gap-4 md:sticky md:top-28">
                <Eyebrow>{a.model.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {a.model.heading}
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col gap-6">
              <Reveal delay={0.05}>
                <p className="text-fg-secondary leading-relaxed">{a.model.p1}</p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-fg-secondary leading-relaxed">{a.model.p2}</p>
              </Reveal>
              <Reveal delay={0.11}>
                <p className="text-fg-secondary leading-relaxed">{a.model.p3}</p>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-2 rounded-lg border border-accent/20 bg-accent/[0.06] p-5">
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    <span className="font-medium text-fg">{a.model.rulePrefix}</span>{" "}
                    {a.model.rule}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Timeline ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{a.timeline.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {a.timeline.heading}
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col gap-0">
              {a.timeline.items.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.07}>
                  <div className="grid grid-cols-[80px_1fr] gap-6 border-t border-border py-6 last:border-b">
                    <p className="font-mono text-xs text-fg-subtle pt-0.5">{item.year}</p>
                    <div className="flex flex-col gap-1.5">
                      <p className="text-sm font-medium text-fg">{item.event}</p>
                      <p className="text-sm text-fg-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Values ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{a.values.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {a.values.heading}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {a.values.items.map((v, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="flex flex-col gap-3 rounded-lg border border-border bg-bg-elevated p-6 h-full">
                    <p className="text-sm font-medium text-fg">{v.title}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{v.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── CTA ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-8 md:p-12 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2 max-w-[48ch]">
                <h2 className="text-2xl font-medium tracking-tight text-fg">{a.cta.heading}</h2>
                <p className="text-fg-secondary">{a.cta.subheading}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">{a.cta.cta1}</Button>
                <Button href="/contact" size="lg" variant="secondary">{a.cta.cta2}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
