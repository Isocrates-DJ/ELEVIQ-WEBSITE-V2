import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar1 } from "@/components/ui/navbar-1";
import { Footer } from "@/components/layout/footer";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getLocale } from "@/lib/locale";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://elvq.com"),
  title: {
    default: "ELVQ — Smart Systems. Real Impact.",
    template: "%s · ELVQ",
  },
  description:
    "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  applicationName: "ELVQ",
  authors: [{ name: "ELVQ" }],
  openGraph: {
    type: "website",
    siteName: "ELVQ",
    title: "ELVQ — Smart Systems. Real Impact.",
    description:
      "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELVQ — Smart Systems. Real Impact.",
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <LocaleProvider locale={locale}>
          <AnimatedBackground />
          <AnnouncementBar />
          <Navbar1 />
          <div className="flex-1">{children}</div>
          <Footer />
        </LocaleProvider>
      </body>
    </html>
  );
}
