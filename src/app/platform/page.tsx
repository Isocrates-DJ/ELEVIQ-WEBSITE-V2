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
  title: "Platform",
  description:
    "The only AI workspace that remembers your business. Five specialist agents — Strategy, Content, Marketing, Research, Tech — built for NL founders.",
};

const agents = [
  {
    id: "01",
    name: "Strategy",
    tagline: "Positions your business and builds the framework.",
    description:
      "Reads your BusinessProfile, recent decisions, and market context to produce positioning frameworks, ICP definitions, growth models, and strategic priorities — tuned to your actual business, not a generic archetype.",
    outputs: [
      "Positioning statement",
      "ICP definition",
      "Growth framework",
      "Quarterly priorities",
    ],
  },
  {
    id: "02",
    name: "Content",
    tagline: "Writes in your voice. At volume.",
    description:
      "Grounded in your story, your industry, and your BusinessProfile. Produces LinkedIn posts, newsletters, website copy, and email sequences that sound like you wrote them — not like they came from a template.",
    outputs: [
      "LinkedIn posts",
      "Newsletter drafts",
      "Website copy",
      "Email sequences",
    ],
  },
  {
    id: "03",
    name: "Marketing",
    tagline: "Builds the plan and manages the funnel.",
    description:
      "Designs campaigns, audits your current funnel, recommends channel mix, and delivers structured marketing plans. Works from your real constraints — budget, team size, market — not idealized scenarios.",
    outputs: [
      "Campaign plans",
      "Funnel audits",
      "Channel strategy",
      "Launch briefs",
    ],
  },
  {
    id: "04",
    name: "Research",
    tagline: "Delivers intelligence, not raw data.",
    description:
      "Scans markets, competitors, trends, and customer signals. Returns structured briefings you can act on immediately — not a wall of text to parse yourself.",
    outputs: [
      "Competitor analysis",
      "Market briefings",
      "Trend reports",
      "Audience insights",
    ],
  },
  {
    id: "05",
    name: "Tech",
    tagline: "Designs the systems behind your growth.",
    description:
      "Scopes AI automations, selects tools, designs workflows, and builds implementation plans for the technical infrastructure your business needs — matched to your capability level.",
    outputs: [
      "Automation blueprints",
      "Tool comparisons",
      "Workflow designs",
      "AI integration plans",
    ],
  },
];

const differentiators = [
  {
    title: "BusinessProfile",
    description:
      "A persistent profile for your company. Every agent reads it before responding. Set it once — it informs every answer, forever. No re-explaining who you are, what you do, or who you serve.",
    detail:
      "Name, description, target audience, brand voice, current goals, main challenges, and recent context. As your business evolves, so does the profile.",
  },
  {
    title: "Decisions Log",
    description:
      "Record the key choices you've made. Every agent can reference prior decisions to keep advice consistent. Your positioninig decision from January shapes the content strategy in October.",
    detail:
      "Log any decision: strategic pivots, product choices, pricing changes, target market shifts. Context compounds.",
  },
  {
    title: "Cross-agent memory",
    description:
      "Switch between agents mid-project. Context carries through every session and across every agent. The Content agent knows what the Strategy agent recommended.",
    detail:
      "No manual handoffs. No copy-pasting context. The workspace is one coherent system, not five separate chatbots.",
  },
];

const steps = [
  {
    step: "01",
    title: "Set up your BusinessProfile",
    description:
      "Spend 10 minutes describing your business, your goals, your audience, and your brand voice. This becomes the shared brain every agent draws from.",
  },
  {
    step: "02",
    title: "Choose the right agent",
    description:
      "Strategy agent for frameworks and positioning. Content for writing. Marketing for campaigns. Research for intelligence. Tech for systems. Each one specialised — not a general chat interface.",
  },
  {
    step: "03",
    title: "Work, log, compound",
    description:
      "Run sessions. Log key decisions. The workspace gets smarter with every interaction. What you build today becomes context for everything you do next.",
  },
];

const pricing = [
  {
    tier: "Free",
    price: "€0",
    period: "forever",
    description: "Learn what specialist AI looks like.",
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
    description: "The full workspace for serious founders.",
    items: [
      "All 5 agents",
      "Unlimited messages",
      "Full BusinessProfile + file uploads",
      "Unlimited Decisions Log",
      "Cross-agent memory",
      "Output export",
    ],
    cta: "Join waitlist",
    href: "/waitlist",
    highlight: true,
    note: "Most teams start here",
  },
  {
    tier: "Builder",
    price: "€99",
    period: "/mo",
    description: "For power users and development teams.",
    items: [
      "Everything in Pro",
      "Opus model (Claude 3 Opus equivalent)",
      "Eleviq Flow automations",
      "API access",
      "Unlimited workspaces",
      "Priority support",
    ],
    cta: "Join waitlist",
    href: "/waitlist",
    highlight: false,
  },
];

