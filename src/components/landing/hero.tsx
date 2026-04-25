import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";
import { MemoryAnimation } from "./memory-animation";

export function Hero() {
  return (
    <Section size="hero" className="relative overflow-hidden">
      <Container size="wide">
        <div className="max-w-3xl">
          <Reveal>
            <h1 className="text-balance text-4xl font-medium tracking-tighter md:text-6xl">
              The only AI workspace that remembers your business.
            </h1>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="mt-6 max-w-2xl text-pretty text-lg text-fg-secondary">
              Three specialist agents read your profile and saved decisions
              before every answer. Advice that gets sharper in month six than
              in month one.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/signup" size="lg">
                Start free
              </Button>
              <Button href="/pricing" size="lg" variant="secondary">
                See pricing
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">
              €0 to start &nbsp;·&nbsp; No card &nbsp;·&nbsp; 5 messages to try every agent
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-20 md:mt-28">
          <MemoryAnimation />
        </Reveal>
      </Container>
    </Section>
  );
}
