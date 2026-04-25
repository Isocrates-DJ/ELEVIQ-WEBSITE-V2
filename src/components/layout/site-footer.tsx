import Link from "next/link";
import { Logo } from "@/components/brand/logo";

const PLATFORM_LINKS = [
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Log in", href: "/login" },
  { label: "Start free", href: "/signup" },
] as const;

const COMPANY_LINKS = [
  { label: "Agency", href: "/agency" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-wide px-6 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-3 md:gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-[18rem] text-sm text-fg-muted">
              Smart Systems. Real Impact.
            </p>
          </div>

          <FooterColumn title="Platform" links={PLATFORM_LINKS} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-fg-muted md:flex-row md:items-center">
          <p className="font-mono">© {year} Eleviq. All rights reserved.</p>
          <p className="font-mono">Made for founders who think long.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
        {title}
      </p>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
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
    </div>
  );
}
