import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";
import { WaitlistForm } from "@/components/ui/waitlist-form";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { absoluteUrl } from "@/lib/seo/site";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

const WAITLIST_DESCRIPTION =
  "Be first into the only AI workspace that remembers your business. Specialist agents built for NL founders, coaches, and consultants.";

export const metadata: Metadata = {
  title: "Join the waitlist",
  description: WAITLIST_DESCRIPTION,
  alternates: { canonical: "/waitlist" },
  openGraph: {
    title: "Join the waitlist · ELVQ",
    description: WAITLIST_DESCRIPTION,
    url: absoluteUrl("/waitlist"),
    type: "website",
  },
  twitter: {
    title: "Join the waitlist · ELVQ",
    description: WAITLIST_DESCRIPTION,
  },
};

export default async function WaitlistPage() {
  const locale = await getLocale();
  const tr = t(locale);
  const w = tr.waitlist;

  return (
    <main>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Waitlist", path: "/waitlist" },
        ])}
      />
      {/* ─── Hero ─── */}
      <Section size="hero">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            {/* Left: form */}
            <div className="flex flex-col gap-8">
              <Reveal>
                <Eyebrow>{w.eyebrow}</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                  {w.headline}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-base text-fg-secondary leading-relaxed max-w-prose">
                  {w.subheadline}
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
                  {w.whatYouGet}
                </p>
                {w.agents.map((agent, i) => (
                  <Reveal key={i} delay={0.1 + i * 0.06}>
                    <div className="flex gap-4 rounded-lg border border-border bg-bg-elevated p-4">
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10">
                        <span className="font-mono text-xs font-medium text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-sm font-medium text-fg">
                          {agent.name} {w.agentSuffix}
                        </p>
                        <p className="text-sm text-fg-secondary">{agent.role}</p>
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
                {w.whatMakesItDifferent}
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {w.features.map((f, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="flex flex-col gap-3">
                    <p className="font-medium text-fg">{f.label}</p>
                    <p className="text-sm text-fg-secondary leading-relaxed">{f.description}</p>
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
