# SEO Audit Checklist

Run this checklist top-to-bottom on the live site (or staging that mirrors prod). Fix in priority order: **P0** items block ranking and must be addressed first; **P1** items are significant lift; **P2** items are polish that compounds over time.

For each finding, capture:
- The current state (with evidence — URL, screenshot, response code)
- The required state
- The priority band
- The estimated effort

A good audit produces a prioritized fix list, not a pile of "issues found."

---

## P0 — Blockers

These are deal-breakers. If any are wrong, ranking effort is wasted.

### Indexability

- [ ] `https://domain.com/robots.txt` returns 200 and does not block production
- [ ] No `noindex` meta tag on production pages that should be indexed
- [ ] No `Disallow: /` in production robots.txt
- [ ] Production hostname (e.g. `elvq.com`) is the only one indexed — preview URLs (`*.vercel.app`) return `noindex` or are blocked
- [ ] HTTPS works on every page — no mixed content, no expired cert, no insecure subresources
- [ ] Canonical hostname is consistent: pick `www` or non-`www`, redirect the other with 301
- [ ] Trailing-slash convention is consistent across internal links, sitemap, redirects, canonical tags

### Crawlability

- [ ] `sitemap.xml` returns 200, parses as valid XML, and lists all indexable URLs
- [ ] Sitemap is referenced in `robots.txt` via `Sitemap:` directive
- [ ] Sitemap is submitted in Google Search Console
- [ ] No critical pages are orphaned (zero internal links pointing to them)
- [ ] CSS, JS, and images are crawlable (not blocked in robots.txt)
- [ ] Server returns 200 for all sitemap URLs (no soft 404s, no redirects from sitemap entries)

### Mobile

- [ ] Site works on mobile viewport (320–414px width) without horizontal scroll
- [ ] Tap targets ≥48×48px with ≥8px spacing
- [ ] Body text ≥16px
- [ ] No interstitials that block content on mobile (cookie modal that covers >50% of screen, intrusive popups)
- [ ] Mobile-Friendly Test passes: https://search.google.com/test/mobile-friendly

### Search Console health

- [ ] Domain verified in Google Search Console
- [ ] Coverage report shows expected indexed page count, no surprise errors
- [ ] No manual actions
- [ ] No security issues

---

## P1 — Significant lift

These won't prevent ranking, but addressing them measurably moves the needle.

### Per-page metadata

