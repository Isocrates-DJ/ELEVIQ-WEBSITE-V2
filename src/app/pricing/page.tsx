import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { BorderRotate } from "@/components/ui/animated-gradient-border";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Platform plans from €0 — use ELVQ yourself. Agency retainers from €499/mo — let us run your growth. Pick the right fit.",
};

const cardBorder = {
  gradientColors: { primary: "#2A1E0A", secondary: "#E8A33D", accent: "#F4B557" },
  backgroundColor: "#111114",
  borderWidth: 1,
  borderRadius: 16,
  animationSpeed: 9,
} as const;

const platformPlans = [
  {
    tier: "Free",
    price: "€0",
    period: "forever",
    description: "Explore what specialist AI looks like before committing.",
    items: [
      "3 agents (Strategy, Content, Marketing)",
      "25 messages per month",
      "BusinessProfile — 3 fields",
      "Decisions Log — 5 entries",
    ],
    cta: "Join waitlist",
    href: "/waitlist",
    highlight: false,
  },
  {
    tier: "Pro",
    price: "€29",
    period: "/mo",
    description: "The full workspace for founders who want results now.",
    items: [
      "All 5 specialist agents",
      "Unlimited messages",
      "Full BusinessProfile + file uploads",
      "Unlimited Decisions Log",
      "Cross-agent memory",
      "Output export",
    ],
    cta: "Join waitlist",
    href: "/waitlist",
    highlight: true,
    badge: "Most popular",
  },
  {
    tier: "Builder",
    price: "€99",
    period: "/mo",
    description: "For power users and teams that want full platform depth.",
    items: [
      "Everything in Pro",
      "Advanced model (Opus equivalent)",
      "ELVQ Flow automations",
      "API access",
      "Unlimited workspaces",
      "Priority support",
    ],
    cta: "Join waitlist",
    href: "/waitlist",
    highlight: false,
  },
];

const agencyTiers = [
  {
    name: "Start",
    price: "€499",
    period: "/mo",
    tagline: "Momentum without overhead.",
    description:
      "For founders who need consistent marketing output and a strategic sounding board — without spending hours executing it themselves.",
    items: [
      "Monthly strategy session (60 min)",
      "8 LinkedIn posts per month",
      "LinkedIn profile optimisation",
      "Quarterly funnel audit",
      "Pro platform access included",
    ],
    cta: "Book a discovery call",
    href: "/contact",
    highlight: false,
  },
  {
    name: "Grow",
    price: "€999",
    period: "/mo",
    tagline: "Full-stack growth execution.",
    description:
      "For businesses that want a dedicated growth partner handling strategy, content, and conversion — end to end.",
    items: [
      "Everything in Start",
      "Weekly execution sprints",
      "Email sequence copywriting",
      "Paid channel strategy",
      "Landing page optimisation",
      "Monthly performance report",
    ],
    cta: "Book a discovery call",
    href: "/contact",
    highlight: true,
    badge: "Most chosen",
  },
  {
    name: "Scale",
    price: "€2,250",
    period: "+/mo",
    tagline: "A senior growth function, on retainer.",
    description:
      "For companies that need strategy, execution, and systems at the level of a full-time hire — without the fixed overhead.",
    items: [
      "Everything in Grow",
      "Dedicated growth strategist",
      "AI automation builds",
      "Website design & development",
      "Custom dashboard and reporting",
      "Monthly board-level review",
    ],
    cta: "Book a discovery call",
    href: "/contact",
    highlight: false,
  },
];

const faq = [
  {
    q: "What's the difference between the platform and the agency?",
    a: "The platform is a DIY AI workspace — you use it yourself to run strategy sessions, create content, and manage decisions. The agency is done-for-you: we execute your growth strategy for you, using the same platform as our infrastructure.",
  },
  {
    q: "Can I use both?",
    a: "Yes, and many clients do. Every agency retainer includes Pro platform access, so if you start with the agency, you already have the full workspace. Some clients start on the platform independently, then add agency support as they grow.",
  },
  {
    q: "Which option is better for an early-stage founder?",
    a: "If you have the time and want to stay hands-on with your strategy and content, start with the platform (Pro at €29/mo). If you're already stretched and need output flowing without your involvement, the agency Start tier (€499/mo) is designed for that.",
  },
  {
    q: "Is there a contract or minimum commitment on the agency?",
    a: "Month-to-month by default. There's no lock-in. We operate on rolling retainers — you can upgrade, downgrade, or cancel with 30 days' notice.",
  },
  {
    q: "When does the platform launch publicly?",
    a: "We're in early access. Join the waitlist and you'll get access before public launch — along with founding pricing, which is locked in for as long as you stay subscribed.",
  },
  {
    q: "Is the agency only for Dutch companies?",
    a: "Currently yes — our agency work is focused on NL-based founders, coaches, and professional service firms. The platform is available globally.",
  },
];

