import type { Metadata } from "next";
import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Reveal } from "@/components/layout/reveal";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms governing your use of the Eleviq platform and services, under Dutch and EU law.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

const LAST_UPDATED = "27 April 2026";
const COMPANY_NAME = "Eleviq BV";
const COMPANY_ADDRESS = "Netherlands";
const CONTACT_EMAIL = "legal@eleviq.nl";

export default function TermsPage() {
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
                Terms of Service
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

            <LegalSection title="1. Acceptance of terms">
              <p>
                By creating an account, joining the waitlist, or using any part
                of the Eleviq Service, you agree to be bound by these Terms of
                Service (&quot;Terms&quot;). If you do not agree to these Terms, do not
                use the Service.
              </p>
              <p>
                These Terms constitute a binding agreement between you
                (&quot;User&quot;, &quot;you&quot;) and {COMPANY_NAME} (&quot;Eleviq&quot;, &quot;we&quot;,
                &quot;our&quot;, &quot;us&quot;), a company incorporated under the laws of the
                Netherlands.
              </p>
              <p>
                Users must be at least 18 years old or have the legal capacity
                to enter into contracts in their jurisdiction. By using the
                Service, you represent that you meet this requirement.
              </p>
            </LegalSection>

            <LegalSection title="2. Description of Service">
              <p>
                Eleviq provides an AI-powered business workspace (&quot;Platform&quot;)
                that includes specialist AI agents (Strategy, Content,
                Marketing, Research, Tech), a BusinessProfile system, a
                Decisions Log, and related features. Eleviq also provides
                agency growth services under separate service agreements
                (&quot;Agency Services&quot;).
              </p>
              <p>
                We reserve the right to modify, suspend, or discontinue any
                part of the Service at any time with reasonable notice, except
                where immediate action is required for legal or security
                reasons.
              </p>
            </LegalSection>

            <LegalSection title="3. Accounts">
              <p>
                You are responsible for maintaining the confidentiality of your
                account credentials and for all activity that occurs under your
                account. You agree to:
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                <BulletItem>Provide accurate, current, and complete information</BulletItem>
                <BulletItem>Notify us immediately of any unauthorised access to your account</BulletItem>
                <BulletItem>Not share your account with others or create accounts for third parties without authorisation</BulletItem>
                <BulletItem>Not create multiple accounts to circumvent usage limits or restrictions</BulletItem>
              </ul>
              <p>
                We reserve the right to suspend or terminate accounts that
                violate these Terms or that we reasonably believe pose a
                security risk.
              </p>
            </LegalSection>

            <LegalSection title="4. Acceptable use">
              <p>
                You agree not to use the Service to:
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                <BulletItem>Violate any applicable law, regulation, or third-party rights</BulletItem>
                <BulletItem>Generate, distribute, or publish content that is unlawful, harmful, defamatory, or fraudulent</BulletItem>
                <BulletItem>Attempt to reverse-engineer, decompile, or extract source code from the Service</BulletItem>
                <BulletItem>Use automated tools to scrape, crawl, or extract data from the Service without authorisation</BulletItem>
                <BulletItem>Circumvent rate limits, access controls, or security features</BulletItem>
                <BulletItem>Use the AI agents to generate content that spreads disinformation or facilitates harm</BulletItem>
                <BulletItem>Resell or commercially exploit the Service without our prior written consent</BulletItem>
              </ul>
              <p>
                We reserve the right to remove content and suspend accounts
                that violate this acceptable use policy without prior notice.
              </p>
            </LegalSection>

            <LegalSection title="5. Subscriptions and payment">
              <p>
                Paid subscriptions are billed monthly or annually in advance as
                specified at the time of purchase. By subscribing, you
                authorise us to charge your payment method on the billing cycle
                you select.
              </p>
              <p>
                Prices are shown in Euros (EUR) inclusive of applicable Dutch
                VAT (BTW) where required. We reserve the right to change
                pricing with 30 days&apos; written notice to existing subscribers.
              </p>
              <p>
                Subscriptions renew automatically unless cancelled before the
                renewal date. Cancellations take effect at the end of the
                current billing period — no partial refunds are issued for the
                remaining period unless required by Dutch consumer law
                (Burgerlijk Wetboek 7:47 e.v.).
              </p>
              <p>
                Payments are processed by Stripe Inc. Your payment information
                is subject to Stripe&apos;s terms and privacy policy.
              </p>
            </LegalSection>

            <LegalSection title="6. Free tier and trial periods">
              <p>
                A free tier is available with limited features as described on
                the pricing page. We reserve the right to modify or discontinue
                the free tier at any time with 30 days&apos; notice to existing
                free users.
              </p>
              <p>
                Trial periods, where offered, convert automatically to paid
                subscriptions at the end of the trial unless cancelled
                beforehand.
              </p>
            </LegalSection>

            <LegalSection title="7. Intellectual property">
              <p>
                Eleviq and its licensors retain all intellectual property rights
                in the Service, including all software, design, trademarks,
                and documentation. These Terms do not grant you any ownership
                rights in the Service.
              </p>
              <p>
                You retain ownership of all content you create, upload, or
                input into the Service (&quot;User Content&quot;), including your
                BusinessProfile data, conversation history, and files. You
                grant Eleviq a limited, non-exclusive licence to process and
                store User Content solely to provide the Service to you.
              </p>
              <p>
                AI-generated outputs produced by the Service using your User
                Content are owned by you, subject to any restrictions imposed
                by the underlying AI provider (Anthropic).
              </p>
            </LegalSection>

            <LegalSection title="8. Confidentiality">
              <p>
                We treat your BusinessProfile, Decisions Log, and conversation
                data as confidential. We will not share this information with
                third parties except as set out in our Privacy Policy or as
                required by law.
              </p>
              <p>
                If you use Eleviq Agency Services, any information you share
                with us as part of that engagement is treated as confidential
                and will not be shared with competitors or disclosed publicly
                without your consent.
              </p>
            </LegalSection>

            <LegalSection title="9. Disclaimers">
              <p>
                The Service is provided &quot;as is&quot; and &quot;as available&quot; without
                warranties of any kind, express or implied, to the maximum
                extent permitted by Dutch law. We do not warrant that the
                Service will be uninterrupted, error-free, or that AI outputs
                will be accurate, complete, or suitable for your specific
                purpose.
              </p>
              <p>
                AI-generated content is not professional advice. It does not
                constitute legal, financial, medical, or other professional
                advice. You are responsible for independently verifying any
                AI output before relying on it for business decisions.
              </p>
            </LegalSection>

            <LegalSection title="10. Limitation of liability">
              <p>
                To the maximum extent permitted by applicable law, Eleviq&apos;s
                total liability to you for any claim arising out of or relating
                to the Service shall not exceed the amount you paid us in the
                12 months preceding the claim.
              </p>
              <p>
                We shall not be liable for any indirect, incidental, special,
                consequential, or punitive damages, including but not limited to
                loss of revenue, loss of data, loss of profits, or business
                interruption, even if we have been advised of the possibility
                of such damages.
              </p>
              <p>
                Nothing in these Terms limits or excludes our liability for
                death or personal injury caused by our negligence, fraud, or
                any other liability that cannot be excluded under Dutch law.
              </p>
            </LegalSection>

            <LegalSection title="11. Indemnification">
              <p>
                You agree to indemnify and hold harmless Eleviq, its officers,
                directors, employees, and agents from any claims, damages, or
                expenses (including reasonable legal fees) arising from your
                use of the Service, your User Content, or your violation of
                these Terms or applicable law.
              </p>
            </LegalSection>

            <LegalSection title="12. Governing law and disputes">
              <p>
                These Terms are governed by and construed in accordance with
                Dutch law (Nederlands recht). The United Nations Convention on
                Contracts for the International Sale of Goods does not apply.
              </p>
              <p>
                Any dispute arising from or relating to these Terms or the
                Service shall be subject to the exclusive jurisdiction of the
                competent courts in the Netherlands, without prejudice to your
                rights as a consumer under applicable EU law.
              </p>
              <p>
                We encourage you to contact us first at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-fg underline underline-offset-4 hover:text-fg-secondary"
                >
                  {CONTACT_EMAIL}
                </a>{" "}
                to resolve any dispute informally before initiating legal
                proceedings.
              </p>
            </LegalSection>

            <LegalSection title="13. Agency Services">
              <p>
                Eleviq Agency retainer services are governed by separate service
                agreements signed with each client. In the event of any
                conflict between those agreements and these Terms, the service
                agreement takes precedence for Agency Services.
              </p>
            </LegalSection>

            <LegalSection title="14. Changes to these Terms">
              <p>
                We may modify these Terms at any time. Material changes will be
                communicated by email and via a notice on the website at least
                30 days before they take effect. Continued use of the Service
                after the effective date constitutes your acceptance of the
                revised Terms.
              </p>
              <p>
                If you do not accept the revised Terms, you must stop using the
                Service and may request account deletion per our Privacy Policy.
              </p>
            </LegalSection>

            <LegalSection title="15. Contact">
              <p>
                For questions about these Terms, contact us:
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

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-sm text-fg-secondary">
      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-muted" />
      {children}
    </li>
  );
}
