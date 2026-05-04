import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { WaitlistForm } from "@/components/ui/waitlist-form";

export const metadata: Metadata = {
  title: "Join the Waitlist",
  description:
    "Be first into the only AI workspace that remembers your business. Specialist agents built for NL founders, coaches, and consultants.",
};

const agents = [
  {
    name: "Strategy",
    role: "Synthesises your BusinessProfile to produce positioning, ICP definitions, and growth frameworks.",
  },
  {
    name: "Content",
    role: "Writes LinkedIn posts, newsletters, and copy grounded in your actual story — not generic filler.",
  },
  {
    name: "Marketing",
    role: "Builds campaigns, audits your funnel, and delivers channel strategies tuned to your market.",
  },
  {
    name: "Research",
    role: "Scans markets, competitors, and trends and returns structured briefings you can act on.",
  },
  {
    name: "Tech",
    role: "Designs automations, selects tools, and scopes AI integrations matched to your capabilities.",
  },
];

const features = [
  {
    label: "BusinessProfile",
    description:
      "Every agent reads a persistent profile of your business before answering. No re-explaining.",
  },
  {
    label: "Decisions Log",
    description:
      "Record key choices. Every agent references prior decisions so advice stays consistent.",
  },
  {
    label: "Cross-agent memory",
    description:
      "Switch between agents mid-project. Context carries through every session.",
  },
];

export default function WaitlistPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Left: form */}
            <div className="flex flex-col gap-8">
              <Reveal>
                <Eyebrow>Platform · Coming soon</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                  Be first into the workspace that remembers your business.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base text-fg-secondary leading-relaxed max-w-prose">
                  Eleviq is a specialist AI workspace for Dutch founders, coaches,
                  and consultants. Five agents — Strategy, Content, Marketing,
                  Research, Tech — each reading your BusinessProfile before every
                  answer. Not a chatbot. A system that compounds.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <WaitlistForm />
              </Reveal>
            </div>

            {/* Right: agent list */}
            <Reveal delay={0.1} className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  What you&apos;re getting access to
                </p>
                {agents.map((agent, i) => (
                  <Reveal key={agent.name} delay={0.1 + i * 0.06}>
                    <div className="flex gap-4 rounded-lg border border-border bg-bg-elevated p-4">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10">
                        <span className="font-mono text-xs font-medium text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-sm font-medium text-fg">
                          {agent.name} Agent
                        </p>
                        <p className="text-sm text-fg-secondary">
                          {agent.role}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Feature differentiators ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div>
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted mb-10">
                What makes it different
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {features.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.08}>
                  <div className="flex flex-col gap-3">
                    <p className="font-medium text-fg">{f.label}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">
                      {f.description}
                    </p>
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
