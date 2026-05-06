# Structured Data (JSON-LD)

Structured data is how the site tells Google what it is, in a vocabulary Google trusts. Three things it earns you:

1. **Rich results** — star ratings, FAQ accordions, breadcrumb trails, sitelinks, product cards in SERP.
2. **Knowledge Graph entry** — the right-hand brand panel for branded queries, with logo, description, and social links.
3. **Better topical understanding** — Google parses entities (Organization, Person, Product) more reliably than free-text scraping.

Use **JSON-LD** (not Microdata or RDFa). Google prefers it, it's separate from your markup, and it's easy to keep correct.

Place all schemas inside `<script type="application/ld+json">` tags in the document `<head>` or `<body>`. In Next.js App Router, render them as components — see [nextjs-implementation.md](nextjs-implementation.md).

## Validation

After every change:

1. View source to confirm the JSON-LD actually rendered.
2. Validate at https://search.google.com/test/rich-results — paste the URL or the rendered HTML.
3. Validate at https://validator.schema.org/ for syntax conformance (more pedantic than Google's validator).

If validation passes but Google's tester says "no rich results found," that's normal for `Organization` and `WebSite` — they don't produce visible rich results, they feed the Knowledge Graph.

## Required schemas (every site should have these)

### 1. Organization — homepage only

This is the single most important schema for brand-in-SERP. It tells Google:

- What your brand's official name is
- What logo to associate with it
- What social profiles belong to you (the `sameAs` array — used for entity disambiguation)
- How to contact you

Use it on the homepage only. Duplicating it across pages dilutes signal and can trigger validation warnings.

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://elvq.com/#organization",
  "name": "ELVQ",
  "alternateName": "Eleviq",
  "url": "https://elvq.com",
  "logo": {
    "@type": "ImageObject",
    "@id": "https://elvq.com/#logo",
    "url": "https://elvq.com/logo.png",
    "contentUrl": "https://elvq.com/logo.png",
    "width": 512,
    "height": 512,
    "caption": "ELVQ"
  },
  "image": { "@id": "https://elvq.com/#logo" },
  "description": "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.",
  "foundingDate": "2025",
  "founders": [
    { "@type": "Person", "name": "Julian Peters" }
  ],
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NL"
  },
  "contactPoint": [{
    "@type": "ContactPoint",
    "contactType": "sales",
    "email": "hello@elvq.com",
    "availableLanguage": ["English", "Dutch"]
  }],
  "sameAs": [
    "https://www.linkedin.com/company/eleviq",
    "https://x.com/eleviq",
    "https://www.youtube.com/@eleviq",
    "https://www.instagram.com/eleviq"
  ]
}
```

Notes:

- The `@id` is a stable URI that other schemas reference. Use the format `https://domain/#organization` consistently.
- `logo` must be a real PNG, square or near-square, ≥112×112 (≥512×512 is better — Google scales down). Use a version with breathing room around the mark; logos that touch the edges get cropped.
- `sameAs` is what builds the Knowledge Graph entity. Include every official social profile, plus Wikipedia/Wikidata if they exist. Don't include profiles you don't actively control.
- Omit fields you don't have honestly available — empty `address` or fake `foundingDate` hurts trust.

### 2. WebSite — homepage only

Tells Google the site identity and unlocks the SERP search box (the "Search [site]" input that appears under the brand result).

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://elvq.com/#website",
  "url": "https://elvq.com",
  "name": "ELVQ",
  "description": "Smart Systems. Real Impact.",
  "publisher": { "@id": "https://elvq.com/#organization" },
  "inLanguage": ["en", "nl"],
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://elvq.com/search?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

The `potentialAction` only works if `/search?q=...` actually exists and returns relevant results. Don't declare it if the search page doesn't ship.

### 3. BreadcrumbList — every non-homepage

Earns the breadcrumb trail in SERP instead of the raw URL. Higher click-through, more trust.

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://elvq.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Platform",
      "item": "https://elvq.com/platform"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Pricing",
      "item": "https://elvq.com/platform/pricing"
    }
  ]
}
```

Auto-generate from the URL path or from a route config. Always include the homepage as position 1.

## Page-type schemas (use when the page type fits)

Pick **one** primary type per page. Don't stack `Article` + `BlogPosting` + `WebPage` on the same page — Google will pick one and ignore the rest, sometimes the wrong one.

### Article / BlogPosting — for blog and insights pages

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://elvq.com/insights/cross-agent-memory#article",
  "headline": "Cross-agent memory: why specialist AI beats general chat",
  "description": "How specialist AI agents that share memory outperform single-model chatbots for SME strategy.",
  "image": [
    "https://elvq.com/insights/cross-agent-memory/og.png"
  ],
  "datePublished": "2026-04-12T09:00:00+02:00",
  "dateModified": "2026-04-15T14:30:00+02:00",
  "author": {
    "@type": "Person",
    "name": "Julian Peters",
    "url": "https://elvq.com/about#julian",
    "sameAs": ["https://www.linkedin.com/in/julianpeters"]
  },
  "publisher": { "@id": "https://elvq.com/#organization" },
  "mainEntityOfPage": "https://elvq.com/insights/cross-agent-memory",
  "articleSection": "AI strategy",
  "keywords": ["cross-agent memory", "AI for SMEs", "specialist agents"],
  "inLanguage": "en"
}
```

