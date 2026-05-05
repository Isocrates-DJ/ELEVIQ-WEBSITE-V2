import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { SocialLinks } from "@/components/ui/social-icons";
import { getLocale } from "@/lib/locale";
import { t } from "@/lib/i18n";

export async function Footer() {
  const locale = await getLocale();
  const tr = t(locale);

  const footerLinks = {
    [tr.footer.product]: [
      { label: tr.nav.platform, href: "/platform" },
      { label: "Agents", href: "/platform#agents" },
      { label: tr.nav.pricing, href: "/pricing" },
      { label: tr.nav.roadmap, href: "/roadmap" },
    ],
    [tr.footer.company]: [
      { label: tr.footer.links.about, href: "/about" },
      { label: tr.footer.links.agency, href: "/agency" },
      { label: tr.footer.links.insights, href: "/insights" },
      { label: tr.footer.links.contact, href: "/contact" },
      { label: tr.footer.links.privacy, href: "/privacy" },
      { label: tr.footer.links.terms, href: "/terms" },
    ],
  };

  return (
    <footer className="border-t border-border bg-bg">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-[1fr_auto_auto] md:gap-24 md:py-20">
          {/* Brand */}
          <div className="max-w-xs">
            <div className="flex items-center gap-3">
              <Link href="/" className="inline-block shrink-0 transition-opacity hover:opacity-80">
                <Image
                  src="/logo-icon.png"
                  alt="ELVQ logo"
                  width={28}
                  height={28}
                  className="h-7 w-auto"
                />
              </Link>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-fg-subtle">
                {tr.footer.tagline}
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              {tr.footer.description}
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">
                {group}
              </p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-muted transition-colors duration-200 hover:text-fg-secondary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-border py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-fg-subtle">
            © {new Date().getFullYear()} ELVQ. {tr.footer.copyright}
          </p>
          <SocialLinks />
        </div>
      </Container>
    </footer>
  );
}