export default function PricingPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[58ch]">
            <Reveal>
              <Eyebrow>Pricing</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                Two ways to grow.<br />
                <span className="text-fg-secondary">One right fit for you.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                Use the platform yourself and stay in control — or hand growth
                execution to the agency and focus on your business. Both
                options run on the same infrastructure.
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
                    Platform — DIY
                  </span>
                  <h2 className="text-lg font-medium text-fg">
                    You run it yourself.
                  </h2>
                </div>
                <p className="text-sm text-fg-secondary leading-relaxed">
                  Log in, run strategy sessions, generate content, manage
                  decisions. Five specialist agents with full context about
                  your business — available any time, no scheduling required.
                </p>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "You have time to engage with strategy and content",
                    "You want to stay hands-on with the output",
                    "You're comfortable directing AI tools yourself",
                    "You want the lowest monthly cost",
                    "You're testing the water before committing more",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <p className="text-xs text-fg-subtle">From €0 — upgrades to €29/mo</p>
                </div>
              </div>

              {/* DFY */}
              <BorderRotate {...cardBorder} className="p-7 flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                    Agency — Done for you
                  </span>
                  <h2 className="text-lg font-medium text-fg">
                    We run it for you.
                  </h2>
                </div>
                <p className="text-sm text-fg-secondary leading-relaxed">
                  We take strategy and execution off your plate. You review,
                  approve, and focus on your clients and product. Every output
                  is informed by your BusinessProfile — not built from scratch
                  each time.
                </p>
                <ul className="flex flex-col gap-2.5">
                  {[
                    "You're too busy to do marketing consistently yourself",
                    "You've tried content before and it never stuck",
                    "You want a strategic partner, not just a tool",
                    "You need results within weeks, not months of learning",
                    "You want accountability built into the engagement",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-2">
                  <p className="text-xs text-fg-subtle">From €499/mo · Pro platform included</p>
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
                <Eyebrow>Platform</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Use ELVQ yourself.
                </h2>
                <p className="text-sm text-fg-secondary max-w-[52ch]">
                  Five specialist agents that know your business. Start free —
                  no credit card required. Waitlist members get founding pricing.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {platformPlans.map((plan, i) => (
                <Reveal key={plan.tier} delay={i * 0.07}>
                  {plan.highlight ? (
                    <BorderRotate {...cardBorder} className="p-6 h-full flex flex-col gap-5 relative">
                      {plan.badge && (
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
                <Eyebrow>Agency</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  We run your growth.
                </h2>
                <p className="text-sm text-fg-secondary max-w-[52ch]">
                  Done-for-you execution for NL founders and professional
                  service firms. Month-to-month, cancel anytime. All retainers
                  include Pro platform access.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {agencyTiers.map((tier, i) => (
                <Reveal key={tier.name} delay={i * 0.07}>
                  {tier.highlight ? (
                    <BorderRotate {...cardBorder} className="p-6 h-full flex flex-col gap-5 relative">
                      {tier.badge && (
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
              <p className="text-xs text-fg-subtle text-center">
                All agency retainers are month-to-month. 30-day cancellation notice. NL-based clients only.
              </p>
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
                <Eyebrow>FAQ</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Common questions.
                </h2>
                <p className="text-sm text-fg-secondary leading-relaxed">
                  Still unsure which path fits? Book a free 30-minute
                  discovery call — we&apos;ll tell you honestly.
                </p>
                <div className="mt-4">
                  <Button href="/contact" size="sm" variant="secondary">
                    Book a call
                  </Button>
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-0">
              {faq.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.05}>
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
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Not sure yet?
                </h2>
                <p className="text-fg-secondary">
                  Start free on the platform, or book a 30-minute call with
                  the agency. No pitch, no pressure — just an honest
                  conversation about what makes sense.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">
                  Try the platform free
                </Button>
                <Button href="/contact" size="lg" variant="secondary">
                  Talk to the agency
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}

/* ── Sub-components ─────────────────────────────────────────────── */

type PlatformPlan = (typeof platformPlans)[number];
type AgencyTier = (typeof agencyTiers)[number];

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

function PlanFeatures({ items }: { items: string[] }) {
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
