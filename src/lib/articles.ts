export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "cta"; heading: string; body: string; href: string; label: string };

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  body: ContentBlock[];
}

export const articles: Article[] = [
  {
    slug: "why-ai-tools-forget-who-you-are",
    title: "Why AI tools forget who you are — and what it costs you",
    excerpt:
      "Every time you open a new chat, you start from scratch. You re-explain the business, re-set the context, re-establish the tone. Here's why that's a structural problem — and what fixing it actually looks like.",
    category: "AI & Productivity",
    date: "April 24, 2026",
    readTime: "5 min read",
    author: "Julian Peters",
    body: [
      {
        type: "p",
        text: "You've felt it. You open ChatGPT, type your question, and immediately realize you need to explain half your business before the answer will be useful. So you paste in three paragraphs of context. You get a generic answer. You refine. You push back. You eventually get something close to what you wanted — and then close the tab.",
      },
      {
        type: "p",
        text: "Next session, same thing. The AI has no memory of who you are, what you've decided, or what matters to your business. Every conversation starts at zero. Your business doesn't.",
      },
      {
        type: "h2",
        text: "The memory problem isn't a bug — it's the design",
      },
      {
        type: "p",
        text: "Most AI chat tools are stateless by design. Each session is isolated. This works fine for generic tasks — summarizing a document, writing a quick email, explaining a concept. But for business strategy and marketing? Context is everything.",
      },
      {
        type: "p",
        text: "Your positioning only makes sense in the context of your market. Your content only lands if it reflects your brand voice. Your growth plan only holds together if the model knows what decisions you've already made. Without persistent memory, AI tools default to safe, generic, broadly applicable advice. Which is, by definition, not advice that fits your specific situation.",
      },
      {
        type: "ul",
        items: [
          "You explain your ICP in every strategy session",
          "Your tone of voice resets between content sessions",
          "The AI recommends tactics you already ruled out in January",
          "Different agents give contradictory advice because they share no context",
          "You spend 20% of each session on setup instead of substance",
        ],
      },
      {
        type: "h2",
        text: "What context-first AI actually looks like",
      },
      {
        type: "p",
        text: "The fix isn't a better prompt. It's a persistent layer that sits below every agent interaction — a structured record of who you are, what you're building, who you serve, and what you've decided so far.",
      },
      {
        type: "p",
        text: "When every agent reads this before responding, something changes. The strategy session starts from your current position, not a blank slate. The content agent writes in your voice without being told. The advice is consistent across sessions because it's grounded in the same foundation.",
      },
      {
        type: "quote",
        text: "The output is only as good as the context you give it. The only question is whether you're re-giving that context manually every session, or building a system that holds it for you.",
        attribution: "Julian Peters, ELVQ",
      },
      {
        type: "h2",
        text: "The compounding effect",
      },
      {
        type: "p",
        text: "The most important thing about persistent memory isn't what it does in session one. It's what it does in session thirty. Every decision you log makes future advice more specific. Every strategy session enriches the context the content agent draws from. The longer you use it, the more accurate the output — not because the model got smarter, but because it knows your business better.",
      },
      {
        type: "p",
        text: "That's a fundamentally different relationship with AI than what most tools offer. It's not a tool you use. It's a system that compounds.",
      },
      {
        type: "cta",
        heading: "Build a workspace that remembers.",
        body: "Set up your BusinessProfile once. Every agent reads it before the first word.",
        href: "/waitlist",
        label: "Join the waitlist",
      },
    ],
  },
  {
    slug: "fractional-cmo-vs-ai-platform",
    title: "Fractional CMO vs. AI platform: what Dutch founders actually need",
    excerpt:
      "You need marketing leadership. You can't justify a full-time hire. A fractional CMO sounds right — but so does a €29/mo AI platform. Here's how to think through the real decision.",
    category: "Growth Strategy",
    date: "April 18, 2026",
    readTime: "7 min read",
    author: "Julian Peters",
    body: [
      {
        type: "p",
        text: "The question comes up constantly: 'Should I hire a fractional CMO, or can an AI platform do the same job?' It's the wrong framing — but it's a useful question to answer directly, because the nuances reveal what each option actually is.",
      },
      {
        type: "h2",
        text: "What a fractional CMO actually delivers",
      },
      {
        type: "p",
        text: "A good fractional CMO brings three things: strategic thinking grounded in real market experience, accountability for outcomes, and execution capacity (either directly or through a team). They typically work 1–2 days per week, cost €3,000–8,000 per month depending on experience level, and take 4–6 weeks to fully onboard.",
      },
      {
        type: "p",
        text: "The value is real. A senior practitioner who has built marketing functions before brings pattern recognition that no AI model can fully replicate. They push back when your strategy is wrong. They manage vendors, brief agencies, own the roadmap. That's genuinely valuable.",
      },
      {
        type: "h2",
        text: "What the fractional model breaks down on",
      },
      {
        type: "ul",
        items: [
          "Availability is limited — urgent questions wait until the next scheduled slot",
          "Context has to be re-established constantly — they forget what you discussed three weeks ago unless it's in notes",
          "The cost is fixed regardless of how much you actually use them that month",
          "You can't run a strategy session at 11pm when an idea hits",
          "Scaling output requires scaling hours — which means scaling cost",
        ],
      },
      {
        type: "h2",
        text: "What an AI platform actually delivers",
      },
      {
        type: "p",
        text: "An AI platform like ELVQ delivers persistent strategic context, specialist agents across five domains, and unlimited availability at a flat monthly cost. At €29/mo for Pro, you can run as many strategy sessions, content briefs, and marketing plans as you need — with agents that have full memory of every prior session.",
      },
      {
        type: "p",
        text: "What it doesn't deliver: autonomous execution, accountability, or the kind of intuitive judgment a seasoned CMO brings from 15 years of making mistakes. You still need to review outputs, make decisions, and do the work.",
      },
      {
        type: "h2",
        text: "The honest comparison",
      },
      {
        type: "p",
        text: "The ELVQ platform is not a replacement for a fractional CMO. It's a replacement for all the time you currently waste on context-resetting, generic AI outputs, and repeated strategic briefs. It's what you use when you're the marketing function — to think faster, write better, and make decisions with more structured input.",
      },
      {
        type: "quote",
        text: "The platform is for founders who are doing marketing themselves and want to do it better. The agency is for founders who want to hand it off entirely.",
        attribution: "Julian Peters, ELVQ",
      },
      {
        type: "h2",
        text: "When each option makes sense",
      },
      {
        type: "h3",
        text: "Choose the ELVQ platform if:",
      },
      {
        type: "ul",
        items: [
          "You're below €500K revenue and not yet ready to outsource marketing",
          "You want to stay hands-on but need structured strategic support",
          "You're testing positioning and messaging before committing to execution",
          "You have the time to run sessions and implement outputs yourself",
        ],
      },
      {
        type: "h3",
        text: "Choose the ELVQ agency if:",
      },
      {
        type: "ul",
        items: [
          "You need execution, not just strategy — content live, funnel running",
          "You're stretched and can't be the marketing function alongside everything else",
          "You want a growth partner who's accountable for progress",
          "Your business is between €500K–€5M and growing",
        ],
      },
      {
        type: "h3",
        text: "Consider a fractional CMO if:",
      },
      {
        type: "ul",
        items: [
          "You need someone to manage a marketing team or multiple agencies",
          "You're at €5M+ and building an internal function",
          "You need board-level marketing representation",
          "You require deep sector expertise that a generalist platform can't replicate",
        ],
      },
      {
        type: "cta",
        heading: "Not sure which fits?",
        body: "Book a 30-minute call. We'll tell you honestly whether the platform, the agency, or something else entirely is the right move.",
        href: "/contact",
        label: "Book a discovery call",
      },
    ],
  },
  {
    slug: "building-your-business-profile",
    title: "How to build a BusinessProfile that actually sharpens your AI output",
    excerpt:
      "A generic BusinessProfile produces generic answers. Here's exactly what to include, what to skip, and how to keep it current — so every agent session starts from a strong position.",
    category: "Platform Guide",
    date: "March 31, 2026",
    readTime: "4 min read",
    author: "Julian Peters",
    body: [
      {
        type: "p",
        text: "The BusinessProfile is the foundation of ELVQ. Every agent reads it before responding. Get it right, and your output quality jumps immediately. Get it wrong — too vague, too aspirational, too long — and you're back to generic answers.",
      },
      {
        type: "p",
        text: "This is a practical guide to building a BusinessProfile that actually works.",
      },
      {
        type: "h2",
        text: "The profile is a briefing document, not a mission statement",
      },
      {
        type: "p",
        text: "The most common mistake: writing the BusinessProfile like a pitch deck. 'We help businesses grow through innovative AI-powered solutions.' That sentence tells an agent nothing useful. It's too broad to inform specific advice.",
      },
      {
        type: "p",
        text: "Think of it differently. Imagine briefing a new marketing consultant who has 30 minutes to understand your business before giving advice. What would they need to know? That's what goes in the profile.",
      },
      {
        type: "h2",
        text: "What to include",
      },
      {
        type: "h3",
        text: "Company description (specific, not aspirational)",
      },
      {
        type: "p",
        text: "What you actually do, for whom, at what price point. 'We are a B2B marketing agency serving Dutch professional service firms with monthly retainers between €499–2,250.' Not: 'We help businesses achieve their full potential.'",
      },
      {
        type: "h3",
        text: "Target audience (with real specifics)",
      },
      {
        type: "p",
        text: "Name the archetype. Company size, sector, role, problem they're experiencing, and what they've tried before. 'Directors of Dutch law firms with 10–50 employees who have tried hiring a marketing coordinator but found they couldn't manage the output quality.'",
      },
      {
        type: "h3",
        text: "Current goals (this quarter, not this year)",
      },
      {
        type: "p",
        text: "Near-term is more useful than long-term. 'Sign 3 new agency clients before July' gives an agent a concrete objective to work toward. 'Grow revenue significantly' does not.",
      },
      {
        type: "h3",
        text: "Brand voice (with examples)",
      },
      {
        type: "p",
        text: "Describe tone with real reference points. 'Professional but direct. No fluff. Short sentences. We write like we talk. Think: Basecamp blog tone, not McKinsey report tone.'",
      },
      {
        type: "h3",
        text: "Main challenges right now",
      },
      {
        type: "p",
        text: "What's actually hard at this moment? Lead generation, positioning clarity, content volume, conversion rate? Real problems produce real advice.",
      },
      {
        type: "h2",
        text: "What to leave out",
      },
      {
        type: "ul",
        items: [
          "Vague value propositions ('we deliver results')",
          "Historical context that isn't relevant to current decisions",
          "Every service you offer — focus on what you're actively selling",
          "Future plans that haven't been decided yet",
          "Competitor lists unless you're actively positioning against them",
        ],
      },
      {
        type: "h2",
        text: "Keep it current",
      },
      {
        type: "p",
        text: "The BusinessProfile is a living document. When your positioning changes, update it. When you sign a new type of client, update the target audience. When your goals shift at the end of a quarter, update the goals. Stale context produces stale advice.",
      },
      {
        type: "p",
        text: "A good rule: review your BusinessProfile at the start of each quarter. Anything that's no longer true, remove. Anything that's changed, update. It takes 10 minutes and makes every subsequent session more accurate.",
      },
      {
        type: "quote",
        text: "The difference between a good BusinessProfile and a great one is specificity. The more concrete the inputs, the more specific the output.",
        attribution: "Julian Peters, ELVQ",
      },
      {
        type: "cta",
        heading: "Build yours on ELVQ.",
        body: "Join the waitlist and set up your BusinessProfile before launch. Early access members get Pro features at founding pricing.",
        href: "/waitlist",
        label: "Join the waitlist",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticleSlugs(): string[] {
  return articles.map((a) => a.slug);
}
