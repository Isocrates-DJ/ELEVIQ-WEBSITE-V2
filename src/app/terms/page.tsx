import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of using the Eleviq website.",
};

const UPDATED = "April 2026";

export default function TermsPage() {
  return (
    <Section size="hero">
      <Container size="prose">
        <Eyebrow>Terms</Eyebrow>
        <h1 className="mt-6 text-4xl font-medium tracking-tighter md:text-5xl">
          Site terms.
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
          Last updated: {UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-fg-secondary">
          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              About this page
            </h2>
            <p className="mt-3">
              These terms cover the public Eleviq website. The product itself
              isn&rsquo;t live yet; when it launches, you&rsquo;ll get a
              dedicated terms of service and DPA before you sign anything.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Use of the site
            </h2>
            <p className="mt-3">
              You can read, share and link to anything here. Don&rsquo;t scrape
              forms, attempt to bypass admin endpoints, or use the contact
              channel to send unsolicited offers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Content
            </h2>
            <p className="mt-3">
              Copy and visuals on this site are © Eleviq. The brand mark and
              wordmark are ours. Quote us with attribution; please don&rsquo;t
              repackage the site as your own.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Changes
            </h2>
            <p className="mt-3">
              We&rsquo;ll update this page when something material changes and
              note the date above. Questions: write to{" "}
              <a
                href="mailto:hello@eleviq.com"
                className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent"
              >
                hello@eleviq.com
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
