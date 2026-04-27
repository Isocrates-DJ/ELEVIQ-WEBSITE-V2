import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Book a call",
  description:
    "Set up a 30-minute intro call with Eleviq. We'll talk about your business, what you'd want an agent to handle, and whether a pilot makes sense.",
  openGraph: {
    title: "Book a call · Eleviq",
    description:
      "Set up a 30-minute intro call with Eleviq. We'll talk about your business, what you'd want an agent to handle, and whether a pilot makes sense.",
  },
};

const HIGHLIGHTS = [
  {
    label: "30 minutes",
    body: "A focused conversation, not a sales demo. Bring questions.",
  },
  {
    label: "No pitch deck",
    body: "We&rsquo;ll look at your actual workflow and where an agent would earn its keep.",
  },
  {
    label: "Reply in 1 day",
    body: "Every message goes to a human. Most get a calendar invite the same day.",
  },
];

export default function ContactPage() {
  return (
    <Section size="hero">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <Reveal>
              <Eyebrow>Get in touch</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-balance text-4xl font-medium tracking-tighter md:text-5xl">
                Tell me about your business and what you&rsquo;d want an agent
                to handle.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-pretty text-lg text-fg-secondary">
                I&rsquo;m taking a small number of pilot conversations before
                the public launch. Send a note and I&rsquo;ll reply with a few
                times that work.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-2 grid gap-5 border-t border-border pt-8">
                {HIGHLIGHTS.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col gap-1 sm:flex-row sm:gap-6"
                  >
                    <span className="w-28 shrink-0 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                      {item.label}
                    </span>
                    <span
                      className="text-sm text-fg-secondary"
                      dangerouslySetInnerHTML={{ __html: item.body }}
                    />
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-sm text-fg-muted">
                Or write directly:{" "}
                <a
                  href="mailto:hello@eleviq.com"
                  className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent"
                >
                  hello@eleviq.com
                </a>
              </p>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
