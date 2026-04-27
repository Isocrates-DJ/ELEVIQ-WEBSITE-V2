import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section size="hero">
      <Container size="prose">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-6 text-balance text-5xl font-medium tracking-tighter md:text-6xl">
          That page doesn&rsquo;t exist.
        </h1>
        <p className="mt-5 max-w-md text-pretty text-lg text-fg-secondary">
          You followed a link that&rsquo;s gone, or the URL is slightly off.
          Pick a place to go from here.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" size="lg" variant="secondary">
            Contact us
          </Button>
          <Link
            href="/waitlist"
            className="text-sm text-fg-secondary underline decoration-border-strong underline-offset-4 transition-colors duration-200 hover:text-fg hover:decoration-accent"
          >
            Or join the waitlist
          </Link>
        </div>
      </Container>
    </Section>
  );
}