export default function PlatformPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[68ch]">
            <Reveal>
              <div className="flex items-center gap-3">
                <Eyebrow>Platform</Eyebrow>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/5 px-2.5 py-0.5 font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  Coming soon
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl lg:text-6xl">
                The only AI workspace that{" "}
                <span className="text-fg-secondary">
                  remembers your business.
                </span>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed max-w-[58ch]">
                Five specialist agents — Strategy, Content, Marketing, Research,
                and Tech — each reading your BusinessProfile before every answer.
                Not a chatbot. A system that compounds every time you use it.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">
                  Join the waitlist
                </Button>
                <Button href="#agents" size="lg" variant="secondary">
                  Meet the agents
                </Button>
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
                <Eyebrow>The problem</Eyebrow>
                <h2 className="mt-2 text-3xl font-medium tracking-tight text-fg">
                  Generic AI tools don&apos;t know your business.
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
                  <p className="text-fg-secondary leading-relaxed">
                    Every time you open ChatGPT or any general AI tool, you start
                    from zero. You re-explain your target audience, your brand
                    voice, your competitive landscape, your current priorities.
                  </p>
                  <p className="text-fg-secondary leading-relaxed">
                    And when you get an answer, it&apos;s built for an average business
                    in an average market — not yours. The output is competent,
                    generic, and immediately obvious to anyone who reads it.
                  </p>
                  <p className="text-fg leading-relaxed">
                    Eleviq solves this by keeping your context persistent, your
                    agents specialised, and your work connected across every
                    session.
                  </p>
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
                <Eyebrow>How it works</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Set it up once.<br className="hidden md:block" /> It compounds from there.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <Reveal key={step.step} delay={i * 0.1}>
                  <BorderRotate {...cardBorder} className="p-5 h-full">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-fg-subtle tracking-widest">
                          {step.step}
                        </span>
                        <div className="h-px flex-1 bg-border" />
                      </div>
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

      {/* ─── Agents ─── */}
      <section id="agents" className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>Specialist agents</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Five agents. Each built<br className="hidden md:block" /> for a specific job.
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">
                  Not one general assistant that does everything average. Five
                  specialists that do their job exceptionally — grounded in your
                  business.
                </p>
              </div>
            </Reveal>
            <div className="flex flex-col gap-4">
              {agents.map((agent, i) => (
                <Reveal key={agent.name} delay={i * 0.07}>
                  <div className="grid grid-cols-1 gap-6 rounded-xl border border-border bg-bg-elevated p-6 md:grid-cols-[80px_1fr_180px] md:items-start md:gap-8 lg:p-8">
                    {/* Number + name */}
                    <div className="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-2">
                      <span className="font-mono text-xs text-fg-subtle">
                        {agent.id}
                      </span>
                      <p className="text-lg font-medium text-fg">{agent.name}</p>
                      <p className="hidden text-xs text-fg-muted md:block">
                        {agent.tagline}
                      </p>
                    </div>
                    {/* Description */}
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-fg-muted md:hidden">
                        {agent.tagline}
                      </p>
                      <p className="text-sm text-fg-secondary leading-relaxed">
                        {agent.description}
                      </p>
                    </div>
                    {/* Outputs */}
                    <div className="flex flex-col gap-2">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                        Outputs
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {agent.outputs.map((o) => (
                          <li
                            key={o}
                            className="flex items-center gap-2 text-sm text-fg-secondary"
                          >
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
                <Eyebrow>The system</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Why this is different<br className="hidden md:block" /> from every AI tool you&apos;ve tried.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {differentiators.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.08}>
                  <div className="flex flex-col gap-4 rounded-xl border border-border bg-bg-elevated p-6">
                    <p className="font-medium text-fg">{d.title}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {d.description}
                    </p>
                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-fg-muted leading-relaxed">
                        {d.detail}
                      </p>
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
                <Eyebrow>Pricing</Eyebrow>
                <h2 className="mt-4 text-3xl font-medium tracking-tight text-fg">
                  Free to try. Built to grow with you.
                </h2>
                <p className="mt-2 text-sm text-fg-secondary max-w-[52ch]">
                  Start free. Upgrade when you need full access. No credit card
                  required to join the waitlist.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {pricing.map((plan, i) => (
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
                        {plan.note}
                      </span>
                    )}

                    <div className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-medium tracking-tight text-fg">
                          {plan.price}
                        </span>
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
                  <span className="font-medium text-fg">Agency clients:</span>{" "}
                  All Eleviq Agency retainers include Pro platform access at no
                  extra cost.{" "}
                  <a
                    href="/agency"
                    className="text-fg underline underline-offset-4 hover:text-fg-secondary transition-colors"
                  >
                    See retainer tiers →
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
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Be first in.
                </h2>
                <p className="text-fg-secondary">
                  Early access opens to the waitlist in order. The founders on
                  the list now will shape the V1 product.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">
                  Join the waitlist
                </Button>
                <Button href="/agency" size="lg" variant="secondary">
                  Explore agency services
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
