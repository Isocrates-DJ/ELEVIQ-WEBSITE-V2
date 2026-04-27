import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";

const CAPABILITIES = [
  {
    label: "01 / Memory",
    title: "Agents that remember your decisions.",
    body: "Every reply is grounded in your latest brief, your past calls and the way your team actually writes. No re-explaining context every Monday morning.",
    detail: ["Profile of your business", "Decision log per team", "Re-grounded before every answer"],
  },
  {
    label: "02 / Specialists",
    title: "Different agents for different jobs.",
    body: "An ops agent that knows your SOPs. A research agent that knows your market. A comms agent that sounds like you. They share what they learn.",
    detail: ["Ops, research, comms, sales", "Shared long-term memory", "Hand-offs between agents"],
  },
  {
    label: "03 / Compounding",
    title: "Sharper in month six than in month one.",
    body: "Most AI tools stay the same. Eleviq gets better as it learns how your business operates. The longer you use it, the less you have to babysit.",
    detail: ["Personalised feedback loop", "Quality drift watched weekly", "You own the memory layer"],
  },
];

const STEPS = [
  {
    n: "01",
    title: "Tell it about your business.",
    body: "A 30-minute onboarding call. We capture your goals, your customers, the way you talk and the rules you can&rsquo;t bend. That becomes the agent&rsquo;s ground truth.",
  },
  {
    n: "02",
    title: "Run real work through it.",
    body: "Start with one workflow — proposal drafts, weekly research, customer follow-ups. The agent works inside the tools you already use.",
  },
  {
    n: "03",
    title: "Review, correct, repeat.",
    body: "You mark the answers that worked and the ones that didn&rsquo;t. The agent updates its own memory. By week four you&rsquo;ll feel the difference.",
  },
];

export default function HomePage() {
  return (
    <>
      <Section size="hero" className="relative overflow-hidden">
        <div
          aria-hidden
          className="ambient-glow absolute inset-0 -z-10"
        />
        <div
          aria-hidden
          className="grain-overlay pointer-events-none absolute inset-0 -z-10 opacity-60"
        />
        <Container>
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8 lg:pr-8">
              <Reveal>
                <Eyebrow>Currently in private build</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-8 text-balance text-5xl font-medium tracking-tighter md:text-6xl">
                  AI agents that{" "}
                  <span className="text-accent">remember</span> how your
                  business actually works.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-xl text-pretty text-lg text-fg-secondary">
                  Specialist agents that read your profile and your recent
                  decisions before every answer. Sharper in month six than in
                  month one.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <Button href="/contact" size="lg">
                    Book a call
                  </Button>
                  <Button href="/waitlist" size="lg" variant="secondary">
                    Join the waitlist
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <Reveal delay={0.2}>
                <aside
                  aria-label="Build status"
                  className="ml-auto max-w-xs rounded-lg border border-border bg-bg-elevated/70 p-5 backdrop-blur-sm"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                    Status
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                    <dt className="text-fg-muted">Web app</dt>
                    <dd className="text-fg">In private build</dd>
                    <dt className="text-fg-muted">First cohort</dt>
                    <dd className="tabular text-fg">Q3 2026</dd>
                    <dt className="text-fg-muted">Pilots open</dt>
                    <dd className="text-fg">Now, by intro</dd>
                  </dl>
                </aside>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section
        id="capabilities"
        className="border-t border-border"
      >
        <Container>
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Capabilities</Eyebrow>
              <h2 className="mt-6 text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                Three things most AI tools won&rsquo;t do.
              </h2>
              <p className="mt-5 max-w-sm text-fg-secondary">
                We&rsquo;re building for teams that want a long-term partner,
                not a chatbot they have to re-prompt every week.
              </p>
            </div>

            <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:col-span-8">
              {CAPABILITIES.map((cap) => (
                <li
                  key={cap.label}
                  className="grid gap-6 bg-bg p-6 transition-colors duration-200 hover:bg-bg-elevated md:grid-cols-[1fr_2fr] md:gap-10 md:p-8"
                >
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      {cap.label}
                    </p>
                    <h3 className="mt-4 text-pretty text-xl font-medium tracking-tight text-fg">
                      {cap.title}
                    </h3>
                  </div>
                  <div>
                    <p className="text-pretty text-fg-secondary">{cap.body}</p>
                    <ul className="mt-5 grid gap-1.5">
                      {cap.detail.map((d) => (
                        <li
                          key={d}
                          className="flex items-baseline gap-3 text-sm text-fg-secondary"
                        >
                          <span
                            aria-hidden
                            className="inline-block h-px w-3 translate-y-[-3px] bg-border-strong"
                          />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section id="how-it-works" className="border-t border-border bg-bg-inset">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-6 text-balance text-3xl font-medium tracking-tighter md:text-4xl">
              Three steps. The fourth is letting it work.
            </h2>
          </div>

          <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((step) => (
              <li key={step.n} className="border-t border-border-strong pt-6">
                <p className="tabular font-mono text-sm tracking-tight text-accent">
                  {step.n}
                </p>
                <h3 className="mt-4 text-pretty text-xl font-medium tracking-tight text-fg">
                  {step.title}
                </h3>
                <p
                  className="mt-3 text-pretty text-fg-secondary"
                  dangerouslySetInnerHTML={{ __html: step.body }}
                />
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="border-t border-border">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Why now</Eyebrow>
              <h2 className="mt-6 text-balance text-3xl font-medium tracking-tighter md:text-4xl">
                The first wave of AI tools all forgot you.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-pretty text-lg text-fg-secondary">
                The 2024 generation of AI tools was a flat input box and a fresh
                memory every session. Useful, but you spent more time prompting
                than working.
              </p>
              <p className="mt-4 text-pretty text-lg text-fg-secondary">
                Eleviq starts where those tools end: with a written profile of
                your business, a log of every decision, and agents that
                actually read both before they answer.
              </p>
              <figure className="mt-10 rounded-lg border-l-2 border-accent bg-bg-elevated p-6 md:p-8">
                <blockquote className="text-pretty text-xl font-medium tracking-tight text-fg md:text-2xl">
                  &ldquo;The first AI tool I&rsquo;ve used where I don&rsquo;t
                  have to re-explain my business every Monday. It just knows.&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 text-sm text-fg-muted">
                  <span
                    aria-hidden
                    className="inline-block h-8 w-8 rounded-md bg-gradient-to-br from-accent/40 to-accent/10"
                  />
                  <span>
                    <span className="text-fg">Tomas Lindqvist</span> · Ops lead,
                    Krane Studio · pilot user
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden border-t border-border">
        <div
          aria-hidden
          className="ambient-glow absolute inset-0 -z-10 opacity-70"
        />
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="mx-auto justify-center">
              Two ways in
            </Eyebrow>
            <h2 className="mt-6 text-balance text-4xl font-medium tracking-tighter md:text-5xl">
              Want to talk, or want a seat in the first cohort?
            </h2>
            <p className="mt-5 text-pretty text-lg text-fg-secondary">
              Book a 30-minute call to see if there&rsquo;s a fit, or join the
              waitlist and we&rsquo;ll send a private invite when access opens.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" size="lg">
                Book a call
              </Button>
              <Button href="/waitlist" size="lg" variant="secondary">
                Join the waitlist
              </Button>
              <Link
                href="/#capabilities"
                className="text-sm text-fg-secondary underline decoration-border-strong underline-offset-4 transition-colors duration-200 hover:text-fg hover:decoration-accent"
              >
                Or read more first
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
