# Keyword & Content Strategy

The two-part question SEO comes down to:

1. **What queries do we want to win?**
2. **What content makes us the obvious answer?**

If you can answer both with specificity, the technical work is mostly mechanical. If you can't, no amount of meta tags will save you.

## Defining the niche

"Our niche" is rarely one query. It's a constellation of queries with shared intent. The first job is to map them.

Four query categories every site should explicitly target:

### 1. Brand queries

Searches that include the brand name. Examples:

- `[brand]`
- `[brand] reviews`
- `[brand] pricing`
- `[brand] login`
- `[brand] vs [competitor]`
- `is [brand] worth it`

You should **always rank #1** for these. If you don't, that's a P0 problem — usually a structured-data, canonical, or branding issue, not a content one.

### 2. Category / head queries

What people search when they're looking for the thing your product is, but don't know your brand yet. Examples for ELVQ:

- `AI workspace for business`
- `AI agents for SMEs`
- `business strategy AI`
- `AI tools for consultants`

These are competitive and have high volume. You usually can't win them quickly. Plan a 6–12 month campaign with a pillar page.

### 3. Comparison & alternative queries

High-intent, often easier wins than head terms:

- `[competitor] alternative`
- `best AI workspace for [audience]`
- `[brand] vs [competitor]`
- `top AI tools for Dutch businesses 2026`

Listicles and comparison pages dominate these. Either you write them yourself (positioning your brand favorably without lying), or you persuade reputable third parties to include you.

### 4. Problem / job-to-be-done queries

What users search before they know any product exists — they're searching for a problem:

- `how to use AI for client strategy`
- `what is cross-agent memory`
- `how to remember AI conversations`
- `AI that doesn't forget context`

These are the largest pool by volume. Most have lower commercial intent per visit, but compound to massive traffic and authority. They're also where you build topical depth — Google sees you as the resource on a topic, not just a brand.

## Keyword research

Tools — pick what's available:

- **Free**: Google Search Console (own queries), Google autocomplete, "People also ask", Reddit/forum scraping, AnswerThePublic free tier.
- **Paid**: Ahrefs, Semrush, SE Ranking, Mangools. Use the free trials if you can't subscribe.
- **AI-assisted**: ask Claude or another model to brainstorm long-tail variants for a head term. Verify volume separately.

Per query, capture:

| Field | Why |
|---|---|
| Query | The actual phrasing |
| Search volume (approx) | Is it worth chasing? |
| Difficulty / competition | Can we rank in 6 months? |
| Intent | Informational / Commercial / Transactional / Navigational |
| Target page | One page per query — no cannibalization |
| Current rank (if any) | Baseline |

For **a small site (<50 pages)**, target 20–30 priority queries across the four categories. Going wider dilutes effort.

## Search intent — the unforgivable mistake

The single biggest reason new content fails: it answers a different question than the searcher asked.

Before writing anything, look at the current top 5 results for the query. They tell you what Google has decided is the right answer shape. If the top 5 are all listicles, your long-form essay won't rank no matter how good. If the top 5 are all how-to tutorials, your product page won't rank.

Match the intent. If you want to compete with a different intent, accept that you're fighting the algorithm and need disproportionate quality + authority to flip it.

Four intent types:

| Intent | Searcher mindset | Right content shape |
|---|---|---|
| Informational | "What is X?" "How does X work?" | Article, guide, glossary |
| Commercial | "Best X" "X vs Y" "X reviews" | Listicle, comparison, review |
| Transactional | "Buy X" "X pricing" "X signup" | Product page, pricing page |
| Navigational | "X login" "X support" | Direct page (own brand) |

## Pillar and cluster architecture

Single pages don't rank for competitive head terms. Topic clusters do.

Structure:

```
PILLAR PAGE: AI workspace for SMEs
├── CLUSTER: Cross-agent memory explained
├── CLUSTER: AI for solo consultants
├── CLUSTER: AI vs fractional CMO
├── CLUSTER: Specialist agents vs general chatbots
├── CLUSTER: Setting up business profile for AI
├── CLUSTER: AI workspace pricing comparison
└── CLUSTER: ELVQ vs ChatGPT for business
```

Rules:

