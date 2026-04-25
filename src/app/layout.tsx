import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteNav } from "@/components/layout/site-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://eleviq.com"),
  title: {
    default: "Eleviq — Smart Systems. Real Impact.",
    template: "%s · Eleviq",
  },
  description:
    "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  applicationName: "Eleviq",
  authors: [{ name: "Eleviq" }],
  openGraph: {
    type: "website",
    siteName: "Eleviq",
    title: "Eleviq — Smart Systems. Real Impact.",
    description:
      "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eleviq — Smart Systems. Real Impact.",
    description:
      "The only AI workspace that remembers your business.",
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
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
