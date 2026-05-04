import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { EleviqHero } from "@/components/ui/prisma-hero";
import { cn } from "@/lib/cn";

// ── Testimonials ──────────────────────────────────────────────────
// Replace these with real client quotes before launch.
const testimonials = [
  {
    quote:
      "Finally, AI output that actually sounds like me. I stopped re-writing every post the moment my BusinessProfile was set up properly.",
    name: "Sophie van den Berg",
    role: "Marketing Consultant",
    company: "Amsterdam",
    initial: "S",
  },
  {
    quote:
      "The strategy sessions alone are worth it. It reads my full context before answering — no warm-up, no repeating myself. Just straight insight.",
    name: "Mark Hendriks",
    role: "Director",
    company: "Hendriks Advies",
    initial: "M",
  },
  {
    quote:
      "We needed a growth partner that moved at our pace. Within the first month the agency had our positioning locked, LinkedIn running, and the funnel mapped.",
    name: "Lisa de Vries",
    role: "Founder",
    company: "Studio Bloom",
    initial: "L",
  },
];

const agents = [
  {
    name: "Business Strategy Advisor",
    role: "Pricing, positioning, growth decisions",
    detail:
      "Your on-demand strategic co-pilot. Opinionated answers with trade-offs and an execution plan, not just a list of options.",
  },
  {
    name: "Offer Architect",
    role: "Offer design, packaging, value props",
    detail:
      "Turns a rough service menu into a clear, buyable offer. Reads your BusinessProfile before restructuring a single tier.",
  },
  {
    name: "Marketing & Content Strategist",
    role: "LinkedIn, newsletters, campaigns",
    detail:
      "Aligned to your pillars, funnel stages, and a premium tone. Reads what the Offer Architect built before drafting anything.",
  },
  {
    name: "Finance & Profit Optimizer",
    role: "Margins, pricing math, recurring revenue",
    detail:
      "Advises on the few numbers that actually matter. Speaks in unit economics, not feelings.",
  },
  {
    name: "Sales Growth Engine",
    role: "Funnel diagnosis, scripts, DMs, follow-ups",
    detail:
      "Diagnoses where your pipeline breaks and writes the exact messages to fix it, at a premium tone.",
  },
];

const steps = [
  {
    number: "01",
    title: "Build your BusinessProfile",
    body: "Describe your business, upload your plan, define your audience and pricing. Every agent reads this before the first word. The richer the profile, the sharper the output.",
  },
  {
    number: "02",
    title: "Engage specialist agents",
    body: "Five agents, each with focused expertise. Marketing reads what the Offer Architect built. Strategy reads the decisions log. Context is always current.",
  },
  {
    number: "03",
    title: "Watch it compound",
    body: "Every decision is logged. Every upload stays in context. Each session is sharper than the last. Nothing resets when you close the tab.",
  },
];

const pricing = [
  {
    tier: "Free",
    description: "Explore the platform. See what cross-agent memory feels like.",
    price: "€0",
    note: "forever",
    cta: "Get started",
    href: "/waitlist",
    accent: false,
    note2: null,
  },
  {
    tier: "Pro",
    description:
      "Full memory, all 5 agents, file uploads to BusinessProfile, unlimited messages.",
    price: "€29",
    note: "per month",
    cta: "Join waitlist",
    href: "/waitlist",
    accent: true,
    note2: "Most teams start here",
  },
  {
    tier: "Builder",
    description:
      "Opus model, ELEVIQ Flow automations, API access, unlimited workspaces.",
    price: "€99",
    note: "per month",
    cta: "Join waitlist",
    href: "/waitlist",
    accent: false,
    note2: null,
  },
];

