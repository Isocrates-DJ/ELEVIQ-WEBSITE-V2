import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";

const cardBorder = {
  gradientColors: { primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" },
  backgroundColor: "#111114",
  borderWidth: 1,
  borderRadius: 10,
  animationSpeed: 9,
} as const;

export const metadata: Metadata = {
  title: "Agency",
  description:
    "Done-for-you growth execution for NL founders, consultants, and coaches. Three retainer tiers. Powered by the Eleviq platform.",
};

const audiences = [
  {
    type: "Founders & directors",
    description:
      "B2B companies between €500K–€5M revenue that need a marketing function but can't justify a full in-house team.",
  },
  {
    type: "Coaches & consultants",
    description:
      "Independent practitioners who need consistent content, a clear positioning, and a lead generation system.",
  },
  {
    type: "Professional service firms",
    description:
      "Law firms, accountants, clinics, and agencies that want growth without hiring a marketing director.",
  },
  {
    type: "Scale-up teams",
    description:
      "Fast-moving teams that need a growth partner to move at their pace and grow with them.",
  },
];

const services = [
  {
    name: "Marketing strategy",
    items: [
      "ICP definition and audience mapping",
      "Positioning and messaging framework",
      "Channel mix and budget allocation",
      "Quarterly strategy reviews",
    ],
  },
  {
    name: "Content & LinkedIn",
    items: [
      "Monthly editorial calendar",
      "Post writing and scheduling",
      "Profile optimisation",
      "Follower growth management",
    ],
  },
  {
    name: "Website & conversion",
    items: [
      "Landing page design and build",
      "CRO audits and A/B testing",
      "SEO on-page optimisation",
      "Lead magnet creation",
    ],
  },
  {
    name: "AI systems & automation",
    items: [
      "Workflow automation builds",
      "AI tool selection and integration",
      "Lead qualification systems",
      "Reporting dashboards",
    ],
  },
];

const tiers = [
  {
    name: "Start",
    price: "€499",
    period: "/mo",
    tagline: "Momentum without overhead",
    description:
      "For founders who need consistent marketing output without spending hours on it themselves.",
    items: [
      "Monthly strategy session (60 min)",
      "Content calendar — 8 LinkedIn posts/mo",
      "LinkedIn profile optimisation",
      "Quarterly funnel audit",
      "Access to Eleviq platform (Pro tier)",
    ],
    cta: "Book a call",
    href: "/contact",
    highlight: false,
  },
  {
    name: "Grow",
    price: "€999",
    period: "/mo",
    tagline: "Full-stack growth execution",
    description:
      "For businesses that want a dedicated growth partner across strategy, content, and conversion.",
    items: [
      "Everything in Start",
      "Weekly execution sprints",
      "Email sequence copywriting",
      "Paid channel strategy",
      "Landing page optimisation",
      "Monthly performance report",
    ],
    cta: "Book a call",
    href: "/contact",
    highlight: true,
  },
  {
    name: "Scale",
    price: "€2,250",
    period: "+/mo",
    tagline: "Dedicated growth partner",
    description:
      "For companies that need a senior growth function — strategy, execution, and systems — without the full-time hire.",
    items: [
      "Everything in Grow",
      "Dedicated growth strategist",
      "AI automation builds",
      "Website design & development",
      "Custom dashboard and reporting",
      "Monthly board-level review",
    ],
    cta: "Book a call",
    href: "/contact",
    highlight: false,
  },
];

const process = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "30 minutes. We diagnose where your growth is stuck, understand your goals, and determine which tier makes sense.",
  },
  {
    step: "02",
    title: "Strategy sprint",
    description:
      "In week one, we build your full strategy: ICP, positioning, content pillars, and channel plan. You approve it before we execute.",
  },
  {
    step: "03",
    title: "Execution",
    description:
      "We execute the plan. Every output is informed by your BusinessProfile in the Eleviq platform — not generic templates.",
  },
  {
    step: "04",
    title: "Review & compound",
    description:
      "Monthly reviews and quarterly strategy refinements. Your Decisions Log grows. The platform gets smarter. The agency gets faster.",
  },
];

