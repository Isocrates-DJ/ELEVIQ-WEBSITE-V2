import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://eleviq.com"),
  title: {
    default: "Eleviq — Context-aware AI agents for your business",
    template: "%s · Eleviq",
  },
  description:
    "Eleviq builds AI agents that read your business context before every answer — sharper in month six than in month one. Currently in private build; join the waitlist for early access.",
  applicationName: "Eleviq",
  authors: [{ name: "Eleviq" }],
  keywords: [
    "AI agents",
    "business AI",
    "context-aware AI",
    "AI workspace",
    "Eleviq",
  ],
  openGraph: {
    type: "website",
    siteName: "Eleviq",
    title: "Eleviq — Context-aware AI agents for your business",
    description:
      "AI agents that read your business context before every answer. Currently in private build; join the waitlist for early access.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eleviq — Context-aware AI agents for your business",
    description:
      "AI agents that read your business context before every answer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="skip-link rounded-md bg-accent px-3 py-2 text-sm font-medium text-bg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1 pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
