import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Eleviq collects, uses, and protects your personal data — in compliance with GDPR and Dutch law.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "27 April 2026";
const COMPANY_NAME = "Eleviq BV";
const COMPANY_ADDRESS = "Netherlands";
const CONTACT_EMAIL = "privacy@eleviq.nl";

export default function PrivacyPage() {
  return (
    <main>
      <Section size="hero">
        <Container size="prose">
          <div className="flex flex-col gap-8">
            <Reveal>
              <Eyebrow>Legal</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="text-4xl font-medium tracking-tighter text-fg md:text-5xl">
                Privacy Policy
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm text-fg-muted">
                Last updated: {LAST_UPDATED}
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <section className="border-t border-border py-12 md:py-16">
        <Container size="prose">
          <div className="flex flex-col gap-12">

            <LegalSection title="1. Who we are">
              <p>
                {COMPANY_NAME} (&quot;Eleviq&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is a company registered in
                the Netherlands ({COMPANY_ADDRESS}). We operate the Eleviq
                platform and associated marketing website (collectively, the
                &quot;Service&quot;). For questions about this policy, contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-fg underline underline-offset-4 hover:text-fg-secondary">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </LegalSection>

            <LegalSection title="2. Data we collect">
              <p>
                We collect the following categories of personal data when you
                interact with our Service:
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                <LegalListItem title="Account data">
                  Email address, name, and password hash when you create an
                  account or join the waitlist.
                </LegalListItem>
                <LegalListItem title="Usage data">
                  Pages visited, features used, session duration, and browser
                  type — collected via server logs and analytics tools.
                </LegalListItem>
                <LegalListItem title="BusinessProfile content">
                  Information you voluntarily enter into your BusinessProfile
                  (company description, goals, decisions). This is stored to
                  personalise AI agent responses.
                </LegalListItem>
                <LegalListItem title="Communication data">
                  Content of messages you send us via the contact form or
                  email.
                </LegalListItem>
                <LegalListItem title="Payment data">
                  Billing name, address, and last four card digits managed by
                  our payment processor (Stripe). We do not store full card
                  numbers.
                </LegalListItem>
                <LegalListItem title="Technical data">
                  IP address, device type, operating system, and referral
                  source for security and performance monitoring.
                </LegalListItem>
              </ul>
            </LegalSection>

            <LegalSection title="3. How we use your data">
              <p>We use your personal data to:</p>
              <ul className="mt-4 flex flex-col gap-2">
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Provide, operate, and improve the Service
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Personalise AI agent responses using your BusinessProfile
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Send transactional emails (account confirmation, billing receipts)
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Send product updates and waitlist notifications (opt-out available)
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Respond to support and sales enquiries
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Detect and prevent fraud, abuse, and security incidents
                </li>
                <li className="flex items-start gap-3 text-fg-secondary">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
                  Comply with applicable law and legal obligations
                </li>
              </ul>
            </LegalSection>

            <LegalSection title="4. Legal basis (GDPR Article 6)">
              <p>
                We process your data on one of the following legal bases
                depending on the context:
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <LegalListItem title="Performance of a contract (Art. 6(1)(b))">
                  Processing necessary to provide the Service you have
                  subscribed to.
                </LegalListItem>
                <LegalListItem title="Legitimate interests (Art. 6(1)(f))">
                  Security monitoring, fraud prevention, and improving our
                  Service — where not overridden by your interests.
                </LegalListItem>
                <LegalListItem title="Consent (Art. 6(1)(a))">
                  Marketing communications and non-essential cookies — you
                  may withdraw consent at any time.
                </LegalListItem>
                <LegalListItem title="Legal obligation (Art. 6(1)(c))">
                  Compliance with Dutch and EU law, including tax and
                  accounting requirements.
                </LegalListItem>
              </ul>
            </LegalSection>

            <LegalSection title="5. Data sharing">
              <p>
                We do not sell your personal data. We share data only in the
                following circumstances:
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <LegalListItem title="Service providers">
                  Trusted third-party processors (Anthropic for AI inference,
                  Stripe for payments, Resend for email, Vercel for hosting)
                  who act as processors under data processing agreements and
                  may only use data to provide their service to us.
                </LegalListItem>
                <LegalListItem title="Legal requirements">
                  When required by law, court order, or government authority
                  in the Netherlands or EU.
                </LegalListItem>
                <LegalListItem title="Business transfers">
                  In the event of a merger, acquisition, or asset sale —
                  users will be notified via email prior to any transfer.
                </LegalListItem>
              </ul>
              <p className="mt-4">
                AI inference requests sent to Anthropic contain the content
                of your conversations and relevant BusinessProfile context.
                Anthropic&apos;s privacy policy governs how they handle this
                data. We do not permit Anthropic to use your data to train
                their models unless you explicitly opt in.
              </p>
            </LegalSection>

            <LegalSection title="6. Data retention">
              <p>
                We retain personal data for as long as necessary to provide the
                Service and fulfil the purposes described in this policy:
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <LegalListItem title="Account data">
                  Retained for the duration of your account plus 30 days
                  after deletion request.
                </LegalListItem>
                <LegalListItem title="BusinessProfile & conversation data">
                  Retained until you delete it or close your account.
                </LegalListItem>
                <LegalListItem title="Billing records">
                  Retained for 7 years to comply with Dutch tax law (Wet op
                  de omzetbelasting).
                </LegalListItem>
                <LegalListItem title="Analytics data">
                  Aggregated and anonymised after 13 months.
                </LegalListItem>
                <LegalListItem title="Waitlist data">
                  Retained until you join the platform or unsubscribe,
                  whichever is earlier.
                </LegalListItem>
              </ul>
            </LegalSection>

            <LegalSection title="7. Your rights under GDPR">
              <p>
                As a data subject under the GDPR, you have the following
                rights. To exercise any of them, contact us at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-fg underline underline-offset-4 hover:text-fg-secondary">
                  {CONTACT_EMAIL}
                </a>
                . We will respond within 30 days.
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <LegalListItem title="Right of access (Art. 15)">
                  Request a copy of the personal data we hold about you.
                </LegalListItem>
                <LegalListItem title="Right to rectification (Art. 16)">
                  Correct inaccurate or incomplete personal data.
                </LegalListItem>
                <LegalListItem title="Right to erasure (Art. 17)">
                  Request deletion of your personal data where no overriding
                  legitimate interest or legal obligation applies.
                </LegalListItem>
                <LegalListItem title="Right to restriction (Art. 18)">
                  Request that we limit processing of your data in certain
                  circumstances.
                </LegalListItem>
                <LegalListItem title="Right to data portability (Art. 20)">
                  Receive your data in a structured, machine-readable format.
                </LegalListItem>
                <LegalListItem title="Right to object (Art. 21)">
                  Object to processing based on legitimate interests, including
                  direct marketing.
                </LegalListItem>
                <LegalListItem title="Right to lodge a complaint">
                  You may lodge a complaint with the Dutch data protection
                  authority: Autoriteit Persoonsgegevens (autoriteitpersoonsgegevens.nl).
                </LegalListItem>
              </ul>
            </LegalSection>

            <LegalSection title="8. Cookies">
              <p>
                We use cookies and similar technologies to operate and improve
                the Service. You can control non-essential cookies via your
                browser settings.
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                <LegalListItem title="Essential cookies">
                  Required for authentication, session management, and
                  security. Cannot be disabled.
                </LegalListItem>
                <LegalListItem title="Analytics cookies">
                  Used to understand usage patterns. Anonymised and
                  aggregated. Opt-out via browser settings.
                </LegalListItem>
                <LegalListItem title="Preference cookies">
                  Store your settings and preferences to improve your
                  experience.
                </LegalListItem>
              </ul>
            </LegalSection>

            <LegalSection title="9. Security">
              <p>
                We implement appropriate technical and organisational measures
                to protect your personal data against unauthorised access,
                disclosure, alteration, or destruction. These include
                encryption in transit (TLS), encrypted storage of credentials,
                access controls, and regular security reviews.
              </p>
              <p className="mt-4">
                No method of transmission over the Internet is completely
                secure. In the event of a personal data breach, we will notify
                affected users and the Autoriteit Persoonsgegevens within the
                timeframes required by GDPR.
              </p>
            </LegalSection>

            <LegalSection title="10. International transfers">
              <p>
                Some of our service providers are based outside the EEA (for
                example, Anthropic in the United States). Where we transfer
                data internationally, we do so under standard contractual
                clauses (SCCs) approved by the European Commission or another
                adequacy mechanism under Chapter V GDPR.
              </p>
            </LegalSection>

            <LegalSection title="11. Changes to this policy">
              <p>
                We may update this Privacy Policy from time to time. Material
                changes will be communicated by email or a prominent notice on
                the website at least 30 days before taking effect. Continued
                use of the Service after the effective date constitutes
                acceptance of the updated policy.
              </p>
            </LegalSection>

            <LegalSection title="12. Contact">
              <p>
                For questions, requests, or concerns about this Privacy Policy
                or how we handle your data:
              </p>
              <div className="mt-4 rounded-lg border border-border bg-bg-elevated p-5 flex flex-col gap-1.5">
                <p className="font-medium text-fg">{COMPANY_NAME}</p>
                <p className="text-sm text-fg-secondary">{COMPANY_ADDRESS}</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-fg underline underline-offset-4 hover:text-fg-secondary transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
            </LegalSection>

          </div>
        </Container>
      </section>
    </main>
  );
}

function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-medium tracking-tight text-fg">{title}</h2>
        <div className="flex flex-col gap-3 text-fg-secondary leading-relaxed [&_p]:text-fg-secondary">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

function LegalListItem({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex flex-col gap-0.5">
      <span className="text-sm font-medium text-fg">{title}</span>
      <span className="text-sm text-fg-secondary">{children}</span>
    </li>
  );
}
