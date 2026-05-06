/**
 * Single source of truth for site-level SEO constants.
 * Anything that's site-wide and should never be inlined elsewhere lives here.
 */

export const SITE_URL = "https://www.elvq.net";
export const SITE_DOMAIN = "elvq.net";
export const SITE_NAME = "ELVQ";
export const SITE_LEGAL_NAME = "Eleviq";
export const SITE_TAGLINE = "Smart Systems. Real Impact.";
export const SITE_DESCRIPTION =
  "The only AI workspace that remembers your business. Specialist agents that read your profile and recent decisions before every answer.";

export const SITE_LOCALES = ["en", "nl"] as const;
export type SiteLocale = (typeof SITE_LOCALES)[number];

/** Canonical social profiles. Update when launching new channels. */
export const SOCIAL_PROFILES: readonly string[] = [
  "https://www.linkedin.com/company/eleviq",
  "https://x.com/eleviq",
  "https://www.instagram.com/eleviq",
] as const;

/** Founding date — used in Organization schema. */
export const FOUNDING_DATE = "2025";

/** Country of registration — Eleviq is a Dutch operation. */
export const COUNTRY = "NL";

/** Primary contact for sales/inquiries. Surfaces in structured data. */
export const CONTACT_EMAIL = "hello@elvq.net";

/** Build an absolute URL for a given path. Avoids accidental double slashes. */
export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const trimmed = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${trimmed === "/" ? "" : trimmed}`;
}
