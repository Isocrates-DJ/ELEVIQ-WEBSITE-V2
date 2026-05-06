# Technical SEO

The infrastructure layer. None of it ships visible UI, but every line affects whether Google can crawl, index, and rank the site at all.

## Crawl & index hygiene

### Canonical URLs

Every indexable page declares one canonical URL — the version Google should treat as authoritative.

Why it matters: identical or near-identical content reachable from multiple URLs (with/without trailing slash, with/without `www`, with UTM params, with query strings, paginated views) creates "duplicate content" — Google picks one and may pick wrong, splitting ranking signal across both.

Rules:

- Pick **one** canonical hostname (`https://elvq.com` *or* `https://www.elvq.com`, not both). Redirect the other with 301.
- Pick **one** trailing-slash convention. Use it everywhere — internal links, sitemap, schemas, redirects.
- Self-canonical on every page: the page's own URL.
- Cross-canonical only when consolidating: a paginated page's canonical points to its own paginated URL (not the unpaginated landing). A printer-friendly version's canonical points to the regular version.
- Filter and search URLs typically should be `noindex, follow` — not canonicalized to the parent — to avoid the "filter explosion" wasting crawl budget.

In Next.js: set via `metadata.alternates.canonical` on every page. See [nextjs-implementation.md](nextjs-implementation.md).

### Robots.txt

Lives at the domain root. Two jobs:

1. Tell crawlers what they may and may not crawl.
2. Point crawlers at the sitemap.

```
User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /_next/
Disallow: /private/

Sitemap: https://elvq.com/sitemap.xml
Host: https://elvq.com
```

Critical points:

- `Disallow` blocks **crawling**, not indexing. A page disallowed in robots.txt can still appear in search results (as a URL with no description) if it has external links pointing to it. To prevent indexing, use a `noindex` meta tag, not robots.txt.
- Don't disallow CSS, JS, or images. Google needs to render the page to evaluate it. Blocking them tanks rankings.
- Staging and preview deployments should `Disallow: /`. The Next.js pattern in [nextjs-implementation.md](nextjs-implementation.md) handles this via env detection.

### Sitemap.xml

A list of every URL the site wants indexed, with metadata about freshness and importance.

Includes:

- `<loc>` — full URL
- `<lastmod>` — last meaningful content change
- `<changefreq>` — hint about update cadence (Google largely ignores)
- `<priority>` — relative priority within the site (Google largely ignores)
- `<xhtml:link rel="alternate" hreflang="...">` — for multi-locale sites

Excludes:

- Pages with `noindex`
- 404s, 301s, soft 404s
- Duplicate URLs (canonicalize first)
- Login/account pages, search results, filter combinations
- Any URL that returns non-200

Limits: 50,000 URLs *or* 50MB uncompressed per sitemap file. Past either limit, split into multiple sitemaps and create a sitemap index.

Submit in Google Search Console and Bing Webmaster Tools after every significant publish.

### Hreflang for multi-locale

Tells Google which page to serve users in which language/region. Without it, the wrong-language page may rank for non-target users, causing high bounce.

Three implementation methods:

1. **HTML `<link>` tags in head** — simplest, works for any site
2. **HTTP headers** — for non-HTML files (PDFs)
3. **Sitemap alternates** — best for sites with hundreds of locale-specific pages

HTML pattern (Next.js handles this automatically when you set `metadata.alternates.languages`):

```html
<link rel="alternate" hreflang="en-US" href="https://elvq.com/en/platform" />
<link rel="alternate" hreflang="nl-NL" href="https://elvq.com/nl/platform" />
<link rel="alternate" hreflang="x-default" href="https://elvq.com/en/platform" />
```

Rules:

- Every locale variant must list every locale variant — including itself. Bidirectional.
- `x-default` is the fallback for users in unmatched locales. Required.
- Use `language-REGION` codes (`en-US`, `en-GB`, `nl-NL`) when you actually serve different content per region. Otherwise `language` alone (`en`, `nl`) is enough.
- The URLs must return 200. Broken hreflang URLs are a common silent bug.

