import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Join the waitlist",
  description:
    "Get early access to Eleviq. We&rsquo;re onboarding a small first cohort once the web app opens up.",
  openGraph: {
    title: "Join the waitlist · Eleviq",
    description:
      "Get early access to Eleviq. We&rsquo;re onboarding a small first cohort once the web app opens up.",
  },
};

const PROMISES = [
  "Early access before public launch",
  "Onboarding from a real person, not a chatbot",
  "Direct line to the team while we&rsquo;re shaping the product",
  "Locked-in founding pricing for the first cohort",
];

export default function WaitlistPage() {
  return (
    <Section size="hero">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="flex flex-col gap-8">
            <Reveal>
              <Eyebrow>Early access</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-balance text-4xl font-medium tracking-tighter md:text-5xl">
                Be first when the web app opens.
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-md text-pretty text-lg text-fg-secondary">
                The product is in private build. The first cohort gets hands-on
                onboarding and a say in what ships next.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="mt-2 grid gap-3 border-t border-border pt-8">
                {PROMISES.map((p, i) => (
                  <li key={p} className="flex items-start gap-4">
                    <span className="tabular mt-0.5 font-mono text-xs text-fg-muted">
                      0{i + 1}
                    </span>
                    <span
                      className="text-sm text-fg-secondary"
                      dangerouslySetInnerHTML={{ __html: p }}
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal delay={0.1}>
              <WaitlistForm />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
