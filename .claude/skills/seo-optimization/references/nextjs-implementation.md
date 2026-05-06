# Next.js App Router — SEO Implementation

Concrete, copy-ready patterns for Next.js 14+ App Router. The Metadata API, file-based conventions for sitemap/robots/manifest, and dynamic OG image generation all live in the `app/` directory.

## Table of contents

1. Root metadata in `app/layout.tsx`
2. Per-page metadata via `generateMetadata`
3. `app/sitemap.ts`
4. `app/robots.ts`
5. `app/manifest.ts`
6. Favicons and icon convention files
7. Dynamic OG images via `opengraph-image.tsx`
8. JSON-LD as a React component
9. Canonical URLs and locale handling
10. Verification snippets (Google Search Console, Bing)

## 1. Root metadata in `app/layout.tsx`

The root layout sets fallback metadata that pages inherit. Use `metadataBase` so relative OG image paths resolve correctly.

```tsx
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://elvq.com"),
  title: {
    default: "ELVQ — AI workspace for SMEs and consultants",
    template: "%s · ELVQ",
  },
  description:
    "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  applicationName: "ELVQ",
  authors: [{ name: "ELVQ", url: "https://elvq.com" }],
  creator: "ELVQ",
  publisher: "ELVQ",
  keywords: [
    "AI workspace",
    "AI for SMEs",
    "specialist AI agents",
    "cross-agent memory",
    "AI for consultants",
    "Dutch AI agency",
  ],
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en",
      "nl-NL": "/nl",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "website",
    siteName: "ELVQ",
    title: "ELVQ — AI workspace for SMEs and consultants",
    description:
      "Specialist AI agents that remember your business. Built for Dutch SMEs and consultants who need depth, not chat.",
    url: "https://elvq.com",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ELVQ — Smart Systems. Real Impact.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@eleviq",
    creator: "@eleviq",
    title: "ELVQ — AI workspace for SMEs and consultants",
    description:
      "Specialist AI agents that remember your business.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "GSC_VERIFICATION_TOKEN_HERE",
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "any", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0B" },
  ],
  width: "device-width",
  initialScale: 1,
};
```

The `title.template` pattern means each page only needs to specify its own title segment; Next.js fills in the suffix.

## 2. Per-page metadata via `generateMetadata`

Every indexable page needs unique title + description. For dynamic pages, use `generateMetadata`.

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI workspace for consultants",
  description:
    "Cross-agent memory that reads your client work before every answer. Built for solo consultants and small studios billing €5–25k/mo.",
  alternates: { canonical: "/platform" },
  openGraph: {
    title: "AI workspace for consultants · ELVQ",
    description:
      "Cross-agent memory that reads your client work before every answer.",
    url: "https://elvq.com/platform",
    images: [{ url: "/platform/opengraph-image", width: 1200, height: 630 }],
  },
};

export default function PlatformPage() { /* ... */ }
```

For dynamic routes (`/insights/[slug]`):

```tsx
import type { Metadata } from "next";
import { getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `https://elvq.com/insights/${slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [post.coverImage ?? "/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage ?? "/opengraph-image"],
    },
  };
}
```

If a page should not be indexed (legal staging pages, search results, thank-you pages), set:

```ts
robots: { index: false, follow: true }
```

## 3. `app/sitemap.ts`

A code-generated sitemap is more accurate than a static one because it derives from the same routing source as the site itself.

```ts
import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const BASE_URL = "https://elvq.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/platform`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/agency`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/pricing`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE_URL}/roadmap`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/insights`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
  ];

  const posts = await getAllPosts();
  const insightRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/insights/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...insightRoutes];
}
```

For multi-locale, include each locale as a separate entry with `alternates.languages`:

```ts
{
  url: `${BASE_URL}/en/platform`,
  lastModified: new Date(),
  alternates: {
    languages: {
      en: `${BASE_URL}/en/platform`,
      nl: `${BASE_URL}/nl/platform`,
    },
  },
}
```

If the site grows past ~50,000 URLs, split into multiple sitemaps and create a sitemap index. Until then, one file is fine.

## 4. `app/robots.ts`

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.VERCEL_ENV === "production";

  if (!isProd) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/_next/", "/private/"],
      },
    ],
    sitemap: "https://elvq.com/sitemap.xml",
    host: "https://elvq.com",
  };
}
```

The environment guard prevents preview deployments from being indexed by Google. This matters — duplicated content from `*.vercel.app` URLs has tanked launches.

## 5. `app/manifest.ts`

Required for PWA installability and used by Android/Chrome for theme color and icons.

```ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ELVQ — Smart Systems. Real Impact.",
    short_name: "ELVQ",
    description:
      "The only AI workspace that remembers your business.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#0A0A0B",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
```

## 6. Favicons and icon files

Next.js's file-based icon convention: drop these in the `app/` directory and Next handles the `<link>` tags automatically.

- `app/favicon.ico` — 32×32, ICO format. Legacy fallback.
- `app/icon.png` — 512×512 PNG. Modern browsers.
- `app/apple-icon.png` — 180×180 PNG. iOS home screen.

If you want sizes beyond these defaults, name them `app/icon-192.png`, `app/icon-512.png`, etc., and Next exposes each automatically. Or define them in the `metadata.icons` field as shown above.

