import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main>
      <Section size="hero">
        <Container>
          <Reveal>
            <Eyebrow>Foundation preview</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-8 max-w-4xl text-balance text-4xl font-medium tracking-tighter md:text-6xl">
              The only AI workspace that remembers your business.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-lg text-fg-secondary">
              Specialist agents that read your profile and recent decisions
              before every answer. Sharper in month six than in month one.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button href="/signup" size="lg">
                Start free
              </Button>
              <Button href="/pricing" size="lg" variant="secondary">
                See pricing
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section size="compact" className="border-t border-border">
        <Container>
          <Eyebrow>Tokens</Eyebrow>
          <div className="mt-10 grid gap-12 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                Type scale
              </p>
              <div className="mt-6 space-y-3">
                <p className="text-6xl font-medium tracking-tighter">Aa 6xl</p>
                <p className="text-5xl font-medium tracking-tighter">Aa 5xl</p>
                <p className="text-4xl font-medium tracking-tighter">Aa 4xl</p>
                <p className="text-3xl font-medium tracking-tighter">Aa 3xl</p>
                <p className="text-2xl font-medium tracking-tight">Aa 2xl</p>
                <p className="text-xl tracking-tight">Aa xl</p>
                <p className="text-lg">Aa lg — large body</p>
                <p className="text-base">Aa base — body copy at 16px desktop, 15px mobile.</p>
                <p className="text-sm text-fg-secondary">Aa sm — secondary copy.</p>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  Aa xs mono — eyebrow
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                Surfaces &amp; accent
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Swatch name="bg" hex="#0A0A0B" className="bg-bg" />
                <Swatch name="bg.elevated" hex="#111114" className="bg-bg-elevated" />
                <Swatch name="border" hex="#1F1F23" className="bg-border" />
                <Swatch name="border.strong" hex="#2A2A30" className="bg-border-strong" />
                <Swatch name="fg.muted" hex="#8A8A93" className="bg-fg-muted" />
                <Swatch name="fg.secondary" hex="#B8B8C0" className="bg-fg-secondary" />
                <Swatch name="accent" hex="#E8A33D" className="bg-accent" />
                <Swatch name="accent.hover" hex="#F4B557" className="bg-accent-hover" />
              </div>

              <p className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                Buttons
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}

function Swatch({
  name,
  hex,
  className,
}: {
  name: string;
  hex: string;
  className: string;
}) {
  return (
    <div className="rounded-lg border border-border p-3">
      <div className={`h-12 w-full rounded-md ${className}`} />
      <p className="mt-3 font-mono text-xs text-fg-secondary">{name}</p>
      <p className="font-mono text-xs text-fg-muted">{hex}</p>
    </div>
  );
}