- [ ] Every indexable page has a unique `<title>` tag, 50–60 chars, with primary keyword
- [ ] Every indexable page has a unique meta description, 140–160 chars, written for clicks
- [ ] No two pages share the same title or description (duplicate meta = signal you don't differentiate)
- [ ] Self-referencing canonical on every page
- [ ] H1 exists on every page (exactly one), reasonably matches the title
- [ ] H2/H3 hierarchy is logical, no skipped levels

### Structured data

- [ ] `Organization` schema on the homepage with `name`, `logo`, `url`, `sameAs` (all official social profiles)
- [ ] `WebSite` schema on the homepage, optionally with `potentialAction` for site search
- [ ] `BreadcrumbList` schema on every non-homepage
- [ ] Page-type schema where applicable (`Article` for blog, `Product`/`SoftwareApplication` for product, `FAQPage` for FAQ, `Service` for service offerings)
- [ ] All JSON-LD validates at https://search.google.com/test/rich-results without errors
- [ ] No spammy structured data: no aggregateRating without real ratings shown, no FAQ markup for hidden Q&A

### Brand in SERP assets

- [ ] Square logo PNG ≥512×512 with breathing room, returns 200, referenced in Organization JSON-LD `logo`
- [ ] Favicon set: `favicon.ico`, `icon-192.png`, `icon-512.png`, `apple-icon.png`. All return 200
- [ ] Web manifest exists with `name`, `short_name`, `icons`, `theme_color`, `background_color`
- [ ] OG image exists at 1200×630, branded, unique to homepage
- [ ] Per-route OG images for top pages (about, platform, pricing, key blog posts)
- [ ] Twitter card type set to `summary_large_image` on pages with OG images
- [ ] All social profiles in `Organization.sameAs` are active and consistent (same name, same logo)
- [ ] OG preview tested in https://www.opengraph.xyz/ — no errors

### Core Web Vitals

- [ ] LCP ≤2.5s on homepage (mobile and desktop)
- [ ] INP ≤200ms on homepage (mobile)
- [ ] CLS ≤0.1 on homepage
- [ ] Same metrics in green on top 3 deeper pages

### Content depth

- [ ] Every priority query has a dedicated page targeting it
- [ ] No two pages cannibalize the same query
- [ ] Pillar pages are 1500+ words, structured, comprehensive
- [ ] Cluster pages link to the pillar with descriptive anchor text
- [ ] Articles have author byline, published date, modified date — and matching JSON-LD
- [ ] No thin pages (<300 words) in the index unless they're navigational

---

## P2 — Polish

These compound over time. Fix them once the P0/P1 items are clean.

### On-page detail

- [ ] All images have descriptive `alt` text (not "image", not empty for content images)
- [ ] All images use modern format (AVIF/WebP) via `next/image` or equivalent
- [ ] All images have explicit width/height (no CLS)
- [ ] Hero image is preloaded with `fetchpriority="high"`
- [ ] Internal link anchor text is descriptive — never "click here", "learn more"
- [ ] External links to authoritative sources where citations are warranted
- [ ] No broken internal links (run a crawler — Screaming Frog, Sitebulb, or `lychee`)
- [ ] No broken external links

### Performance

- [ ] Initial JS payload <150KB compressed
- [ ] Initial CSS <50KB compressed
- [ ] Fonts loaded via `next/font` or `font-display: swap` with preconnect
- [ ] No render-blocking resources
- [ ] Third-party scripts (analytics, intercom, etc.) deferred until after interactive
- [ ] HTTP/2 or HTTP/3 enabled
- [ ] Compression (gzip/brotli) enabled on text assets
- [ ] Long cache lifetimes on static assets, with proper invalidation

### Security & trust

- [ ] HSTS header set
- [ ] CSP header set (or at least `X-Content-Type-Options: nosniff`)
- [ ] Privacy policy, terms, contact pages exist and are linked from footer
- [ ] About page has real founder/team info, not placeholder copy
- [ ] No "Lorem ipsum" anywhere in production
- [ ] 404 page is helpful (suggests content, has search, has nav)

### Localization (if multi-locale)

- [ ] Every locale variant has its own canonical URL
- [ ] `hreflang` tags on every locale variant, pointing to all locales (bidirectional) plus `x-default`
- [ ] Translated metadata (titles, descriptions, OG content) per locale — not auto-translated
- [ ] Translated structured data fields per locale
- [ ] No mixed-language content on a single page

### Monitoring

- [ ] Search Console connected to GA4
- [ ] Real-user monitoring for Core Web Vitals (web-vitals + analytics endpoint)
- [ ] Lighthouse CI in the build pipeline catching regressions
- [ ] Bundle size budget enforced in CI
- [ ] Email alerts on Search Console coverage issues, CWV drops
- [ ] Quarterly content refresh schedule defined

---

## Audit script — quick pulse check

For a fast first pass, run these commands or checks:

```bash
# Check robots.txt
curl -sI https://elvq.com/robots.txt

# Check sitemap.xml
curl -sI https://elvq.com/sitemap.xml

# Pull homepage HTML and inspect
curl -s https://elvq.com | grep -E '<title>|<meta name="description"|<link rel="canonical"|application/ld\+json'

# Check redirect chain
curl -sIL https://elvq.com/ | grep -E '^HTTP|^Location'
```

Plus these in browser DevTools:

- View source on homepage → search for `application/ld+json` → confirm Organization and WebSite present
- Lighthouse audit (Mobile, Performance + SEO + Best Practices) → record scores
- `site:elvq.com` in Google → confirm expected pages indexed, no surprises (preview deployment URLs, dev branches, etc.)

---

## Reporting template

After auditing, present results to the user as:

```
SEO AUDIT — [domain]

Overall: [Healthy / Needs work / Critical]
Indexed pages: [N] (expected: [M])

P0 — Blockers ([N] found)
1. [Issue] — [evidence] — [fix]
2. ...

P1 — Significant lift ([N] found)
1. [Issue] — [evidence] — [fix]
2. ...

P2 — Polish ([N] found)
- [Issue summary]
- ...

Recommended order: [explain why fixing in this order]
Estimated effort: [hours, by priority band]
```

Honest reporting includes "we're already good at X" — not just a list of complaints. The user needs to see the full picture to prioritize.
