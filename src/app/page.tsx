import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { EleviqHero } from "@/components/ui/prisma-hero";
import { JsonLd } from "@/components/seo/json-ld";
import {
  organizationSchema,
  websiteSchema,
  webPageSchema,
} from "@/lib/seo/schemas";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo/site";
import { cn } from "@/lib/cn";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_NAME} — AI workspace that remembers your business`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    title: `${SITE_NAME} — AI workspace that remembers your business`,
    description: SITE_DESCRIPTION,
  },
};

export default async function HomePage() {
  const locale = await getLocale();
  const tr = t(locale);
  const h = tr.home;

  return (
    <main>
      <JsonLd
        data={[
          organizationSchema,
          websiteSchema,
          webPageSchema({
            url: SITE_URL,
            name: `${SITE_NAME} — ${SITE_TAGLINE}`,
            description: SITE_DESCRIPTION,
          }),
        ]}
      />
      {/* ─── Hero ─── */}
      <EleviqHero />

      <div className="relative bg-bg/90">

      {/* ─── Problem ─── */}
      <Section size="large" className="border-t border-border">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16">
            <Reveal>
              <div>
                <p className="text-4xl font-medium tracking-tighter md:text-5xl">
                  {h.problem.line1}
                </p>
                <p className="mt-4 text-4xl font-medium tracking-tighter text-fg-muted md:text-5xl">
                  {h.problem.line2}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-col justify-center gap-5">
                <p className="text-fg-secondary">{h.problem.p1}</p>
                <p className="text-fg-secondary">{h.problem.p2}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Who it's for ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.builtFor.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              {h.builtFor.heading}<br />
              <span className="text-fg-secondary">{h.builtFor.headingMuted}</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {h.builtFor.audiences.map((audience, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="flex h-full flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-fg">{audience.label}</p>
                    <p className="font-mono text-xs text-accent">{audience.descriptor}</p>
                  </div>
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    {audience.description}
                  </p>
                  <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
                    {audience.fits.map((fit, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-xs text-fg-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
                        {fit}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ─── How it works ─── */}
      <Section id="how-it-works" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.howItWorks.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              {h.howItWorks.heading}
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3">
            {h.howItWorks.steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <div
                  className={cn(
                    "py-10 md:py-0",
                    i > 0 &&
                      "border-t border-border md:border-l md:border-t-0 md:pl-10",
                    i < h.howItWorks.steps.length - 1 && "md:pr-10",
                  )}
                >
                  <span className="font-mono text-5xl font-medium leading-none tracking-tighter text-border-strong">
                    {step.number}
                  </span>
                  <h3 className="mt-6 text-xl font-medium tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-fg-secondary">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ─── Agents ─── */}
      <Section id="agents" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.agents.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                {h.agents.heading}
              </h2>
              <p className="max-w-xs text-sm text-fg-muted">
                {h.agents.subheading}
              </p>
            </div>
          </Reveal>
          <div className="mt-16">
            {h.agents.items.map((agent, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="grid grid-cols-1 gap-4 border-t border-border py-8 md:grid-cols-[1fr_1fr_2fr] md:gap-10">
                  <p className="font-semibold tracking-tight text-fg">
                    {agent.name}
                  </p>
                  <p className="text-sm text-fg-secondary">{agent.role}</p>
                  <p className="text-sm text-fg-muted">{agent.detail}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.35}>
              <div className="border-t border-border py-6">
                <p className="text-sm text-fg-subtle">{h.agents.moreAgents}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Two delivery arms ─── */}
      <Section id="agency" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.twoDelivery.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-2xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              {h.twoDelivery.heading}
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
            <Reveal delay={0.06}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {h.twoDelivery.agency.label}
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">
                  {h.twoDelivery.agency.heading}
                </h3>
                <p className="mt-4 text-fg-secondary">{h.twoDelivery.agency.p}</p>
                <div className="mt-8 space-y-3">
                  {h.twoDelivery.agency.services.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-fg-secondary">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href="/contact" variant="secondary">
                    {h.twoDelivery.agency.cta}
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {h.twoDelivery.platform.label}
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">
                  {h.twoDelivery.platform.heading}
                </h3>
                <p className="mt-4 text-fg-secondary">{h.twoDelivery.platform.p}</p>
                <div className="mt-8 space-y-3">
                  {h.twoDelivery.platform.services.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-fg-secondary">
                      <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href="/waitlist">{h.twoDelivery.platform.cta}</Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Flywheel */}
          <Reveal delay={0.2}>
            <div className="mt-16 border-t border-border pt-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                {h.twoDelivery.flywheel.label}
              </p>
              <p className="mt-4 max-w-2xl text-lg text-fg-secondary">
                {h.twoDelivery.flywheel.text}
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ─── Social proof ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.socialProof.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              {h.socialProof.heading}
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {h.socialProof.testimonials.map((testimonial, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <figure className="flex h-full flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-6">
                  <span className="font-serif text-4xl leading-none text-accent/40 select-none" aria-hidden>
                    &ldquo;
                  </span>
                  <blockquote className="flex-1 text-sm leading-relaxed text-fg-secondary">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="flex items-center gap-3 border-t border-border pt-5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 font-mono text-xs font-medium text-accent">
                      {testimonial.initial}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-fg">{testimonial.name}</p>
                      <p className="text-xs text-fg-muted">
                        {testimonial.role}{testimonial.company ? ` · ${testimonial.company}` : ""}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* ─── Comparison ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.comparison.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              {h.comparison.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-[52ch] text-fg-secondary">{h.comparison.subheading}</p>
          </Reveal>
          <div className="mt-12 overflow-x-auto">
            <Reveal delay={0.1}>
              <table className="w-full min-w-[540px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 pr-8 text-left font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle w-[200px]" />
                    <th className="py-3 pr-8 text-left font-mono text-xs uppercase tracking-[0.15em] text-accent">
                      {h.comparison.colElvq}
                    </th>
                    <th className="py-3 text-left font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                      {h.comparison.colCmo}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {h.comparison.rows.map((row) => (
                    <tr
                      key={row.dimension}
                      className={cn("border-b border-border", row.highlight && "bg-bg-elevated/40")}
                    >
                      <td className="py-4 pr-8 font-medium text-fg-secondary">{row.dimension}</td>
                      <td className="py-4 pr-8 text-fg">{row.elvq}</td>
                      <td className="py-4 text-fg-muted">{row.cmo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[58ch] text-sm text-fg-muted leading-relaxed">
              {h.comparison.footnote}{" "}
              <a href="/insights/fractional-cmo-vs-ai-platform" className="text-fg-secondary underline underline-offset-4 hover:text-fg transition-colors">
                {h.comparison.footnoteLink}
              </a>
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ─── Pricing ─── */}
      <Section id="pricing" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>{h.pricing.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                {h.pricing.heading}
              </h2>
              <Button href="/pricing" variant="ghost" className="self-start">
                {h.pricing.fullBreakdown}
              </Button>
            </div>
          </Reveal>
          <div className="mt-12">
            {h.pricing.plans.map((plan, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div
                  className={cn(
                    "grid grid-cols-1 items-start gap-4 border-t border-border py-6",
                    "md:grid-cols-[6rem_1fr_auto_auto] md:items-center md:gap-8",
                    plan.accent && "-mx-6 rounded-xl bg-bg-elevated px-6 md:-mx-8 md:px-8",
                  )}
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                      {plan.tier}
                    </p>
                    {plan.badge && (
                      <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-accent">
                        {plan.badge}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-fg-secondary">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-medium tracking-tighter">{plan.price}</span>
                    <span className="text-xs text-fg-muted">/ {plan.note}</span>
                  </div>
                  <Button href={plan.href} variant={plan.accent ? "primary" : "secondary"} size="sm">
                    {plan.cta}
                  </Button>
                </div>
              </Reveal>
            ))}
            <div className="border-t border-border" />
          </div>
        </Container>
      </Section>

      {/* ─── Final CTA ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <div className="flex flex-col items-start gap-6 md:max-w-2xl">
              <Eyebrow>{h.finalCta.eyebrow}</Eyebrow>
              <h2 className="text-3xl font-medium tracking-tighter md:text-4xl">
                {h.finalCta.heading}
              </h2>
              <p className="text-lg text-fg-secondary">{h.finalCta.subheading}</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/waitlist" size="lg">{h.finalCta.cta1}</Button>
                <Button href="/platform" size="lg" variant="secondary">{h.finalCta.cta2}</Button>
              </div>
              <p className="text-sm text-fg-subtle">{h.finalCta.fineprint}</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      </div>
    </main>
  );
}