### Redirects

Use 301 (Permanent) for:

- Old URL → new URL after a slug change
- HTTP → HTTPS
- `www` → non-`www` (or vice versa)
- Trailing-slash normalization

Use 302 (Temporary) for:

- A/B tests
- Geo redirects (don't redirect Googlebot based on geo — it's typically in the US, you'll lose your local pages from the index)
- Maintenance pages

Anti-patterns:

- Redirect chains (`/a` → `/b` → `/c`). Each hop loses signal. Always redirect to the final destination.
- Redirecting deleted pages to homepage by default. Better: 410 Gone for genuinely-deleted, or 301 to the most relevant alternative page.
- Redirecting on canonical mismatch instead of fixing the canonical.

## Core Web Vitals

Google's measured user-experience signals. Three metrics, ranked from most to least manipulable:

### LCP — Largest Contentful Paint (target: ≤2.5s)

How long until the largest element (usually hero image or hero text) finishes rendering. The most important CWV.

Common fixes:

1. **Eliminate render-blocking resources** — defer non-critical CSS and JS, inline critical CSS for above-the-fold.
2. **Preload the LCP element** — `<link rel="preload" as="image" href="/hero.webp" fetchpriority="high">` for the hero image.
3. **Optimize fonts** — use `next/font` (preloads, no FOUT, no CLS), or `font-display: swap` with preconnect to font CDN.
4. **Image optimization** — `next/image` with proper `sizes` and `priority` on the hero. AVIF or WebP, never raw JPEG/PNG.
5. **Server response time** — TTFB ≤600ms. Edge rendering, caching, no slow database queries on the critical path.
6. **Cut the JavaScript** — every JS framework you load delays LCP. Audit bundle, remove unused dependencies, defer analytics until after interactive.

### INP — Interaction to Next Paint (target: ≤200ms)

How responsive the page feels to clicks, taps, key presses. Replaced FID in March 2024.

Common fixes:

1. **Break up long tasks** — anything >50ms blocking the main thread hurts INP. Split with `setTimeout`, `requestIdleCallback`, or React's `useTransition`.
2. **Reduce JavaScript execution time** — code-split, lazy-load below-fold components.
3. **Avoid heavy effects on click** — debounce, throttle, virtualize.
4. **Server components and partial hydration** — Next.js 14+ ships much less client JS by default. Keep components server-rendered unless they need interactivity.

### CLS — Cumulative Layout Shift (target: ≤0.1)

How much the layout jumps around as the page loads.

Common fixes:

1. **Always set width and height on images and iframes**. Even with `next/image`, set `sizes` correctly.
2. **Reserve space for ads and embeds** — fixed `min-height` on the container.
3. **Don't insert content above existing content** — banners, cookie modals at the top of the page after load are CLS culprits. Render at the top from the start, or position absolutely.
4. **Use `font-display: optional`** for fonts that cause layout shifts on load. Or use `next/font` which handles this.

### Measuring

- **Field data** (real users): Search Console > Core Web Vitals report. PageSpeed Insights field section. Chrome UX Report.
- **Lab data** (synthetic): Lighthouse, WebPageTest. Useful for debugging specific issues but doesn't directly affect rankings.
- **Real-user monitoring**: `web-vitals` library + your analytics. Catches regressions before Search Console does.

```ts
// app/web-vitals.tsx (client component, mount in layout)
"use client";
import { useReportWebVitals } from "next/web-vitals";

export function WebVitals() {
  useReportWebVitals((metric) => {
    fetch("/api/vitals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(metric),
      keepalive: true,
    });
  });
  return null;
}
```

CWV affects ranking modestly but consistently. The bigger lift is the user-experience improvement itself — better CWV correlates with lower bounce, higher engagement, and indirectly stronger ranking signals.

## Image SEO

Images contribute to ranking through:

- The image search index (separate ranking system, can drive traffic)
- Page-level relevance signals (alt text, filename, surrounding context)
- Page performance (poorly optimized images tank LCP)

Best practices:

- **Filenames are descriptive**: `cross-agent-memory-diagram.webp` not `IMG_3047.png`.
- **Alt text describes the image** for accessibility *and* search. Not "image of a chart" — describe what the chart shows. Don't keyword stuff.
- **Modern formats**: AVIF > WebP > JPEG. Next.js's `next/image` handles this automatically.
- **Responsive sizes**: serve the right resolution per viewport. Saves bandwidth, improves LCP.
- **Lazy-load below-the-fold**: `loading="lazy"` (default in `next/image`).
- **Captions when meaningful** — Google reads them as relevance signals stronger than alt text.

## HTTPS, security headers, and trust signals

- **HTTPS is required**. HTTP sites are deindexed. Modern hosts give it free.
- **HSTS header**: forces HTTPS, signals to browsers and crawlers that the site is committed.
- **Security headers** (CSP, X-Content-Type-Options, X-Frame-Options) — minor signals, but absence can cause Search Console warnings on some queries.
- **No mixed content** — HTTPS page loading HTTP resources breaks the lock icon, which Google notices.

## Mobile-first indexing

Google's primary index is the mobile version of the page. If the mobile version is missing content the desktop has, that content effectively doesn't exist for SEO.

Verify:

- Same content on mobile as desktop (no truncation, no hidden text).
- Same structured data on both.
- Same metadata on both.
- Mobile usability — tap targets ≥48px, no horizontal scroll, font size ≥16px.

Test in Search Console > URL Inspection > "View tested page" > Mobile.

## Pagination and infinite scroll

Pagination is fine. Infinite scroll without proper handling is a crawl-budget disaster — Google can't reach page 2.

Solutions:

- **Paginated URLs** with discoverable links: `/insights?page=2`. Each page self-canonicals. Internal links between pages must be real `<a href>`, not JS-only.
- **For infinite scroll**, also expose paginated URLs. Render a "next page" link below the fold even if users use infinite scroll.
- Avoid `rel="prev"` / `rel="next"` — Google deprecated these in 2019.

## Site search and faceted navigation

Don't let Google crawl your site search or every faceted-filter combination. It produces millions of low-value URLs that consume crawl budget.

Approach:

- `noindex` on search results pages (`/search?q=...`) and faceted variants (`/products?color=red&size=l`).
- `robots.txt` to disallow if the URL pattern is large.
- For e-commerce specifically, choose a small set of facet combinations to *promote* to canonical landing pages with their own metadata.

## Crawl budget

Most sites don't need to think about crawl budget — Google crawls everything that matters within hours. It only becomes a constraint at very large scale (>10k URLs) or with severe quality issues.

Wasters of crawl budget:

- Infinite faceted URLs
- Soft 404s (200 status with "not found" content)
- Slow pages (every page Google crawls competes with others — slow pages mean fewer total crawls)
- Duplicate content reachable via multiple URLs

Optimizers:

- Fast TTFB
- Clean sitemap with only indexable URLs
- Internal linking that signals priority (more links to important pages)
- Removing noindex pages from sitemap (don't make Google waste crawls confirming they're noindexed)

## Performance budget

Targets for a fast modern marketing site:

| Metric | Target |
|---|---|
| HTML doc | <50KB compressed |
| Total JS | <150KB compressed (initial route) |
| Total CSS | <50KB compressed |
| LCP image | <100KB (mobile), <200KB (desktop) |
| TTFB | <600ms |
| LCP | <2.5s |
| INP | <200ms |
| CLS | <0.1 |

Set these as guardrails in CI (e.g., Lighthouse CI, bundle-analyzer, `next/bundle-analyzer`). Regressions get caught at PR time, not in Search Console six weeks later.