Notes:

- `headline` ≤110 chars (Google truncates).
- `image` should be a 1200×630 OG image; multiple aspect ratios (1×1, 4×3, 16×9) are even better.
- `dateModified` matters more than `datePublished` for freshness ranking — update it on real edits, don't fake it.
- `author` with `Person` type and a real URL is an E-E-A-T signal.

### Product / SoftwareApplication — for product/pricing pages

For SaaS, prefer `SoftwareApplication` (a subclass of `Product`):

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://elvq.com/platform#product",
  "name": "ELVQ Platform",
  "description": "AI workspace with cross-agent memory for SMEs and consultants.",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "url": "https://elvq.com/platform",
  "image": "https://elvq.com/platform/og.png",
  "publisher": { "@id": "https://elvq.com/#organization" },
  "offers": [
    {
      "@type": "Offer",
      "name": "Free",
      "price": "0",
      "priceCurrency": "EUR",
      "url": "https://elvq.com/platform/pricing#free"
    },
    {
      "@type": "Offer",
      "name": "Pro",
      "price": "29",
      "priceCurrency": "EUR",
      "url": "https://elvq.com/platform/pricing#pro"
    },
    {
      "@type": "Offer",
      "name": "Studio",
      "price": "99",
      "priceCurrency": "EUR",
      "url": "https://elvq.com/platform/pricing#studio"
    }
  ],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "reviewCount": "47"
  }
}
```

Only include `aggregateRating` when you have **real** ratings displayed on the page. Fake ratings are a manual penalty risk.

### Service — for agency / consulting offerings

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://elvq.com/agency#service",
  "name": "Eleviq Growth Agency",
  "description": "Premium growth retainer combining strategy, content, and AI systems for Dutch SMEs.",
  "provider": { "@id": "https://elvq.com/#organization" },
  "areaServed": {
    "@type": "Country",
    "name": "Netherlands"
  },
  "serviceType": "Marketing strategy and AI implementation",
  "offers": {
    "@type": "Offer",
    "priceSpecification": {
      "@type": "PriceSpecification",
      "minPrice": "499",
      "maxPrice": "2250",
      "priceCurrency": "EUR",
      "unitText": "MONTH"
    }
  }
}
```

### FAQPage — for pages with substantive Q&A

Earns the accordion rich result. Eligibility tightened in 2023 — it now mostly shows for government, health, and well-known brand pages, but it still helps Google understand the content.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is cross-agent memory?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cross-agent memory is shared context between specialist AI agents — each agent reads the user's BusinessProfile and recent decisions before responding, so nothing resets at session close."
      }
    },
    {
      "@type": "Question",
      "name": "How is ELVQ different from ChatGPT?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "ChatGPT is one general model with no persistent business context. ELVQ is a workspace of specialist agents that share memory, each tuned to a business function — strategy, content, sales — and each aware of the others' outputs."
      }
    }
  ]
}
```

Only mark up Q&A that's actually visible on the page. Hidden FAQ markup violates guidelines.

### Person — for author bios and team pages

Reinforces E-E-A-T:

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://elvq.com/about#julian",
  "name": "Julian Peters",
  "url": "https://elvq.com/about#julian",
  "image": "https://elvq.com/team/julian.jpg",
  "jobTitle": "Founder",
  "worksFor": { "@id": "https://elvq.com/#organization" },
  "sameAs": [
    "https://www.linkedin.com/in/julianpeters",
    "https://x.com/julianpeters"
  ]
}
```

### LocalBusiness — only if there's a physical location customers visit

Skip this for pure SaaS. If the agency has an office customers visit, then `LocalBusiness` (or a more specific subtype like `ProfessionalService`) is appropriate, and it can earn a Google Business Profile linkage. Without a physical address, `Organization` is the right type.

## Composition: linking schemas with @id

Use stable `@id` URIs so schemas reference each other instead of duplicating data:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://elvq.com/#organization", "...": "..." },
    { "@type": "WebSite", "@id": "https://elvq.com/#website", "publisher": { "@id": "https://elvq.com/#organization" } },
    { "@type": "WebPage", "@id": "https://elvq.com/", "isPartOf": { "@id": "https://elvq.com/#website" }, "primaryImageOfPage": { "@id": "https://elvq.com/#logo" } }
  ]
}
```

`@graph` lets you put multiple schemas in one `<script>` tag without duplicating the context. Use it on the homepage where Organization, WebSite, and WebPage all sit together.

## Anti-patterns

- **Marking up content not on the page.** Hidden FAQ, fake reviews, decorative star ratings — all manual penalty risks.
- **Using `Organization` on every page.** Homepage only. On other pages, reference it via `@id`.
- **Stuffing `keywords` into Article.** Google ignores it. Don't bother.
- **Forgetting `sameAs`.** It's the single field that connects your domain to your social entities for the Knowledge Graph.
- **Logo as JPG with white background touching the edges.** Use a square PNG with transparent (or matching brand-color) padding around the mark.
- **Trailing slashes inconsistent.** Pick one (`https://elvq.com/` or `https://elvq.com`) and use it everywhere — schemas, canonicals, sitemap, internal links.
