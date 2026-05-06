import type { Metadata } from "next";
import { Check } from "lucide-react";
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

const PRICING_DESCRIPTION =
  "Platform plans from €0 — use ELVQ yourself. Agency retainers from €499/mo — let us run your growth. Pick the right fit.";

export const metadata: Metadata = {
  title: "Pricing — platform from €0, agency from €499/mo",
  description: PRICING_DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing · ELVQ",
    description: PRICING_DESCRIPTION,
    url: absoluteUrl("/pricing"),
    type: "website",
  },
  twitter: {
    title: "Pricing · ELVQ",
    description: PRICING_DESCRIPTION,
  },
};

const cardBorder = {
  gradientColors: { primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" },
  backgroundColor: "#111114",
  borderWidth: 1,
  borderRadius: 16,
  animationSpeed: 9,
} as const;

export default async function PricingPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const pr = tr.pricing;

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[58ch]">
            <Reveal>
              <Eyebrow>{pr.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                {pr.headline}<br />
                <span className="text-fg-secondary">{pr.headlineMuted}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                {pr.subheadline}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Which path? ─── */}
      <section className="border-t border-border py-14 md:py-18">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* DIY */}
              <div className="flex flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-7">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                    {pr.whichPath.diy.label}
                  </span>
                  <h2 className="text-lg font-medium text-fg">{pr.whichPath.diy.heading}</h2>
                </div>
                <p className="text-sm text-fg-secondary leading-relaxed">{pr.whichPath.diy.p}</p>
                <ul className="flex flex-col gap-2.5">
                  {pr.whichPath.diy.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <p className="text-xs text-fg-subtle">{pr.whichPath.diy.from}</p>
                </div>
              </div>

              {/* DFY */}
              <BorderRotate {...cardBorder} className="p-7 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    {pr.whichPath.dfy.label}
                  </span>
                  <h2 className="text-lg font-medium text-fg">{pr.whichPath.dfy.heading}</h2>
                </div>
                <p className="text-sm text-fg-secondary leading-relaxed">{pr.whichPath.dfy.p}</p>
                <ul className="flex flex-col gap-2.5">
                  {pr.whichPath.dfy.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <p className="text-xs text-fg-subtle">{pr.whichPath.dfy.from}</p>
                </div>
              </BorderRotate>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ─── Platform pricing ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{pr.platformSection.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {pr.platformSection.heading}
                </h2>
                <p className="text-sm text-fg-secondary max-w-[52ch]">
                  {pr.platformSection.subheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {pr.platformSection.plans.map((plan, i) => (
                <Reveal key={plan.tier} delay={i * 0.07}>
                  {plan.highlight ? (
                    <BorderRotate {...cardBorder} className="p-6 h-full flex flex-col gap-5 relative">
                      {"badge" in plan && plan.badge && (
                        <span className="absolute -top-3 left-5 inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-medium text-bg">
                          {plan.badge}
                        </span>
                      )}
                      <PlanHeader plan={plan} />
                      <PlanFeatures items={plan.items} />
                      <div className="mt-auto pt-2">
                        <Button href={plan.href} size="sm" className="w-full justify-center">
                          {plan.cta}
                        </Button>
                      </div>
                    </BorderRotate>
                  ) : (
                    <div className="relative flex flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-6 h-full">
                      <PlanHeader plan={plan} />
                      <PlanFeatures items={plan.items} />
                      <div className="mt-auto pt-2">
                        <Button href={plan.href} size="sm" variant="secondary" className="w-full justify-center">
                          {plan.cta}
                        </Button>
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Agency pricing ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{pr.agencySection.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  {pr.agencySection.heading}
                </h2>
                <p className="text-sm text-fg-secondary max-w-[52ch]">
                  {pr.agencySection.subheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {pr.agencySection.tiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 0.07}>
                  {tier.highlight ? (
                    <BorderRotate {...cardBorder} className="p-6 h-full flex flex-col gap-5 relative">
                      {"badge" in tier && tier.badge && (
                        <span className="absolute -top-3 left-5 inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 font-mono text-xs font-medium text-bg">
                          {tier.badge}
                        </span>
                      )}
                      <AgencyHeader tier={tier} />
                      <PlanFeatures items={tier.items} />
                      <div className="mt-auto pt-2">
                        <Button href={tier.href} size="sm" className="w-full justify-center">
                          {tier.cta}
                        </Button>
                      </div>
                    </BorderRotate>
                  ) : (
                    <div className="relative flex flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-6 h-full">
                      <AgencyHeader tier={tier} />
                      <PlanFeatures items={tier.items} />
                      <div className="mt-auto pt-2">
                        <Button href={tier.href} size="sm" variant="secondary" className="w-full justify-center">
                          {tier.cta}
                        </Button>
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="text-xs text-fg-subtle text-center">{pr.agencySection.note}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── FAQ ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1.6fr] md:gap-20">
            <Reveal>
              <div className="flex flex-col gap-3 md:sticky md:top-28">
                <Eyebrow>{pr.faq.eyebrow}</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">{pr.faq.heading}</h2>
                <p className="text-sm text-fg-secondary leading-relaxed">{pr.faq.subheading}</p>
                <div className="mt-4">
                  <Button href="/contact" size="sm" variant="secondary">{pr.faq.cta}</Button>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-0">
              {pr.faq.items.map((item, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <div className="border-t border-border py-6 last:border-b">
                    <p className="text-sm font-medium text-fg mb-2">{item.q}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{item.a}</p>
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
              <div className="flex flex-col gap-2 max-w-[46ch]">
                <h2 className="text-2xl font-medium tracking-tight text-fg">{pr.cta.heading}</h2>
                <p className="text-fg-secondary">{pr.cta.p}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">{pr.cta.cta1}</Button>
                <Button href="/contact" size="lg" variant="secondary">{pr.cta.cta2}</Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}

/* ── Sub-components ─────────────────────────────────────────────── */

type PlatformPlan = ReturnType<typeof t>["pricing"]["platformSection"]["plans"][number];
type AgencyTier = ReturnType<typeof t>["pricing"]["agencySection"]["tiers"][number];

function PlanHeader({ plan }: { plan: PlatformPlan }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-fg">{plan.tier}</p>
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-medium tracking-tight text-fg">{plan.price}</span>
          <span className="text-xs text-fg-muted">{plan.period}</span>
        </div>
      </div>
      <p className="text-xs text-fg-secondary">{plan.description}</p>
    </div>
  );
}

function AgencyHeader({ tier }: { tier: AgencyTier }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-fg">{tier.name}</p>
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-medium tracking-tight text-fg">{tier.price}</span>
          <span className="text-xs text-fg-muted">{tier.period}</span>
        </div>
      </div>
      <p className="text-xs font-medium text-accent">{tier.tagline}</p>
      <p className="text-xs text-fg-secondary mt-0.5">{tier.description}</p>
    </div>
  );
}

function PlanFeatures({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
