import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/ui/logo";

const FOOTER_LINKS = [
  { href: "/contact", label: "Contact" },
  { href: "/waitlist", label: "Waitlist" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-inset">
      <Container>
        <div className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-10">
          <div className="flex flex-col gap-3">
            <Logo />
            <p className="max-w-xs text-sm text-fg-muted">
              Context-aware AI agents that learn how your business actually
              operates.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-fg-secondary transition-colors duration-200 hover:text-fg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-xs text-fg-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Eleviq. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.18em]">
            Building in public · Rotterdam
          </p>
        </div>
      </Container>
    </footer>
  );
}
