/**
 * Centralized Schema.org JSON-LD definitions.
 *
 * Patterns:
 * - Stable @id URIs (`/#organization`, `/#website`, `/#logo`) so other schemas
 *   can reference them by id rather than inlining duplicates.
 * - All `url` fields are absolute and built from SITE_URL.
 * - Page-type schemas are factory functions; they accept the page-specific data
 *   and return a fully-formed schema object.
 */

import {
  CONTACT_EMAIL,
  COUNTRY,
  FOUNDING_DATE,
  SITE_DESCRIPTION,
  SITE_LEGAL_NAME,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl,
} from "./site";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_ID = `${SITE_URL}/#logo`;

/* -------------------------------------------------------------------------- */
/* Organization — homepage only                                               */
/* -------------------------------------------------------------------------- */

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: SITE_LEGAL_NAME,
  legalName: `${SITE_LEGAL_NAME} B.V.`,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    "@id": LOGO_ID,
    url: absoluteUrl("/logo-icon.png"),
    contentUrl: absoluteUrl("/logo-icon.png"),
    width: 512,
    height: 512,
    caption: SITE_NAME,
  },
  image: { "@id": LOGO_ID },
  description: SITE_DESCRIPTION,
  slogan: SITE_TAGLINE,
  foundingDate: FOUNDING_DATE,
  address: {
    "@type": "PostalAddress",
    addressCountry: COUNTRY,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT_EMAIL,
      availableLanguage: ["English", "Dutch"],
      areaServed: ["NL", "BE", "DE", "EU"],
    },
  ],
  sameAs: SOCIAL_PROFILES,
} as const;

/* -------------------------------------------------------------------------- */
/* WebSite — homepage only. Enables sitelinks search box (when /search ships) */
/* -------------------------------------------------------------------------- */

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: SITE_LEGAL_NAME,
  description: SITE_TAGLINE,
  publisher: { "@id": ORG_ID },
  inLanguage: ["en", "nl"],
  // potentialAction omitted on purpose: only valid when /search?q= actually exists
  // and returns relevant results. Add it later when search ships.
} as const;

/* -------------------------------------------------------------------------- */
/* BreadcrumbList — every non-homepage                                        */
/* -------------------------------------------------------------------------- */

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* SoftwareApplication — /platform                                            */
/* -------------------------------------------------------------------------- */

export interface PricingTier {
  name: string;
  priceEur: number;
  anchor: string;
}

export function softwareApplicationSchema(opts: {
  url: string;
  name?: string;
  description: string;
  tiers: PricingTier[];
}) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${opts.url}#software`,
    name: opts.name ?? `${SITE_NAME} Platform`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI Workspace",
    operatingSystem: "Web",
    url: opts.url,
    description: opts.description,
    publisher: { "@id": ORG_ID },
    inLanguage: ["en", "nl"],
    offers: opts.tiers.map((tier) => ({
      "@type": "Offer",
      name: tier.name,
      price: tier.priceEur.toString(),
      priceCurrency: "EUR",
      url: tier.anchor,
      availability: "https://schema.org/InStock",
    })),
  };
}

/* -------------------------------------------------------------------------- */
/* Service — /agency                                                          */
/* -------------------------------------------------------------------------- */

export function serviceSchema(opts: {
  url: string;
  name: string;
  description: string;
  serviceType: string;
  minPriceEur: number;
  maxPriceEur: number;
}) {
  return {
    "@type": "Service",
    "@id": `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "Netherlands" },
      { "@type": "Country", name: "Belgium" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType:
        "SME founders, solo consultants, coaches, and B2B service operators",
    },
    offers: {
      "@type": "Offer",
      url: opts.url,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: opts.minPriceEur,
        maxPrice: opts.maxPriceEur,
        priceCurrency: "EUR",
        unitText: "MONTH",
      },
    },
  };
}

/* -------------------------------------------------------------------------- */
/* BlogPosting — /insights/[slug]                                             */
/* -------------------------------------------------------------------------- */

export function blogPostingSchema(opts: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  imageUrl?: string;
}) {
  const url = absoluteUrl(`/insights/${opts.slug}`);
  const isoDate = isoDateOrFallback(opts.date);

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: opts.title,
    description: opts.excerpt,
    image: [opts.imageUrl ?? absoluteUrl(`/insights/${opts.slug}/opengraph-image`)],
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      "@type": "Person",
      name: opts.author,
      url: absoluteUrl("/about"),
    },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: url,
    articleSection: opts.category,
    inLanguage: "en",
    isAccessibleForFree: true,
  };
}

function isoDateOrFallback(input: string): string {
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) return new Date().toISOString();
  return parsed.toISOString();
}

/* -------------------------------------------------------------------------- */
/* WebPage — generic wrapper for individual pages                             */
/* -------------------------------------------------------------------------- */

export function webPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  primaryImageUrl?: string;
}) {
  return {
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    primaryImageOfPage: opts.primaryImageUrl
      ? { "@type": "ImageObject", url: opts.primaryImageUrl }
      : undefined,
    inLanguage: "en",
  };
}

/* -------------------------------------------------------------------------- */
/* Re-exports for convenience                                                 */
/* -------------------------------------------------------------------------- */

export const SCHEMA_IDS = {
  organization: ORG_ID,
  website: WEBSITE_ID,
  logo: LOGO_ID,
} as const;