export default function HomePage() {
  return (
    <main>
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
                  Every AI chat starts from zero.
                </p>
                <p className="mt-4 text-4xl font-medium tracking-tighter text-fg-muted md:text-5xl">
                  Your business doesn&apos;t.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-col justify-center gap-5">
                <p className="text-fg-secondary">
                  ChatGPT doesn&apos;t know what your marketing consultant told
                  your pricing advisor last Tuesday. Raw Claude doesn&apos;t
                  remember the strategic pivot you made in March. Every session
                  starts from scratch, even on the same project.
                </p>
                <p className="text-fg-secondary">
                  ELVQ maintains a persistent BusinessProfile and decision
                  log. Every specialist agent reads your full context before the
                  first word. The longer you use it, the more accurate it
                  becomes.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Who it's for ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>Built for</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              Not for everyone.<br />
              <span className="text-fg-secondary">Exactly right for some.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                label: "SME founders",
                descriptor: "€250K–€5M revenue",
                description:
                  "You're wearing too many hats. Marketing slides when revenue gets tight. You need strategy and content moving without adding headcount.",
                fits: [
                  "No full-time marketing hire yet",
                  "Making positioning decisions alone",
                  "LinkedIn is your main acquisition channel",
                  "Decisions made fast, context lost faster",
                ],
              },
              {
                label: "Consultants & coaches",
                descriptor: "Independent practitioners",
                description:
                  "You sell expertise. Your content needs to reflect that — specifically, at volume, in your voice. Not a template that sounds like everyone else in your niche.",
                fits: [
                  "You are the brand — consistency matters",
                  "Need content that sounds like you wrote it",
                  "Positioning against other specialists",
                  "Monthly retainer model or project-based",
                ],
              },
              {
                label: "Professional service firms",
                descriptor: "Law, finance, advisory, health",
                description:
                  "Growth has always been referral-driven. That's changing. You need a repeatable marketing system without the risk of hiring someone who doesn't understand your sector.",
                fits: [
                  "Referrals are slowing or capping growth",
                  "No marketing function in place",
                  "Senior team can't afford to do content manually",
                  "Compliance-sensitive — needs precise tone",
                ],
              },
            ].map((audience, i) => (
              <Reveal key={audience.label} delay={i * 0.08}>
                <div className="flex h-full flex-col gap-5 rounded-xl border border-border bg-bg-elevated p-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-fg">{audience.label}</p>
                    <p className="font-mono text-xs text-accent">{audience.descriptor}</p>
                  </div>
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    {audience.description}
                  </p>
                  <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
                    {audience.fits.map((fit) => (
                      <li key={fit} className="flex items-start gap-2.5 text-xs text-fg-muted">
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
      <Section
        id="how-it-works"
        className="border-t border-border"
      >
        <Container>
          <Reveal>
            <Eyebrow>How it works</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              Three steps. One compounding system.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <div
                  className={cn(
                    "py-10 md:py-0",
                    i > 0 &&
                      "border-t border-border md:border-l md:border-t-0 md:pl-10",
                    i < steps.length - 1 && "md:pr-10",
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
            <Eyebrow>The agents</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                Five specialists. One shared memory.
              </h2>
              <p className="max-w-xs text-sm text-fg-muted">
                Each agent has a focused scope. All of them read the same
                BusinessProfile and decision log before responding.
              </p>
            </div>
          </Reveal>
          <div className="mt-16">
            {agents.map((agent, i) => (
              <Reveal key={agent.name} delay={i * 0.06}>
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
                <p className="text-sm text-fg-subtle">
                  More in the library: Operations &amp; Automation, Client
                  Success, Investor &amp; Pitch Coach, Team &amp; Hiring, and
                  more. Expanding with every release.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Two delivery arms ─── */}
      <Section id="agency" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>Two delivery channels</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-2xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              One brand. Two ways to grow.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-16 md:grid-cols-2">
            <Reveal delay={0.06}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  Agency
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">
                  Done for you.
                </h3>
                <p className="mt-4 text-fg-secondary">
                  Premium growth partner for SMEs. Expert delivery at
                  €499–€2,250/mo retainers, or one-off projects from €500.
                  Marketing, web, AI automation, and strategy, executed by us.
                </p>
                <div className="mt-8 space-y-3">
                  {[
                    "Marketing strategy and execution",
                    "Website design and development",
                    "AI systems and automation",
                    "Growth advisory and strategy",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-fg-secondary"
                    >
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-fg-subtle"
                        aria-hidden
                      />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href="/contact" variant="secondary">
                    Book a discovery call
                  </Button>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  Platform
                </p>
                <h3 className="mt-4 text-2xl font-medium tracking-tight">
                  Done with AI.
                </h3>
                <p className="mt-4 text-fg-secondary">
                  The same strategic expertise embedded in software, starting at
                  €29/mo. Build your BusinessProfile, engage specialist agents,
                  log decisions. The platform compounds over time.
                </p>
                <div className="mt-8 space-y-3">
                  {[
                    "5 specialist AI agents (library expanding)",
                    "Persistent BusinessProfile and memory",
                    "Decision log with cross-agent context",
                    "ELEVIQ Flow automations (Builder tier)",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-fg-secondary"
                    >
                      <span
                        className="h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden
                      />
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button href="/waitlist">Join waitlist</Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Editorial flywheel — no card box */}
          <Reveal delay={0.2}>
            <div className="mt-16 border-t border-border pt-10">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                The flywheel
              </p>
              <p className="mt-4 max-w-2xl text-lg text-fg-secondary">
                Every agency case study becomes platform proof. Every platform
                user who outgrows DIY becomes an agency prospect at near-zero
                cost. The two arms feed each other without paid acquisition.
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* ─── Social proof ─── */}
      <Section className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>What clients say</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              Results that speak for themselves.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="flex h-full flex-col gap-6 rounded-xl border border-border bg-bg-elevated p-6">
                  {/* Quote mark */}
                  <span className="font-serif text-4xl leading-none text-accent/40 select-none" aria-hidden>
                    &ldquo;
                  </span>
                  <blockquote className="flex-1 text-sm leading-relaxed text-fg-secondary">
                    {t.quote}
                  </blockquote>
                  <figcaption className="flex items-center gap-3 border-t border-border pt-5">
                    {/* Avatar */}
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/10 font-mono text-xs font-medium text-accent">
                      {t.initial}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-fg">{t.name}</p>
                      <p className="text-xs text-fg-muted">
                        {t.role}{t.company ? ` · ${t.company}` : ""}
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
            <Eyebrow>The real question</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-6 max-w-xl text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              ELVQ vs. a fractional CMO.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-4 max-w-[52ch] text-fg-secondary">
              You&apos;ve probably weighed both. Here&apos;s an honest answer — no spin.
            </p>
          </Reveal>
          <div className="mt-12 overflow-x-auto">
            <Reveal delay={0.1}>
              <table className="w-full min-w-[540px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 pr-8 text-left font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle w-[200px]" />
                    <th className="py-3 pr-8 text-left font-mono text-xs uppercase tracking-[0.15em] text-accent">
                      ELVQ Platform
                    </th>
                    <th className="py-3 text-left font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                      Fractional CMO
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      dimension: "Monthly cost",
                      elvq: "€29–99",
                      cmo: "€3,000–8,000",
                      highlight: true,
                    },
                    {
                      dimension: "Availability",
                      elvq: "24/7, instant",
                      cmo: "Scheduled hours only",
                      highlight: false,
                    },
                    {
                      dimension: "Context & memory",
                      elvq: "Persistent — compounds over time",
                      cmo: "Re-briefed each session",
                      highlight: true,
                    },
                    {
                      dimension: "Time to value",
                      elvq: "Same session",
                      cmo: "4–6 week onboarding",
                      highlight: false,
                    },
                    {
                      dimension: "Execution",
                      elvq: "You execute, AI guides",
                      cmo: "They execute for you",
                      highlight: false,
                    },
                    {
                      dimension: "Scales with usage",
                      elvq: "Unlimited at flat cost",
                      cmo: "More output = more hours = more cost",
                      highlight: true,
                    },
                    {
                      dimension: "Senior judgment",
                      elvq: "Structured, not intuitive",
                      cmo: "15 years of pattern recognition",
                      highlight: false,
                    },
                  ].map((row) => (
                    <tr
                      key={row.dimension}
                      className={cn(
                        "border-b border-border",
                        row.highlight && "bg-bg-elevated/40",
                      )}
                    >
                      <td className="py-4 pr-8 font-medium text-fg-secondary">
                        {row.dimension}
                      </td>
                      <td className="py-4 pr-8 text-fg">
                        {row.elvq}
                      </td>
                      <td className="py-4 text-fg-muted">
                        {row.cmo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-[58ch] text-sm text-fg-muted leading-relaxed">
              The platform is for founders who are running marketing themselves and want
              to do it sharper. The agency is for founders who want execution off
              their plate entirely. A fractional CMO makes sense at €5M+ when you
              need to build and manage an internal function.{" "}
              <a href="/insights/fractional-cmo-vs-ai-platform" className="text-fg-secondary underline underline-offset-4 hover:text-fg transition-colors">
                Full breakdown →
              </a>
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* ─── Pricing ─── */}
      <Section id="pricing" className="border-t border-border">
        <Container>
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-lg text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                Start free. Scale when ready.
              </h2>
              <Button href="/pricing" variant="ghost" className="self-start">
                Full breakdown →
              </Button>
            </div>
          </Reveal>
          <div className="mt-12">
            {pricing.map((plan, i) => (
              <Reveal key={plan.tier} delay={i * 0.07}>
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
                    {plan.note2 && (
                      <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-accent">
                        {plan.note2}
                      </p>
                    )}
                  </div>
                  <p className="text-sm text-fg-secondary">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-medium tracking-tighter">
                      {plan.price}
                    </span>
                    <span className="text-xs text-fg-muted">/ {plan.note}</span>
                  </div>
                  <Button
                    href={plan.href}
                    variant={plan.accent ? "primary" : "secondary"}
                    size="sm"
                  >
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
              <Eyebrow>Get started</Eyebrow>
              <h2 className="text-3xl font-medium tracking-tighter md:text-4xl">
                Ready to build your AI workspace?
              </h2>
              <p className="text-lg text-fg-secondary">
                Free forever. Pro when you need the full memory and all five
                agents.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button href="/waitlist" size="lg">
                  Join waitlist
                </Button>
                <Button href="/platform" size="lg" variant="secondary">
                  Explore platform
                </Button>
              </div>
              <p className="text-sm text-fg-subtle">
                No credit card required · Free plan never expires
              </p>
            </div>
          </Reveal>
        </Container>
      </Section>

      </div>
    </main>
  );
}