export default function AgencyPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto] lg:gap-24 lg:items-start">
            <div className="flex flex-col gap-8 max-w-[64ch]">
              <Reveal>
                <Eyebrow>Agency</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl lg:text-6xl">
                  Your growth arm.<br />
                  <span className="text-fg-secondary">Expert delivery at scale.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base text-fg-secondary leading-relaxed max-w-[55ch]">
                  Eleviq Agency is done-for-you growth execution for Dutch
                  founders, coaches, and professional service firms. Three
                  retainer tiers. Strategy to execution. Built on the same
                  platform we sell — so your data, decisions, and context carry
                  through everything we do.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button href="/contact" size="lg">Book a discovery call</Button>
                  <Button href="#tiers" size="lg" variant="secondary">
                    View retainer tiers
                  </Button>
                </div>
              </Reveal>
            </div>

            {/* Proof strip */}
            <Reveal delay={0.1} className="flex flex-col gap-4 lg:min-w-[220px]">
              <div className="flex flex-col gap-3 rounded-xl border border-border bg-bg-elevated p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  Why Eleviq Agency
                </p>
                {[
                  "Built on the same platform we sell",
                  "Strategy and execution in one team",
                  "No account managers between you and the work",
                  "Monthly exit clause — no lock-in",
                  "All retainers include platform access",
                ].map((item, i) => (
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
                <Eyebrow>Who we work with</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Built for founders who are done<br className="hidden md:block" /> doing marketing themselves.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {audiences.map((a, i) => (
                <Reveal key={a.type} delay={i * 0.08}>
                  <div className="flex flex-col gap-2 rounded-lg border border-border bg-bg-elevated p-6">
                    <p className="font-medium text-fg">{a.type}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {a.description}
                    </p>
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
                <Eyebrow>Services</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  What we execute for you.
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">
                  Every service runs through the Eleviq platform. Your
                  BusinessProfile informs every piece of work — no generic
                  output.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {services.map((service, i) => (
                <Reveal key={service.name} delay={i * 0.07}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <p className="font-medium text-fg">{service.name}</p>
                      <ul className="flex flex-col gap-2">
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-fg-secondary"
                          >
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
                <Eyebrow>Retainer tiers</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Three levels of engagement.
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[52ch]">
                  Start small and scale up. Every retainer includes access to
                  the Eleviq platform. Month-to-month, cancel anytime.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {tiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 0.08}>
                  <div
                    className={
                      tier.highlight
                        ? "flex h-full flex-col gap-6 rounded-xl border border-accent/30 bg-bg-elevated p-7 ring-1 ring-accent/15"
                        : "flex h-full flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-7"
                    }
                  >
                    {tier.highlight && (
                      <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        Most popular
                      </span>
                    )}

                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-medium tracking-tight text-fg">
                          {tier.price}
                        </span>
                        <span className="text-sm text-fg-muted">{tier.period}</span>
                      </div>
                      <p className="font-medium text-fg">{tier.name}</p>
                      <p className="text-xs text-fg-muted">{tier.tagline}</p>
                    </div>

                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {tier.description}
                    </p>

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
                All prices exclude BTW (VAT). Custom pricing available for
                multi-location or enterprise clients.{" "}
                <a
                  href="mailto:hello@eleviq.nl"
                  className="text-fg-secondary underline underline-offset-4 hover:text-fg transition-colors"
                >
                  Contact us
                </a>{" "}
                to discuss.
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
                <Eyebrow>How it works</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  From call to results<br className="hidden md:block" /> in four steps.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {process.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.08}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <span className="font-mono text-xs text-fg-subtle tracking-widest">
                        {step.step}
                      </span>
                      <div className="h-px w-8 bg-accent" />
                      <p className="font-medium text-fg">{step.title}</p>
                      <p className="text-sm text-fg-secondary leading-relaxed">
                        {step.description}
                      </p>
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
                    Built on the platform
                  </p>
                  <h2 className="text-2xl font-medium tracking-tight text-fg">
                    The agency runs on Eleviq.<br /> So do you.
                  </h2>
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    Every retainer includes Pro access to the Eleviq platform.
                    The same workspace we use to build your strategy is the
                    workspace you use day-to-day. Your BusinessProfile feeds
                    both. Your Decisions Log is shared. Nothing gets lost in
                    handoffs.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                  <Button href="/contact" size="lg">
                    Book a discovery call
                  </Button>
                  <Button href="/platform" size="lg" variant="secondary">
                    Explore the platform
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