For best results in Google search results next to your site name:

- Square aspect ratio
- ≥48×48 (Google's stated minimum), but ≥192×192 in practice
- Solid recognizable mark — not a screenshot or photo
- Around 10% padding around the mark so cropping doesn't clip it
- High contrast against both light and dark backgrounds (Google may invert)

Generate the full set from one master SVG with [realfavicongenerator.net](https://realfavicongenerator.net/) or `pwa-asset-generator`.

## 7. Dynamic OG images

Generated at build/request time, branded, and unique per page. Place at `app/opengraph-image.tsx` for the homepage, or `app/[route]/opengraph-image.tsx` for specific routes.

```tsx
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ELVQ — Smart Systems. Real Impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "linear-gradient(135deg, #0A0A0B 0%, #18181B 100%)",
          color: "#FAFAFA",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#E8A33D",
            }}
          />
          <div style={{ fontSize: 36, fontWeight: 600, letterSpacing: -0.5 }}>
            ELVQ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 84,
              fontWeight: 600,
              letterSpacing: -2,
              lineHeight: 1.05,
              maxWidth: 900,
            }}
          >
            Smart Systems. Real Impact.
          </div>
          <div style={{ fontSize: 28, opacity: 0.7, maxWidth: 900 }}>
            The only AI workspace that remembers your business.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
```

For dynamic per-post OG images:

```tsx
// app/insights/[slug]/opengraph-image.tsx
import { ImageResponse } from "next/og";
import { getPost } from "@/lib/posts";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  return new ImageResponse(
    (
      <div style={{ /* same brand container */ }}>
        <div style={{ fontSize: 36, opacity: 0.6 }}>ELVQ — Insights</div>
        <div style={{ fontSize: 76, fontWeight: 600, lineHeight: 1.1 }}>
          {post.title}
        </div>
      </div>
    ),
    { ...size }
  );
}
```

After deploy, preview at:

- `https://elvq.com/opengraph-image` — direct URL
- LinkedIn Post Inspector
- https://www.opengraph.xyz/url/...

## 8. JSON-LD as a React component

Render JSON-LD as a server component. Inline in `<head>` is unnecessary — Google reads JSON-LD anywhere on the page.

```tsx
// src/components/seo/json-ld.tsx
import "server-only";

type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

Use it on the homepage:

```tsx
// src/app/page.tsx
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schemas";

export default function HomePage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [organizationSchema, websiteSchema],
      }} />
      <main>{/* ... */}</main>
    </>
  );
}
```

Centralize the schema objects in `src/lib/schemas.ts` so the same `Organization` is referenced everywhere via `@id`.

```ts
// src/lib/schemas.ts
export const SITE_URL = "https://elvq.com";

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "ELVQ",
  alternateName: "Eleviq",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#logo`,
    url: `${SITE_URL}/logo.png`,
    width: 512,
    height: 512,
    caption: "ELVQ",
  },
  description:
    "The only AI workspace that remembers your business.",
  sameAs: [
    "https://www.linkedin.com/company/eleviq",
    "https://x.com/eleviq",
  ],
} as const;

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "ELVQ",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: ["en", "nl"],
} as const;

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
```

## 9. Canonical URLs

Every indexable page sets a self-canonical via `metadata.alternates.canonical`. Reasons it matters:

- Prevents duplicate-content penalties when the same page is reachable via `/`, `?utm_source=...`, or `index.html`.
- Tells Google which URL variant is the "official" one to show in search results.
- Critical for paginated, faceted, or filtered list pages.

For dynamic pages:

```tsx
alternates: { canonical: `/insights/${slug}` }
```

`metadataBase` in the root layout makes relative paths resolve to the absolute URL. Don't hardcode `https://elvq.com/insights/...` everywhere.

## 10. Search Console verification

Add the verification meta tag to root metadata:

```ts
verification: {
  google: "GSC_VERIFICATION_TOKEN",
  other: { "msvalidate.01": "BING_TOKEN" },
}
```

Or upload the verification HTML file to `public/`. Either works.

After verification:

1. Submit sitemap (`https://elvq.com/sitemap.xml`).
2. Use URL Inspection on key pages and request indexing.
3. Set up email alerts for coverage and CWV regressions.
4. Connect Search Console to GA4 for query-level data.

## Common Next.js gotchas

- **Hydration errors leaking into `<head>`** — if you render JSON-LD in a client component with dynamic content, it can mismatch. Render in server components.
- **`metadataBase` missing** — relative OG image paths will be ignored, OG previews will silently break.
- **`generateMetadata` in a client component** — the metadata API is server-only. The page can be `"use client"`, but a server-component wrapper page (or `layout.tsx`) must export `metadata` / `generateMetadata`.
- **Caching on `app/sitemap.ts`** — by default it's static. If post lists change frequently, add `export const revalidate = 3600;` or use ISR triggers.
- **Preview environments indexed** — always gate `robots.ts` on `VERCEL_ENV === "production"` (or equivalent). Otherwise `*.vercel.app` URLs end up in Google.
- **OG image paths** — once `metadataBase` is set, you write `/opengraph-image` not `https://elvq.com/opengraph-image`. Don't double-prefix.
