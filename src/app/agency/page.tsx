import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/schemas";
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

const AGENCY_DESCRIPTION =
  "Done-for-you growth execution for NL founders, consultants, and coaches. Three retainer tiers. Powered by the Eleviq platform.";

export const metadata: Metadata = {
  title: "Growth agency for Dutch SMEs and consultants",
  description: AGENCY_DESCRIPTION,
  alternates: { canonical: "/agency" },
  openGraph: {
    title: "Growth agency for Dutch SMEs · ELVQ",
    description: AGENCY_DESCRIPTION,
    url: absoluteUrl("/agency"),
    type: "website",
  },
  twitter: {
    title: "Growth agency for Dutch SMEs · ELVQ",
    description: AGENCY_DESCRIPTION,
  },
};

export default async function AgencyPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const ag = tr.agency;

  return (
    <main>
      <JsonLd
        data={[
          serviceSchema({
            url: absoluteUrl("/agency"),
            name: "Eleviq Growth Agency",
            description: AGENCY_DESCRIPTION,
            serviceType: "Marketing strategy and AI implementation",
            minPriceEur: 499,
            maxPriceEur: 2250,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Agency", path: "/agency" },
          ]),
        ]}
      />
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto] lg:gap-24 lg:items-start">
            <div className="flex flex-col gap-8 max-w-[64ch]">
              <Reveal>
                <Eyebrow>{ag.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl lg:text-6xl">
                  {ag.headline}<br />
                  <span className="text-fg-secondary">{ag.headlineMuted}</span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base text-fg-secondary leading-relaxed max-w-[55ch]">
                  {ag.subheadline}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact" size="lg">{ag.cta1}</Button>
                  <Button href="#tiers" size="lg" variant="secondary">{ag.cta2}</Button>
                </div>
              </Reveal>
            </div>

            {/* Proof strip */}
            <Reveal delay={0.1} className="flex flex-col gap-4 lg:min-w-[220px]">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-bg-elevated p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {ag.whyLabel}
                </p>
                {ag.whyItems.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm text-fg-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Who it's for ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{ag.whoWeWorkWith.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {ag.whoWeWorkWith.heading}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {ag.whoWeWorkWith.audiences.map((a, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex flex-col gap-2 rounded-lg border border-border bg-bg-elevated p-6">
                    <p className="font-medium text-fg">{a.type}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{a.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Services ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{ag.services.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {ag.services.heading}
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">
                  {ag.services.subheading}
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {ag.services.items.map((service, i) => (
                <Reveal key={i} delay={i * 0.07}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <p className="font-medium text-fg">{service.name}</p>
                      <ul className="flex flex-col gap-2">
                        {service.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </BorderRotate>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Tiers ─── */}
      <section id="tiers" className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{ag.tiers.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {ag.tiers.heading}
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[52ch]">
                  {ag.tiers.subheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {ag.tiers.items.map((tier, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div
                    className={
                      tier.highlight
                        ? "flex h-full flex-col gap-6 rounded-xl border border-accent/30 bg-bg-elevated p-7 ring-1 ring-accent/15"
                        : "flex h-full flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-7"
                    }
                  >
                    {tier.highlight && (
                      <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        {ag.tiers.mostPopular}
                      </span>
                    )}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-medium tracking-tight text-fg">{tier.price}</span>
                        <span className="text-sm text-fg-muted">{tier.period}</span>
                      </div>
                      <p className="font-medium text-fg">{tier.name}</p>
                      <p className="text-xs text-fg-muted">{tier.tagline}</p>
                    </div>
                    <p className="text-sm text-fg-secondary leading-relaxed">{tier.description}</p>
                    <ul className="flex flex-col gap-2.5">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-sm text-fg-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4">
                      <Button
                        href={tier.href}
                        variant={tier.highlight ? "primary" : "secondary"}
                        size="md"
                        className="w-full justify-center"
                      >
                        {tier.cta}
                      </Button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="text-sm text-fg-muted">
                {ag.tiers.priceNote}{" "}
                <a
                  href="mailto:hello@eleviq.nl"
                  className="text-fg-secondary underline underline-offset-4 hover:text-fg transition-colors"
                >
                  {ag.tiers.priceNoteContact}
                </a>{" "}
                om te bespreken.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── Process ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>{ag.process.eyebrow}</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  {ag.process.heading}
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {ag.process.steps.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.08}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <span className="font-mono text-xs text-fg-subtle tracking-widest">{step.step}</span>
                      <div className="h-px w-8 bg-accent" />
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

      {/* ─── Platform bridge ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <Reveal>
            <div className="rounded-xl border border-border bg-bg-elevated p-8 md:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
                <div className="flex flex-col gap-4 max-w-[55ch]">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                    {ag.platformBridge.label}
                  </p>
                  <h2 className="text-2xl font-medium tracking-tight text-fg">
                    {ag.platformBridge.heading}<br /> {ag.platformBridge.headingSub}
                  </h2>
                  <p className="text-sm text-fg-secondary leading-relaxed">{ag.platformBridge.p}</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                  <Button href="/contact" size="lg">{ag.platformBridge.cta1}</Button>
                  <Button href="/platform" size="lg" variant="secondary">{ag.platformBridge.cta2}</Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
