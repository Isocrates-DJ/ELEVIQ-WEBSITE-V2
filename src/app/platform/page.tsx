import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { JsonLd } from "@/components/seo/json-ld";
import {
  breadcrumbSchema,
  softwareApplicationSchema,
} from "@/lib/seo/schemas";
import { absoluteUrl } from "@/lib/seo/site";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

const cardBorder = {
  gradientColors: { primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" },
  backgroundColor: "#111114",
  borderWidth: 1,
  borderRadius: 10,
  animationSpeed: 9,
} as const;

const PLATFORM_DESCRIPTION =
  "The only AI workspace that remembers your business. Five specialist agents — Strategy, Content, Marketing, Research, Tech — built for NL founders.";

export const metadata: Metadata = {
  title: "AI workspace with cross-agent memory",
  description: PLATFORM_DESCRIPTION,
  alternates: { canonical: "/platform" },
  openGraph: {
    title: "AI workspace with cross-agent memory · ELVQ",
    description: PLATFORM_DESCRIPTION,
    url: absoluteUrl("/platform"),
    type: "website",
  },
  twitter: {
    title: "AI workspace with cross-agent memory · ELVQ",
    description: PLATFORM_DESCRIPTION,
  },
};

export default async function PlatformPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const p = tr.platform;

  return (
    <main>
      <JsonLd
        data={[
          softwareApplicationSchema({
            url: absoluteUrl("/platform"),
            description: PLATFORM_DESCRIPTION,
            tiers: [
              { name: "Free", priceEur: 0, anchor: absoluteUrl("/pricing#free") },
              { name: "Pro", priceEur: 29, anchor: absoluteUrl("/pricing#pro") },
              { name: "Studio", priceEur: 99, anchor: absoluteUrl("/pricing#studio") },
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Platform", path: "/platform" },
          ]),
        ]}
      />
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[68ch]">
            <Reveal>
              <div className="flex items-center gap-3">
                <Eyebrow>{p.eyebrow}</Eyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/5 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  {p.soonBadge}
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl lg:text-6xl">
                {p.headline}{" "}
                <span className="text-fg-secondary">{p.headlineMuted}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed max-w-[58ch]">
                {p.subheadline}
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">{p.cta1}</Button>
                <Button href="#agents" size="lg" variant="secondary">{p.cta2}</Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── The problem ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <Reveal>
              <div className="flex flex-col gap-4">
                <Eyebrow>{p.problem.eyebrow}</Eyebrow>
                <h2 className="mt-2 text-3xl font-medium tracking-tight text-fg">
                  {p.problem.heading}
                </h2>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <BorderRotate
                {...cardBorder}
                borderRadius={12}
                animationMode="stop-rotate-on-hover"
                className="p-6"
              >
                <div className="flex flex-col gap-4">
                  <p className="text-fg-secondary leading-relaxed">{p.problem.p1}</p>
                  <p className="text-fg-secondary leading-relaxed">{p.problem.p2}</p>
                  <p className="text-fg leading-relaxed">{p.problem.p3}</p>
                </div>
              </BorderRotate>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── How it works ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{p.howItWorks.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {p.howItWorks.heading}<br className="hidden md:block" /> {p.howItWorks.headingSub}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {p.howItWorks.steps.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.1}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-fg-subtle tracking-widest">{step.step}</span>
                        <div className="h-px flex-1 bg-border" />
                      </div>
                      <p className="font-medium text-fg">{step.title}</p>
                      <p className="text-sm text-fg-secondary leading-relaxed">{step.description}</p>
                    </div>
                  </BorderRotate>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Agents ─── */}
      <section id="agents" className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{p.agents.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {p.agents.heading}<br className="hidden md:block" /> {p.agents.headingSub}
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">
                  {p.agents.subheading}
                </p>
              </div>
            </Reveal>
            <div className="flex flex-col gap-4">
              {p.agents.items.map((agent, i) => (
                <Reveal key={agent.name} delay={i * 0.07}>
                  <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-bg-elevated p-6 md:grid-cols-[80px_1fr_180px] md:items-start md:gap-8 lg:p-8">
                    <div className="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-2">
                      <span className="font-mono text-xs text-fg-subtle">{agent.id}</span>
                      <p className="text-lg font-medium text-fg">{agent.name}</p>
                      <p className="hidden text-xs text-fg-muted md:block">{agent.tagline}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-fg-muted md:hidden">{agent.tagline}</p>
                      <p className="text-sm text-fg-secondary leading-relaxed">{agent.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                        {p.agents.outputsLabel}
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {agent.outputs.map((o) => (
                          <li key={o} className="flex items-center gap-2 text-sm text-fg-secondary">
                            <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Differentiators ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{p.differentiators.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {p.differentiators.heading}<br className="hidden md:block" /> {p.differentiators.headingSub}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {p.differentiators.items.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.08}>
                  <div className="flex flex-col gap-4 rounded-xl border border-border bg-bg-elevated p-6">
                    <p className="font-medium text-fg">{d.title}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{d.description}</p>
                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-fg-muted leading-relaxed">{d.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Pricing ─── */}
      <section id="pricing" className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{p.pricing.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {p.pricing.heading}
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[52ch]">
                  {p.pricing.subheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {p.pricing.plans.map((plan, i) => (
                <Reveal key={plan.tier} delay={i * 0.08}>
                  <div
                    className={
                      plan.highlight
                        ? "flex h-full flex-col gap-6 rounded-xl border border-accent/30 bg-bg-elevated p-7 ring-1 ring-accent/15"
                        : "flex h-full flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-7"
                    }
                  >
                    {plan.highlight && (
                      <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        {p.pricing.mostTeams}
                      </span>
                    )}
                    <div className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-medium tracking-tight text-fg">{plan.price}</span>
                        <span className="text-sm text-fg-muted">{plan.period}</span>
                      </div>
                      <p className="font-medium text-fg">{plan.tier}</p>
                      <p className="text-xs text-fg-muted">{plan.description}</p>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {plan.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-sm text-fg-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4">
                      <Button
                        href={plan.href}
                        variant={plan.highlight ? "primary" : "secondary"}
                        size="md"
                        className="w-full justify-center"
                      >
                        {plan.cta}
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-lg border border-border bg-bg-elevated/50 px-6 py-4">
                <p className="text-sm text-fg-secondary">
                  <span className="font-medium text-fg">{p.pricing.agencyNote}</span>{" "}
                  {p.pricing.agencyNoteText}{" "}
                  <a
                    href="/agency"
                    className="text-fg underline underline-offset-4 hover:text-fg-secondary transition-colors"
                  >
                    {p.pricing.agencyNoteLink}
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── CTA ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-8 md:p-12 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2 max-w-[52ch]">
                <h2 className="text-2xl font-medium tracking-tight text-fg">{p.cta.heading}</h2>
                <p className="text-fg-secondary">{p.cta.p}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">{p.cta.cta1}</Button>
                <Button href="/agency" size="lg" variant="secondary">{p.cta.cta2}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