- Pillar = comprehensive (1500–3000+ words), structured, definitive.
- Each cluster page = focused on one sub-aspect, 800–1500 words.
- Every cluster links to the pillar with descriptive anchor text.
- Pillar links to every cluster.
- Clusters cross-link where naturally relevant (don't force).

Why clusters work: Google sees a network of related, authoritative content on one topic. The pillar accumulates link equity from all clusters. Search results improve for the whole cluster, not just the page that received external links.

## Content quality at the page level

A page that ranks at #1 has, in some combination:

1. **Direct answer to the query in the first 100 words.** Don't bury the lede. Inverted pyramid.
2. **Comprehensive coverage of subtopics** users would expect (look at "People also ask" and the SERP).
3. **Original insight or data** — quotes, case studies, real numbers, screenshots, demos. Not just rehash of competing pages.
4. **Clear structure** — H2/H3 sections, scannable, table of contents on long pages.
5. **Visuals** — diagrams, screenshots, charts. Reduces bounce, raises dwell time, gives image-search traffic.
6. **Internal links** — to clusters, to pillar, to product where relevant.
7. **External links** — to authoritative sources. This is a signal of trust, not a leak. Open in same tab, no `nofollow` on legitimate citations.
8. **Updated dates** — visible on the page, accurate, supported by `dateModified` in JSON-LD.
9. **Author byline** — real person, real bio, linked to social profiles. E-E-A-T.
10. **CTA matched to intent** — informational pages can soft-CTA to a related deeper resource. Commercial pages can hard-CTA to product. Don't force transactional CTAs on informational pages.

## E-E-A-T (Experience, Expertise, Authority, Trust)

Google's quality framework, especially for YMYL ("Your Money or Your Life") topics — finance, health, legal, business advice. ELVQ's content is borderline YMYL because it gives business strategy advice.

Signals to deliberately create:

- **Author profiles**: every long-form post has a byline → linked author page → with bio, photo, credentials, and `Person` schema linking to LinkedIn etc.
- **About page that demonstrates expertise**: real founder name, photo, story, why-we're-credible specifics.
- **Case studies with real names and numbers**: "Achieved a 4.2x return for [client name]" beats "many clients have seen great results."
- **Cited sources**: external links to reputable studies, official docs, primary sources.
- **Reviews and testimonials**: real names, faces, companies. Schema markup if displayed.
- **Press, awards, certifications**: feature on the homepage if present.
- **Privacy, Terms, Contact** pages: must exist, must be findable in the footer.
- **HTTPS, working contact info, no broken pages**: trust signals at the technical level.

For a new site without years of authority, E-E-A-T is mostly built through content depth and consistency. Publish on schedule, publish quality, link out, get linked back.

## Backlinks (the part Claude can't fully do for you)

Backlinks remain a top ranking factor. The skill won't generate them, but the strategy informs what content to create:

- **Link-magnet content**: original research, free tools, comprehensive guides, controversial takes. Things people will reference.
- **Digital PR**: pitch original data or insights to industry journalists. Pitch original takes to industry newsletters.
- **Guest posts**: still works on legitimate publications. Avoid spam guest-post networks.
- **Resource pages**: find pages that list resources in your space ("Top tools for X") and pitch yours.
- **Broken-link building**: find broken external links on relevant sites, suggest yours as replacement.
- **Reverse-engineering competitors**: pull competitor backlinks (Ahrefs, Semrush), see which you can replicate.
- **Existing relationships**: customers, partners, vendors — the easiest links to ask for.

Anti-pattern: buying links, link networks, comment spam. Manual penalty risk, sometimes terminal.

## Content calendar

Consistency beats sporadic bursts. A small site publishing one well-crafted post per week for a year outranks one that drops 30 in month one and stops.

Suggested cadence for a B2B SaaS launch:

- **Month 1**: pillar page + 4 cluster pages. Submit, request indexing.
- **Month 2–3**: 2 cluster pages per week, expanding the pillar's network. One comparison page (`X vs competitor`).
- **Month 4–6**: introduce a second pillar topic if there's bandwidth. Continue cluster expansion. Begin outreach.
- **Month 6+**: maintain cadence, refresh old content, double down on what's ranking.

Refresh > republish. Updating an existing post that's already partially ranking is faster than starting from scratch on a new URL.

## Niche-specific notes for ELVQ

Based on `PRODUCT.md`:

**Audience**: Dutch SME founders, solo consultants, B2B service operators. €500–5k/mo marketing budget. Skeptical of AI hype.

**Implication for queries**:

- Dutch-language content for the NL audience. Don't auto-translate — write natively.
- "Dutch" or "Nederlands" qualifiers on category queries: `AI tools voor MKB`, `AI workspace Nederland`.
- "For consultants", "for SMEs", "for service businesses" qualifiers — long-tail but high-intent.
- The skepticism cuts against hype-language SEO. Win these queries with substance, not enthusiasm.

**Implication for content**:

- Real case studies with Dutch SME businesses.
- Comparison content vs. generic AI (ChatGPT) and vs. fractional CMO services.
- Original research: a survey of Dutch SMEs on AI adoption. A teardown of how much a fractional CMO actually delivers per €.
- Anti-references in `PRODUCT.md` apply to content too: no "10x productivity", no "revolutionize", no chirpy listicle voice.
