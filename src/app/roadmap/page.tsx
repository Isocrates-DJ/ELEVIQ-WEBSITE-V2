import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { absoluteUrl } from "@/lib/seo/site";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

const cardBorder = {
  gradientColors: { primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" },
  backgroundColor: "#111114",
  borderWidth: 1,
  animationSpeed: 9,
} as const;

const ROADMAP_DESCRIPTION =
  "What ELVQ has shipped, what's coming in V1, and where the platform is going. Built in public.";

export const metadata: Metadata = {
  title: "Roadmap — what's shipped and what's next",
  description: ROADMAP_DESCRIPTION,
  alternates: { canonical: "/roadmap" },
  openGraph: {
    title: "Roadmap · ELVQ",
    description: ROADMAP_DESCRIPTION,
    url: absoluteUrl("/roadmap"),
    type: "website",
  },
  twitter: {
    title: "Roadmap · ELVQ",
    description: ROADMAP_DESCRIPTION,
  },
};

export default async function RoadmapPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const r = tr.roadmap;

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Roadmap", path: "/roadmap" },
        ])}
      />
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[60ch]">
            <Reveal>
              <Eyebrow>{r.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                {r.headline}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">{r.subheadline}</p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Status bar ─── */}
      <div className="border-y border-border py-6">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center gap-8 md:gap-16">
              <StatItem value="5" label={r.status.agentsLive} />
              <StatItem value="6" label={r.status.v1Features} />
              <StatItem value="Q2" label={r.status.firstPaidPlans} />
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-sm font-medium text-accent">{r.status.earlyAccess}</span>
              </div>
            </div>
          </Reveal>
        </Container>
      </div>

      {/* ─── Shipped ─── */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {r.shipped.badge}
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">{r.shipped.heading}</h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">{r.shipped.subheading}</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {r.shipped.items.map((s, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-bg-elevated p-5 h-full">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <p className="text-sm font-medium text-fg">{s.item}</p>
                    </div>
                    <p className="text-sm text-fg-secondary leading-relaxed">{s.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── V1 ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-fg-muted/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-fg-muted">
                  {r.v1.badge}
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">{r.v1.heading}</h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">{r.v1.subheading}</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {r.v1.items.map((item, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <BorderRotate {...cardBorder} borderRadius={16} className="p-5 h-full">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-fg">{item.item}</p>
                        <span className="shrink-0 font-mono text-xs text-fg-subtle">{item.quarter}</span>
                      </div>
                      <p className="text-sm text-fg-secondary leading-relaxed">{item.description}</p>
                    </div>
                  </BorderRotate>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── V2 ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div>
            <Reveal>
              <div className="flex flex-col gap-2 mb-10">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-fg-muted/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                  {r.v2.badge}
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">{r.v2.heading}</h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">{r.v2.subheading}</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {r.v2.items.map((item, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <div className="flex flex-col gap-2 rounded-lg border border-border/60 p-5 h-full">
                    <p className="text-sm font-medium text-fg-secondary">{item.item}</p>
                    <p className="text-sm text-fg-muted leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── V3 ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div>
            <Reveal>
              <div className="flex flex-col gap-6 mb-8">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-fg-muted/10 px-2.5 py-1 font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                  {r.v3.badge}
                </span>
                <div>
                  <h2 className="text-2xl font-medium tracking-tight text-fg">{r.v3.heading}</h2>
                  <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">{r.v3.subheading}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {r.v3.items.map((item) => (
                  <li key={item}>
                    <BorderRotate
                      {...cardBorder}
                      borderRadius={16}
                      animationSpeed={12}
                      className="px-4 py-3 w-full"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
                        <span className="text-sm text-fg-muted">{item}</span>
                      </div>
                    </BorderRotate>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── CTA ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-8 md:p-12 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2 max-w-[48ch]">
                <h2 className="text-2xl font-medium tracking-tight text-fg">{r.cta.heading}</h2>
                <p className="text-fg-secondary">{r.cta.p}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">{r.cta.cta1}</Button>
                <Button href="/platform" size="lg" variant="secondary">{r.cta.cta2}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-2xl font-medium tracking-tight text-fg">{value}</p>
      <p className="text-sm text-fg-muted">{label}</p>
    </div>
  );
}
