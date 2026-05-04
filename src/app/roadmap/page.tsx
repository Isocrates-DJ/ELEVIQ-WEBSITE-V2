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
  animationSpeed: 9,
} as const;

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "What ELVQ has shipped, what's coming in V1, and where the platform is going. Built in public.",
};

const shipped = [
  {
    item: "BusinessProfile",
    description:
      "A persistent profile for your company that every agent reads before responding. Set it once — it informs every answer from that point forward.",
  },
  {
    item: "5 specialist agents",
    description:
      "Strategy, Content, Marketing, Research, and Tech — each built for a specific domain of running a business, not a generic chat interface.",
  },
  {
    item: "Decisions Log",
    description:
      "Record the calls you've made. Agents reference your past decisions to keep advice consistent and avoid contradicting earlier direction.",
  },
  {
    item: "Cross-agent memory",
    description:
      "Context carries through every session and across agents. No re-explaining who you are or what you're building — ever.",
  },
  {
    item: "Secure workspace",
    description:
      "Full account management, session security, and a private workspace where your business data stays yours.",
  },
  {
    item: "Focused workspace UI",
    description:
      "A clean, dark interface designed for thinking and execution — not a chat playground with novelty features on top.",
  },
];

const v1 = [
  {
    item: "Paid plans",
    description:
      "Free, Pro, and Builder tiers — upgrade or cancel anytime. Early waitlist members get priority access and founding pricing.",
    quarter: "Q2 2026",
  },
  {
    item: "File uploads to BusinessProfile",
    description:
      "Upload your pitch deck, brand guide, or strategy doc. Agents read it before answering, so output is grounded in your actual assets.",
    quarter: "Q2 2026",
  },
  {
    item: "Output preview",
    description:
      "See a live preview of posts, emails, and briefs before saving or exporting — no copy-pasting into a separate editor.",
    quarter: "Q2 2026",
  },
  {
    item: "Export to clipboard / markdown",
    description:
      "Copy any output with formatting intact for immediate use in your own tools. One click, ready to paste.",
    quarter: "Q3 2026",
  },
  {
    item: "Conversation search",
    description:
      "Find any past session, output, or decision instantly. No scrolling back through months of threads.",
    quarter: "Q3 2026",
  },
  {
    item: "Mobile workspace",
    description:
      "A properly designed mobile experience — not a shrunken desktop view. Usable on the go without friction.",
    quarter: "Q3 2026",
  },
];

const v2 = [
  {
    item: "ELVQ Flow — automations",
    description:
      "Schedule recurring tasks, trigger agents on events, and automate your content calendar without manual input.",
  },
  {
    item: "Team workspaces",
    description:
      "Invite colleagues, assign tasks to agents, and collaborate on a shared BusinessProfile.",
  },
  {
    item: "Deeper agent memory",
    description:
      "Longer memory windows, stronger recall of past sessions, and recommendations that adapt over time.",
  },
  {
    item: "Additional agents",
    description:
      "Sales, Finance, Legal, and Operations agents currently in design. Built the same way — specialist, not generic.",
  },
  {
    item: "API & integrations",
    description:
      "Connect ELVQ to the tools you already use and build custom workflows on top of the agent layer.",
  },
];

const v3 = [
  "Mobile app (iOS & Android)",
  "Adaptive intelligence — agents that improve on your patterns over time",
  "Social scheduling and direct publishing",
  "CRM and pipeline integrations",
  "White-label access for agencies and partners",
];

export default function RoadmapPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[60ch]">
            <Reveal>
              <Eyebrow>Roadmap</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                Built in public.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                This is what ELVQ can do right now, what ships next, and
                where the platform is headed. No hype — just an honest
                picture of where we are and what we&apos;re building toward.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Status bar ─── */}
      <div className="border-y border-border py-6">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center gap-8 md:gap-16">
              <StatItem value="5" label="Agents live today" />
              <StatItem value="6" label="V1 features in progress" />
              <StatItem value="Q2" label="First paid plans" />
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-sm font-medium text-accent">
                  Early access open
                </span>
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
                  Live now
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">
                  What&apos;s shipped.
                </h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">
                  The core platform is live and working. These features are
                  available to all early access users today.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {shipped.map((s, i) => (
                <Reveal key={s.item} delay={i * 0.07}>
                  <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-bg-elevated p-5 h-full">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <p className="text-sm font-medium text-fg">{s.item}</p>
                    </div>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {s.description}
                    </p>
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
                  Coming next · Q2–Q3 2026
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">
                  V1 — The complete workspace.
                </h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">
                  The six features that take ELVQ from early access to a
                  fully launched product. Waitlist members get access first.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {v1.map((item, i) => (
                <Reveal key={item.item} delay={i * 0.07}>
                  <BorderRotate {...cardBorder} borderRadius={16} className="p-5 h-full">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-fg">{item.item}</p>
                        <span className="shrink-0 font-mono text-xs text-fg-subtle">
                          {item.quarter}
                        </span>
                      </div>
                      <p className="text-sm text-fg-secondary leading-relaxed">
                        {item.description}
                      </p>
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
                  V2 — 2027
                </span>
                <h2 className="mt-2 text-2xl font-medium tracking-tight text-fg">
                  The growth platform.
                </h2>
                <p className="text-sm text-fg-secondary max-w-[55ch]">
                  After V1 ships, ELVQ becomes the connective tissue of your
                  entire growth operation — automations, teams, and deeper
                  integrations.
                </p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {v2.map((item, i) => (
                <Reveal key={item.item} delay={i * 0.07}>
                  <div className="flex flex-col gap-2 rounded-lg border border-border/60 p-5 h-full">
                    <p className="text-sm font-medium text-fg-secondary">
                      {item.item}
                    </p>
                    <p className="text-sm text-fg-muted leading-relaxed">
                      {item.description}
                    </p>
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
                  V3 — Long horizon
                </span>
                <div>
                  <h2 className="text-2xl font-medium tracking-tight text-fg">
                    The long horizon.
                  </h2>
                  <p className="mt-2 text-sm text-fg-secondary max-w-[55ch]">
                    Where we intend to go — shaped by what we learn from V1
                    and V2 users. These are directions, not commitments.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {v3.map((item) => (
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
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Be first in line.
                </h2>
                <p className="text-fg-secondary">
                  Waitlist members get early access to V1 and founding
                  pricing — before public launch.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">
                  Join the waitlist
                </Button>
                <Button href="/platform" size="lg" variant="secondary">
                  Explore the platform
                </Button>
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
