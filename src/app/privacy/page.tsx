import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How Eleviq handles your data.",
};

const UPDATED = "April 2026";

export default function PrivacyPage() {
  return (
    <Section size="hero">
      <Container size="prose">
        <Eyebrow>Privacy</Eyebrow>
        <h1 className="mt-6 text-4xl font-medium tracking-tighter md:text-5xl">
          Plain-language privacy.
        </h1>
        <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
          Last updated: {UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-fg-secondary">
          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              What we collect
            </h2>
            <p className="mt-3">
              When you join the waitlist or send a message through the contact
              form, we store the name, email, company and the note you write.
              That&rsquo;s it. We don&rsquo;t add tracking pixels or third-party
              analytics on this site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              How we use it
            </h2>
            <p className="mt-3">
              To reply to you and to send a single launch email when access
              opens. We don&rsquo;t share, sell or rent your information to
              anyone. If we ever change that, we&rsquo;ll ask first.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              How we store it
            </h2>
            <p className="mt-3">
              Submissions live on our own infrastructure in the EU. Only the
              founding team has access. We keep records for as long as
              you&rsquo;re interested in early access; ask us to remove yours
              and we will, within seven days.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Your rights
            </h2>
            <p className="mt-3">
              Under the GDPR you can ask for a copy of what we hold, ask us to
              correct it, or ask us to delete it. Email{" "}
              <a
                href="mailto:privacy@eleviq.com"
                className="text-fg underline decoration-border-strong underline-offset-4 hover:decoration-accent"
              >
                privacy@eleviq.com
              </a>{" "}
              and we&rsquo;ll handle it.
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
