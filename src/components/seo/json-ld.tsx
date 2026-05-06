import "server-only";

/**
 * Renders one or more JSON-LD schemas as a single <script> tag.
 * Place inside server components only — JSON-LD must serialize at render time.
 *
 * Google reads JSON-LD anywhere on the page (head OR body), so we don't bother
 * with portal-to-head — keeps the markup simpler and avoids hydration boundary issues.
 */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : "@context" in data
    ? data
    : { "@context": "https://schema.org", ...data };

  return (
    <script
      type="application/ld+json"
      // Stringify with no whitespace so the page weight stays minimal.
      // dangerouslySetInnerHTML is the only way to inject script content from JSX.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
