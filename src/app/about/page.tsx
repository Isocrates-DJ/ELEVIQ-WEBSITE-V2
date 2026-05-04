import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "ELVQ is built by a growth practitioner who ran out of patience with AI tools that forget who you are. Here's the full story.",
};

const values = [
  {
    title: "Context over commands",
    description:
      "Generic AI gives generic answers. The only way to get useful output is to give the model real business context — and remember it. That's the entire premise of ELVQ.",
  },
  {
    title: "Restraint over feature bloat",
    description:
      "We will not ship ten half-finished things. We ship fewer things, properly. Every feature on the roadmap earns its place by making the core product more useful.",
  },
  {
    title: "Practitioners, not theorists",
    description:
      "The platform is built by someone running a client-facing agency. Every feature exists because we needed it ourselves — not because a product manager thought it sounded smart.",
  },
  {
    title: "Honest about what we are",
    description:
      "ELVQ is an early-stage product. We publish the roadmap, say what's shipping and when, and don't overpromise. If something isn't ready, we say so.",
  },
];

const timeline = [
  {
    year: "2023",
    event: "Agency founded",
    detail:
      "Started working with Dutch founders and coaches on growth strategy, content, and LinkedIn. First clients within 90 days.",
  },
  {
    year: "2024",
    event: "The AI problem",
    detail:
      "Began integrating AI tools into client work. Found the same problem every time: the tools were powerful but amnesiac. Every session started from zero.",
  },
  {
    year: "Early 2025",
    event: "First prototype",
    detail:
      "Built the BusinessProfile system — a persistent memory layer that every AI interaction could read first. Started using it internally for agency work.",
  },
  {
    year: "Mid 2025",
    event: "Specialist agents",
    detail:
      "Added five specialist agents tuned for the specific questions founders actually ask: strategy, content, marketing, research, and tech.",
  },
  {
    year: "2026",
    event: "ELVQ launches",
    detail:
      "Early access open. The agency continues to run in parallel — feeding real client problems directly into the platform roadmap.",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="flex flex-col gap-8 max-w-[58ch]">
            <Reveal>
              <Eyebrow>About</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                Built by a practitioner.<br />Not a prompt engineer.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base text-fg-secondary leading-relaxed">
                ELVQ exists because generic AI tools failed in the real world.
                They were powerful on demos and useless in client work — not
                because the models were bad, but because they had no memory
                of who you were or what you were trying to build.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ─── Founder ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20 md:items-start">
            <Reveal>
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Julian Peters
                </h2>
                <p className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  Founder — ELVQ
                </p>
                <div className="flex flex-col gap-4 text-sm text-fg-secondary leading-relaxed">
                  <p>
                    I started as a growth consultant working with Dutch
                    founders, coaches, and professional service firms. The
                    work was always the same in structure: help them get clear
                    on their positioning, build a content system, and turn
                    that into consistent revenue.
                  </p>
                  <p>
                    When AI tools matured enough to be useful, I started
                    integrating them into client workflows. The results were
                    frustrating in a specific way — the models were capable,
                    but they had no idea who the client was. Every session
                    began with a wall of context. Every output had to be
                    corrected for tone, audience, and situation.
                  </p>
                  <p>
                    I built ELVQ to fix that. The BusinessProfile system
                    means agents know your business before they respond —
                    your market, your voice, your current priorities, your
                    past decisions. The output is useful from the first
                    message.
                  </p>
                  <p>
                    The agency is still running. That&apos;s intentional.
                    Every week of client work feeds directly into what we
                    build next on the platform.
                  </p>
                </div>
                <div className="flex gap-4 pt-2">
                  <Link
                    href="https://linkedin.com/in/julianpeters"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-fg-muted hover:text-fg-secondary transition-colors"
                  >
                    LinkedIn ↗
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex flex-col gap-6">
                {/* Placeholder card — replace with actual photo */}
                <div className="aspect-[4/5] w-full max-w-sm rounded-xl border border-border bg-bg-elevated flex items-end p-6">
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-fg">Julian Peters</p>
                    <p className="text-xs text-fg-muted">Founder, ELVQ</p>
                  </div>
                </div>
                <div className="flex flex-col gap-3 rounded-lg border border-border bg-bg-elevated p-5">
                  <p className="font-mono text-xs uppercase tracking-[0.15em] text-fg-subtle">
                    Currently
                  </p>
                  <ul className="flex flex-col gap-2">
                    {[
                      "Running ELVQ Agency — NL client work",
                      "Building the ELVQ platform",
                      "Based in the Netherlands",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-fg-secondary">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ─── Why the agency and platform coexist ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.5fr] md:gap-20 md:items-start">
            <Reveal>
              <div className="flex flex-col gap-4 md:sticky md:top-28">
                <Eyebrow>The model</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Why we run the agency and the platform together.
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col gap-6">
              <Reveal delay={0.05}>
                <p className="text-fg-secondary leading-relaxed">
                  Most software companies lose touch with the problem they
                  originally solved. They stop talking to customers. Product
                  decisions get made in conference rooms instead of client
                  calls. The gap between what the product does and what users
                  actually need gets wider every quarter.
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-fg-secondary leading-relaxed">
                  Running an active agency prevents that. Every week, the
                  same tools we ship get used on real client problems with
                  real commercial pressure. If something is difficult to use
                  or produces weak output, we feel it immediately — not in
                  a support ticket six months later.
                </p>
              </Reveal>
              <Reveal delay={0.11}>
                <p className="text-fg-secondary leading-relaxed">
                  The agency clients also tell us what&apos;s missing. The
                  integrations, the workflows, the edge cases. The ELVQ
                  platform roadmap is essentially a prioritised list of
                  things that came up in client work and couldn&apos;t be
                  solved well enough without building them properly.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-2 rounded-lg border border-accent/20 bg-accent/[0.06] p-5">
                  <p className="text-sm text-fg-secondary leading-relaxed">
                    <span className="font-medium text-fg">The rule we follow:</span>{" "}
                    Nothing ships to the platform unless it has been tested in
                    agency work first. No hypothetical features. No solution
                    without a verified problem.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Timeline ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>Timeline</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  How we got here.
                </h2>
              </div>
            </Reveal>
            <div className="flex flex-col gap-0">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.07}>
                  <div className="grid grid-cols-[80px_1fr] gap-6 border-t border-border py-6 last:border-b">
                    <p className="font-mono text-xs text-fg-subtle pt-0.5">{item.year}</p>
                    <div className="flex flex-col gap-1.5">
                      <p className="text-sm font-medium text-fg">{item.event}</p>
                      <p className="text-sm text-fg-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Values ─── */}
      <section className="border-t border-border py-16 md:py-20">
        <Container>
          <div className="flex flex-col gap-10">
            <Reveal>
              <div className="flex flex-col gap-2">
                <Eyebrow>Principles</Eyebrow>
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  What we believe.
                </h2>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.07}>
                  <div className="flex flex-col gap-3 rounded-lg border border-border bg-bg-elevated p-6 h-full">
                    <p className="text-sm font-medium text-fg">{v.title}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{v.description}</p>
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
              <div className="flex flex-col gap-2 max-w-[48ch]">
                <h2 className="text-2xl font-medium tracking-tight text-fg">
                  Work with us.
                </h2>
                <p className="text-fg-secondary">
                  Join the platform waitlist, or talk to us about what the
                  agency can do for your business.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href="/waitlist" size="lg">
                  Join the waitlist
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
