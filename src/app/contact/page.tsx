import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { BorderRotate } from "@/components/ui/animated-gradient-border";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "30 minutes. No pitch deck. A direct diagnosis of where your growth is stuck and whether Eleviq Agency is the right fit.",
};

const callCoversList = [
  "Where your current marketing and growth systems are breaking",
  "Whether your bottleneck is strategy, execution, or both",
  "Which Eleviq retainer tier makes sense for your stage and budget",
  "What a realistic 90-day outcome looks like for your business",
];

const tiers = [
  {
    name: "Start",
    price: "€499",
    period: "/mo",
    description: "Momentum without overhead",
    items: [
      "Monthly strategy session",
      "Content calendar + 8 posts/mo",
      "LinkedIn growth management",
      "Quarterly funnel audit",
    ],
  },
  {
    name: "Grow",
    price: "€999",
    period: "/mo",
    description: "Full-stack growth execution",
    items: [
      "Everything in Start",
      "Weekly execution sprints",
      "Email sequence copywriting",
      "Paid channel strategy",
      "Landing page optimisation",
    ],
    highlight: true,
  },
  {
    name: "Scale",
    price: "€2,250",
    period: "+/mo",
    description: "Dedicated growth partner",
    items: [
      "Everything in Grow",
      "Dedicated growth strategist",
      "AI automation builds",
      "Website design & development",
      "Monthly board-level reporting",
    ],
  },
];

export default function ContactPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_480px] lg:gap-24">
            {/* Left: context */}
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-6">
                <Reveal>
                  <Eyebrow>Agency</Eyebrow>
                </Reveal>
                <Reveal delay={0.05}>
                  <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                    Book a discovery call.
                  </h1>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="text-base text-fg-secondary leading-relaxed max-w-[52ch]">
                    30 minutes. No pitch deck. A direct diagnosis of where your
                    business growth is stuck — and an honest answer on whether
                    we&apos;re the right fit.
                  </p>
                </Reveal>
              </div>

              {/* What we cover */}
              <Reveal delay={0.15}>
                <div className="flex flex-col gap-4">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                    What we cover in the call
                  </p>
                  <ul className="flex flex-col gap-3">
                    {callCoversList.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className="text-sm text-fg-secondary">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Email alternative */}
              <Reveal delay={0.2}>
                <div className="pt-8">
                  <BorderRotate
                    gradientColors={{ primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" }}
                    backgroundColor="#111114"
                    borderWidth={1}
                    borderRadius={10}
                    animationSpeed={8}
                    animationMode="rotate-on-hover"
                    className="p-5"
                  >
                    <p className="text-sm text-fg-muted mb-2">
                      Prefer async? Email us directly.
                    </p>
                    <a
                      href="mailto:hello@eleviq.nl"
                      className="text-sm font-medium text-fg hover:text-fg-secondary underline underline-offset-4 transition-colors"
                    >
                      hello@eleviq.nl
                    </a>
                  </BorderRotate>
                </div>
              </Reveal>
            </div>

            {/* Right: form */}
            <Reveal delay={0.1}>
              <div className="rounded-xl border border-border bg-bg-elevated p-6 md:p-8">
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <p className="font-medium text-fg">Request a call</p>
                    <p className="text-sm text-fg-secondary">
                      We respond within one business day.
                    </p>
                  </div>
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Retainer overview ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div>
            <Reveal>
              <div className="flex flex-col gap-2 mb-10">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  Retainer tiers
                </p>
                <p className="text-2xl font-medium tracking-tight text-fg">
                  Three levels of engagement.
                </p>
                <p className="text-sm text-fg-secondary max-w-[55ch]">
                  All retainers include access to the Eleviq platform. Your
                  growth data and strategy stay in one connected workspace.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {tiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 0.08}>
                  <div
                    className={
                      tier.highlight
                        ? "flex flex-col gap-5 rounded-xl border border-accent/30 bg-bg-elevated p-6 ring-1 ring-accent/15"
                        : "flex flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-6"
                    }
                  >
                    {tier.highlight && (
                      <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                        Most popular
                      </span>
                    )}
                    <div className="flex flex-col gap-1">
                      <p className="font-medium text-fg">{tier.name}</p>
                      <p className="text-sm text-fg-secondary">
                        {tier.description}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-medium tracking-tight text-fg">
                        {tier.price}
                      </span>
                      <span className="text-sm text-fg-muted">{tier.period}</span>
                    </div>
                    <ul className="flex flex-col gap-2.5">
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span className="text-sm text-fg-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
