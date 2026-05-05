export const LOCALES = ["en", "nl"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "eleviq_locale";

const dict = {
  en: {
    nav: {
      platform: "Platform",
      agency: "Agency",
      roadmap: "Roadmap",
      insights: "Insights",
      pricing: "Pricing",
      contact: "Contact",
      joinWaitlist: "Join waitlist",
    },
    footer: {
      tagline: "Smart Systems. Real Impact.",
      description:
        "Expert agents, persistent memory, and real strategic outcomes. Free to start.",
      product: "Product",
      company: "Company",
      links: {
        about: "About",
        agency: "Agency",
        insights: "Insights",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Terms",
      },
      copyright: "All rights reserved.",
    },
    announcement: {
      badge: "Web App — Coming Soon.",
      text: "Early access opens to the waitlist first.",
      cta: "Join the waitlist →",
      dismiss: "Dismiss announcement",
    },
    hero: {
      badge: "Web App",
      badgeSoon: "Coming soon",
      eyebrow: "Smart Systems. Real Impact.",
      headline: "The only AI workspace that remembers your business.",
      subheadline:
        "Specialist agents that read your profile and recent decisions before every answer. Sharper in month six than in month one.",
      ctaPrimary: "Join waitlist",
      ctaSecondary: "See how it works",
      fineprint:
        "Free forever · No credit card required · Five specialist agents",
    },
    home: {
      problem: {
        line1: "Every AI chat starts from zero.",
        line2: "Your business doesn't.",
        p1: "ChatGPT doesn't know what your marketing consultant told your pricing advisor last Tuesday. Raw Claude doesn't remember the strategic pivot you made in March. Every session starts from scratch, even on the same project.",
        p2: "ELVQ maintains a persistent BusinessProfile and decision log. Every specialist agent reads your full context before the first word. The longer you use it, the more accurate it becomes.",
      },
      builtFor: {
        eyebrow: "Built for",
        heading: "Not for everyone.",
        headingMuted: "Exactly right for some.",
        audiences: [
          {
            label: "SME founders",
            descriptor: "€250K–€5M revenue",
            description:
              "You're wearing too many hats. Marketing slides when revenue gets tight. You need strategy and content moving without adding headcount.",
            fits: [
              "No full-time marketing hire yet",
              "Making positioning decisions alone",
              "LinkedIn is your main acquisition channel",
              "Decisions made fast, context lost faster",
            ],
          },
          {
            label: "Consultants & coaches",
            descriptor: "Independent practitioners",
            description:
              "You sell expertise. Your content needs to reflect that — specifically, at volume, in your voice. Not a template that sounds like everyone else in your niche.",
            fits: [
              "You are the brand — consistency matters",
              "Need content that sounds like you wrote it",
              "Positioning against other specialists",
              "Monthly retainer model or project-based",
            ],
          },
          {
            label: "Professional service firms",
            descriptor: "Law, finance, advisory, health",
            description:
              "Growth has always been referral-driven. That's changing. You need a repeatable marketing system without the risk of hiring someone who doesn't understand your sector.",
            fits: [
              "Referrals are slowing or capping growth",
              "No marketing function in place",
              "Senior team can't afford to do content manually",
              "Compliance-sensitive — needs precise tone",
            ],
          },
        ],
      },
      howItWorks: {
        eyebrow: "How it works",
        heading: "Three steps. One compounding system.",
        steps: [
          {
            number: "01",
            title: "Build your BusinessProfile",
            body: "Describe your business, upload your plan, define your audience and pricing. Every agent reads this before the first word. The richer the profile, the sharper the output.",
          },
          {
            number: "02",
            title: "Engage specialist agents",
            body: "Five agents, each with focused expertise. Marketing reads what the Offer Architect built. Strategy reads the decisions log. Context is always current.",
          },
          {
            number: "03",
            title: "Watch it compound",
            body: "Every decision is logged. Every upload stays in context. Each session is sharper than the last. Nothing resets when you close the tab.",
          },
        ],
      },
      agents: {
        eyebrow: "The agents",
        heading: "Five specialists. One shared memory.",
        subheading:
          "Each agent has a focused scope. All of them read the same BusinessProfile and decision log before responding.",
        items: [
          {
            name: "Business Strategy Advisor",
            role: "Pricing, positioning, growth decisions",
            detail:
              "Your on-demand strategic co-pilot. Opinionated answers with trade-offs and an execution plan, not just a list of options.",
          },
          {
            name: "Offer Architect",
            role: "Offer design, packaging, value props",
            detail:
              "Turns a rough service menu into a clear, buyable offer. Reads your BusinessProfile before restructuring a single tier.",
          },
          {
            name: "Marketing & Content Strategist",
            role: "LinkedIn, newsletters, campaigns",
            detail:
              "Aligned to your pillars, funnel stages, and a premium tone. Reads what the Offer Architect built before drafting anything.",
          },
          {
            name: "Finance & Profit Optimizer",
            role: "Margins, pricing math, recurring revenue",
            detail:
              "Advises on the few numbers that actually matter. Speaks in unit economics, not feelings.",
          },
          {
            name: "Sales Growth Engine",
            role: "Funnel diagnosis, scripts, DMs, follow-ups",
            detail:
              "Diagnoses where your pipeline breaks and writes the exact messages to fix it, at a premium tone.",
          },
        ],
        moreAgents:
          "More in the library: Operations & Automation, Client Success, Investor & Pitch Coach, Team & Hiring, and more. Expanding with every release.",
      },
      twoDelivery: {
        eyebrow: "Two delivery channels",
        heading: "One brand. Two ways to grow.",
        agency: {
          label: "Agency",
          heading: "Done for you.",
          p: "Premium growth partner for SMEs. Expert delivery at €499–€2,250/mo retainers, or one-off projects from €500. Marketing, web, AI automation, and strategy, executed by us.",
          services: [
            "Marketing strategy and execution",
            "Website design and development",
            "AI systems and automation",
            "Growth advisory and strategy",
          ],
          cta: "Book a discovery call",
        },
        platform: {
          label: "Platform",
          heading: "Done with AI.",
          p: "The same strategic expertise embedded in software, starting at €29/mo. Build your BusinessProfile, engage specialist agents, log decisions. The platform compounds over time.",
          services: [
            "5 specialist AI agents (library expanding)",
            "Persistent BusinessProfile and memory",
            "Decision log with cross-agent context",
            "ELEVIQ Flow automations (Builder tier)",
          ],
          cta: "Join waitlist",
        },
        flywheel: {
          label: "The flywheel",
          text: "Every agency case study becomes platform proof. Every platform user who outgrows DIY becomes an agency prospect at near-zero cost. The two arms feed each other without paid acquisition.",
        },
      },
      socialProof: {
        eyebrow: "What clients say",
        heading: "Results that speak for themselves.",
        testimonials: [
          {
            quote:
              "Finally, AI output that actually sounds like me. I stopped re-writing every post the moment my BusinessProfile was set up properly.",
            name: "Sophie van den Berg",
            role: "Marketing Consultant",
            company: "Amsterdam",
            initial: "S",
          },
          {
            quote:
              "The strategy sessions alone are worth it. It reads my full context before answering — no warm-up, no repeating myself. Just straight insight.",
            name: "Mark Hendriks",
            role: "Director",
            company: "Hendriks Advies",
            initial: "M",
          },
          {
            quote:
              "We needed a growth partner that moved at our pace. Within the first month the agency had our positioning locked, LinkedIn running, and the funnel mapped.",
            name: "Lisa de Vries",
            role: "Founder",
            company: "Studio Bloom",
            initial: "L",
          },
        ],
      },
      comparison: {
        eyebrow: "The real question",
        heading: "ELVQ vs. a fractional CMO.",
        subheading:
          "You've probably weighed both. Here's an honest answer — no spin.",
        colElvq: "ELVQ Platform",
        colCmo: "Fractional CMO",
        rows: [
          { dimension: "Monthly cost", elvq: "€29–99", cmo: "€3,000–8,000", highlight: true },
          { dimension: "Availability", elvq: "24/7, instant", cmo: "Scheduled hours only", highlight: false },
          { dimension: "Context & memory", elvq: "Persistent — compounds over time", cmo: "Re-briefed each session", highlight: true },
          { dimension: "Time to value", elvq: "Same session", cmo: "4–6 week onboarding", highlight: false },
          { dimension: "Execution", elvq: "You execute, AI guides", cmo: "They execute for you", highlight: false },
          { dimension: "Scales with usage", elvq: "Unlimited at flat cost", cmo: "More output = more hours = more cost", highlight: true },
          { dimension: "Senior judgment", elvq: "Structured, not intuitive", cmo: "15 years of pattern recognition", highlight: false },
        ],
        footnote:
          "The platform is for founders who are running marketing themselves and want to do it sharper. The agency is for founders who want execution off their plate entirely. A fractional CMO makes sense at €5M+ when you need to build and manage an internal function.",
        footnoteLink: "Full breakdown →",
      },
      pricing: {
        eyebrow: "Pricing",
        heading: "Start free. Scale when ready.",
        fullBreakdown: "Full breakdown →",
        plans: [
          {
            tier: "Free",
            description: "Explore the platform. See what cross-agent memory feels like.",
            price: "€0",
            note: "forever",
            cta: "Get started",
            href: "/waitlist",
            accent: false,
            badge: null,
          },
          {
            tier: "Pro",
            description: "Full memory, all 5 agents, file uploads to BusinessProfile, unlimited messages.",
            price: "€29",
            note: "per month",
            cta: "Join waitlist",
            href: "/waitlist",
            accent: true,
            badge: "Most teams start here",
          },
          {
            tier: "Builder",
            description: "Opus model, ELEVIQ Flow automations, API access, unlimited workspaces.",
            price: "€99",
            note: "per month",
            cta: "Join waitlist",
            href: "/waitlist",
            accent: false,
            badge: null,
          },
        ],
      },
      finalCta: {
        eyebrow: "Get started",
        heading: "Ready to build your AI workspace?",
        subheading: "Free forever. Pro when you need the full memory and all five agents.",
        cta1: "Join waitlist",
        cta2: "Explore platform",
        fineprint: "No credit card required · Free plan never expires",
      },
    },
    about: {
      eyebrow: "About",
      headline: "Built by a practitioner.",
      headlineSub: "Not a prompt engineer.",
      subheadline:
        "ELVQ exists because generic AI tools failed in the real world. They were powerful on demos and useless in client work — not because the models were bad, but because they had no memory of who you were or what you were trying to build.",
      founder: {
        title: "Julian Peters",
        role: "Founder — ELVQ",
        p1: "I started as a growth consultant working with Dutch founders, coaches, and professional service firms. The work was always the same in structure: help them get clear on their positioning, build a content system, and turn that into consistent revenue.",
        p2: "When AI tools matured enough to be useful, I started integrating them into client workflows. The results were frustrating in a specific way — the models were capable, but they had no idea who the client was. Every session began with a wall of context. Every output had to be corrected for tone, audience, and situation.",
        p3: "I built ELVQ to fix that. The BusinessProfile system means agents know your business before they respond — your market, your voice, your current priorities, your past decisions. The output is useful from the first message.",
        p4: "The agency is still running. That's intentional. Every week of client work feeds directly into what we build next on the platform.",
        currentlyLabel: "Currently",
        currentlyItems: [
          "Running ELVQ Agency — NL client work",
          "Building the ELVQ platform",
          "Based in the Netherlands",
        ],
        linkedIn: "LinkedIn ↗",
      },
      model: {
        eyebrow: "The model",
        heading: "Why we run the agency and the platform together.",
        p1: "Most software companies lose touch with the problem they originally solved. They stop talking to customers. Product decisions get made in conference rooms instead of client calls. The gap between what the product does and what users actually need gets wider every quarter.",
        p2: "Running an active agency prevents that. Every week, the same tools we ship get used on real client problems with real commercial pressure. If something is difficult to use or produces weak output, we feel it immediately — not in a support ticket six months later.",
        p3: "The agency clients also tell us what's missing. The integrations, the workflows, the edge cases. The ELVQ platform roadmap is essentially a prioritised list of things that came up in client work and couldn't be solved well enough without building them properly.",
        rulePrefix: "The rule we follow:",
        rule: "Nothing ships to the platform unless it has been tested in agency work first. No hypothetical features. No solution without a verified problem.",
      },
      timeline: {
        eyebrow: "Timeline",
        heading: "How we got here.",
        items: [
          {
            year: "2023",
            event: "Agency founded",
            detail: "Started working with Dutch founders and coaches on growth strategy, content, and LinkedIn. First clients within 90 days.",
          },
          {
            year: "2024",
            event: "The AI problem",
            detail: "Began integrating AI tools into client work. Found the same problem every time: the tools were powerful but amnesiac. Every session started from zero.",
          },
          {
            year: "Early 2025",
            event: "First prototype",
            detail: "Built the BusinessProfile system — a persistent memory layer that every AI interaction could read first. Started using it internally for agency work.",
          },
          {
            year: "Mid 2025",
            event: "Specialist agents",
            detail: "Added five specialist agents tuned for the specific questions founders actually ask: strategy, content, marketing, research, and tech.",
          },
          {
            year: "2026",
            event: "ELVQ launches",
            detail: "Early access open. The agency continues to run in parallel — feeding real client problems directly into the platform roadmap.",
          },
        ],
      },
      values: {
        eyebrow: "Principles",
        heading: "What we believe.",
        items: [
          {
            title: "Context over commands",
            description: "Generic AI gives generic answers. The only way to get useful output is to give the model real business context — and remember it. That's the entire premise of ELVQ.",
          },
          {
            title: "Restraint over feature bloat",
            description: "We will not ship ten half-finished things. We ship fewer things, properly. Every feature on the roadmap earns its place by making the core product more useful.",
          },
          {
            title: "Practitioners, not theorists",
            description: "The platform is built by someone running a client-facing agency. Every feature exists because we needed it ourselves — not because a product manager thought it sounded smart.",
          },
          {
            title: "Honest about what we are",
            description: "ELVQ is an early-stage product. We publish the roadmap, say what's shipping and when, and don't overpromise. If something isn't ready, we say so.",
          },
        ],
      },
      cta: {
        heading: "Work with us.",
        subheading: "Join the platform waitlist, or talk to us about what the agency can do for your business.",
        cta1: "Join the waitlist",
        cta2: "Talk to the agency",
      },
    },
    agency: {
      eyebrow: "Agency",
      headline: "Your growth arm.",
      headlineMuted: "Expert delivery at scale.",
      subheadline:
        "Eleviq Agency is done-for-you growth execution for Dutch founders, coaches, and professional service firms. Three retainer tiers. Strategy to execution. Built on the same platform we sell — so your data, decisions, and context carry through everything we do.",
      cta1: "Book a discovery call",
      cta2: "View retainer tiers",
      whyLabel: "Why Eleviq Agency",
      whyItems: [
        "Built on the same platform we sell",
        "Strategy and execution in one team",
        "No account managers between you and the work",
        "Monthly exit clause — no lock-in",
        "All retainers include platform access",
      ],
      whoWeWorkWith: {
        eyebrow: "Who we work with",
        heading: "Built for founders who are done doing marketing themselves.",
        audiences: [
          {
            type: "Founders & directors",
            description: "B2B companies between €500K–€5M revenue that need a marketing function but can't justify a full in-house team.",
          },
          {
            type: "Coaches & consultants",
            description: "Independent practitioners who need consistent content, a clear positioning, and a lead generation system.",
          },
          {
            type: "Professional service firms",
            description: "Law firms, accountants, clinics, and agencies that want growth without hiring a marketing director.",
          },
          {
            type: "Scale-up teams",
            description: "Fast-moving teams that need a growth partner to move at their pace and grow with them.",
          },
        ],
      },
      services: {
        eyebrow: "Services",
        heading: "What we execute for you.",
        subheading: "Every service runs through the Eleviq platform. Your BusinessProfile informs every piece of work — no generic output.",
        items: [
          {
            name: "Marketing strategy",
            items: ["ICP definition and audience mapping", "Positioning and messaging framework", "Channel mix and budget allocation", "Quarterly strategy reviews"],
          },
          {
            name: "Content & LinkedIn",
            items: ["Monthly editorial calendar", "Post writing and scheduling", "Profile optimisation", "Follower growth management"],
          },
          {
            name: "Website & conversion",
            items: ["Landing page design and build", "CRO audits and A/B testing", "SEO on-page optimisation", "Lead magnet creation"],
          },
          {
            name: "AI systems & automation",
            items: ["Workflow automation builds", "AI tool selection and integration", "Lead qualification systems", "Reporting dashboards"],
          },
        ],
      },
      tiers: {
        eyebrow: "Retainer tiers",
        heading: "Three levels of engagement.",
        subheading: "Start small and scale up. Every retainer includes access to the Eleviq platform. Month-to-month, cancel anytime.",
        mostPopular: "Most popular",
        priceNote: "All prices exclude BTW (VAT). Custom pricing available for multi-location or enterprise clients.",
        priceNoteContact: "Contact us",
        items: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            tagline: "Momentum without overhead",
            description: "For founders who need consistent marketing output without spending hours on it themselves.",
            items: ["Monthly strategy session (60 min)", "Content calendar — 8 LinkedIn posts/mo", "LinkedIn profile optimisation", "Quarterly funnel audit", "Access to Eleviq platform (Pro tier)"],
            cta: "Book a call",
            href: "/contact",
            highlight: false,
          },
          {
            name: "Grow",
            price: "€999",
            period: "/mo",
            tagline: "Full-stack growth execution",
            description: "For businesses that want a dedicated growth partner across strategy, content, and conversion.",
            items: ["Everything in Start", "Weekly execution sprints", "Email sequence copywriting", "Paid channel strategy", "Landing page optimisation", "Monthly performance report"],
            cta: "Book a call",
            href: "/contact",
            highlight: true,
          },
          {
            name: "Scale",
            price: "€2,250",
            period: "+/mo",
            tagline: "Dedicated growth partner",
            description: "For companies that need a senior growth function — strategy, execution, and systems — without the full-time hire.",
            items: ["Everything in Grow", "Dedicated growth strategist", "AI automation builds", "Website design & development", "Custom dashboard and reporting", "Monthly board-level review"],
            cta: "Book a call",
            href: "/contact",
            highlight: false,
          },
        ],
      },
      process: {
        eyebrow: "How it works",
        heading: "From call to results in four steps.",
        steps: [
          {
            step: "01",
            title: "Discovery call",
            description: "30 minutes. We diagnose where your growth is stuck, understand your goals, and determine which tier makes sense.",
          },
          {
            step: "02",
            title: "Strategy sprint",
            description: "In week one, we build your full strategy: ICP, positioning, content pillars, and channel plan. You approve it before we execute.",
          },
          {
            step: "03",
            title: "Execution",
            description: "We execute the plan. Every output is informed by your BusinessProfile in the Eleviq platform — not generic templates.",
          },
          {
            step: "04",
            title: "Review & compound",
            description: "Monthly reviews and quarterly strategy refinements. Your Decisions Log grows. The platform gets smarter. The agency gets faster.",
          },
        ],
      },
      platformBridge: {
        label: "Built on the platform",
        heading: "The agency runs on Eleviq.",
        headingSub: "So do you.",
        p: "Every retainer includes Pro access to the Eleviq platform. The same workspace we use to build your strategy is the workspace you use day-to-day. Your BusinessProfile feeds both. Your Decisions Log is shared. Nothing gets lost in handoffs.",
        cta1: "Book a discovery call",
        cta2: "Explore the platform",
      },
    },
    contact: {
      eyebrow: "Agency",
      headline: "Book a discovery call.",
      subheadline:
        "30 minutes. No pitch deck. A direct diagnosis of where your business growth is stuck — and an honest answer on whether we're the right fit.",
      whatWeCover: {
        label: "What we cover in the call",
        items: [
          "Where your current marketing and growth systems are breaking",
          "Whether your bottleneck is strategy, execution, or both",
          "Which Eleviq retainer tier makes sense for your stage and budget",
          "What a realistic 90-day outcome looks like for your business",
        ],
      },
      asyncText: "Prefer async? Email us directly.",
      form: {
        title: "Request a call",
        subtext: "We respond within one business day.",
      },
      retainerOverview: {
        label: "Retainer tiers",
        heading: "Three levels of engagement.",
        subheading: "All retainers include access to the Eleviq platform. Your growth data and strategy stay in one connected workspace.",
        mostPopular: "Most popular",
        tiers: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            description: "Momentum without overhead",
            items: ["Monthly strategy session", "Content calendar + 8 posts/mo", "LinkedIn growth management", "Quarterly funnel audit"],
            highlight: false,
          },
          {
            name: "Grow",
            price: "€999",
            period: "/mo",
            description: "Full-stack growth execution",
            items: ["Everything in Start", "Weekly execution sprints", "Email sequence copywriting", "Paid channel strategy", "Landing page optimisation"],
            highlight: true,
          },
          {
            name: "Scale",
            price: "€2,250",
            period: "+/mo",
            description: "Dedicated growth partner",
            items: ["Everything in Grow", "Dedicated growth strategist", "AI automation builds", "Website design & development", "Monthly board-level reporting"],
            highlight: false,
          },
        ],
      },
    },
    contactForm: {
      name: "Name",
      namePlaceholder: "Julian Peters",
      company: "Company",
      companyPlaceholder: "Eleviq BV",
      email: "Email",
      emailPlaceholder: "julian@eleviq.nl",
      tierLabel: "Retainer you're considering",
      tierPlaceholder: "Select a tier…",
      tierOptions: [
        { value: "start", label: "Start — €499/mo" },
        { value: "grow", label: "Grow — €999/mo" },
        { value: "scale", label: "Scale — €2,250+/mo" },
        { value: "unsure", label: "Not sure yet" },
      ],
      challengeLabel: "What's your biggest growth challenge right now?",
      challengePlaceholder: "We're struggling to generate consistent leads from LinkedIn. We've tried…",
      submitButton: "Request a discovery call",
      submitting: "Sending…",
      fineprint: "We respond within one business day. No sales pressure — just a diagnosis of whether we're the right fit.",
      error: "Something went wrong. Email us directly at",
      successBadge: "Request received",
      successHeading: "We'll respond within one business day.",
      successP: "You'll hear from us at {email}. If you'd prefer a faster response, email us directly at",
    },
    platform: {
      eyebrow: "Platform",
      soonBadge: "Coming soon",
      headline: "The only AI workspace that",
      headlineMuted: "remembers your business.",
      subheadline:
        "Five specialist agents — Strategy, Content, Marketing, Research, and Tech — each reading your BusinessProfile before every answer. Not a chatbot. A system that compounds every time you use it.",
      cta1: "Join the waitlist",
      cta2: "Meet the agents",
      problem: {
        eyebrow: "The problem",
        heading: "Generic AI tools don't know your business.",
        p1: "Every time you open ChatGPT or any general AI tool, you start from zero. You re-explain your target audience, your brand voice, your competitive landscape, your current priorities.",
        p2: "And when you get an answer, it's built for an average business in an average market — not yours. The output is competent, generic, and immediately obvious to anyone who reads it.",
        p3: "Eleviq solves this by keeping your context persistent, your agents specialised, and your work connected across every session.",
      },
      howItWorks: {
        eyebrow: "How it works",
        heading: "Set it up once.",
        headingSub: "It compounds from there.",
        steps: [
          {
            step: "01",
            title: "Set up your BusinessProfile",
            description: "Spend 10 minutes describing your business, your goals, your audience, and your brand voice. This becomes the shared brain every agent draws from.",
          },
          {
            step: "02",
            title: "Choose the right agent",
            description: "Strategy agent for frameworks and positioning. Content for writing. Marketing for campaigns. Research for intelligence. Tech for systems. Each one specialised — not a general chat interface.",
          },
          {
            step: "03",
            title: "Work, log, compound",
            description: "Run sessions. Log key decisions. The workspace gets smarter with every interaction. What you build today becomes context for everything you do next.",
          },
        ],
      },
      agents: {
        eyebrow: "Specialist agents",
        heading: "Five agents. Each built",
        headingSub: "for a specific job.",
        subheading: "Not one general assistant that does everything average. Five specialists that do their job exceptionally — grounded in your business.",
        outputsLabel: "Outputs",
        items: [
          {
            id: "01",
            name: "Strategy",
            tagline: "Positions your business and builds the framework.",
            description: "Reads your BusinessProfile, recent decisions, and market context to produce positioning frameworks, ICP definitions, growth models, and strategic priorities — tuned to your actual business, not a generic archetype.",
            outputs: ["Positioning statement", "ICP definition", "Growth framework", "Quarterly priorities"],
          },
          {
            id: "02",
            name: "Content",
            tagline: "Writes in your voice. At volume.",
            description: "Grounded in your story, your industry, and your BusinessProfile. Produces LinkedIn posts, newsletters, website copy, and email sequences that sound like you wrote them — not like they came from a template.",
            outputs: ["LinkedIn posts", "Newsletter drafts", "Website copy", "Email sequences"],
          },
          {
            id: "03",
            name: "Marketing",
            tagline: "Builds the plan and manages the funnel.",
            description: "Designs campaigns, audits your current funnel, recommends channel mix, and delivers structured marketing plans. Works from your real constraints — budget, team size, market — not idealized scenarios.",
            outputs: ["Campaign plans", "Funnel audits", "Channel strategy", "Launch briefs"],
          },
          {
            id: "04",
            name: "Research",
            tagline: "Delivers intelligence, not raw data.",
            description: "Scans markets, competitors, trends, and customer signals. Returns structured briefings you can act on immediately — not a wall of text to parse yourself.",
            outputs: ["Competitor analysis", "Market briefings", "Trend reports", "Audience insights"],
          },
          {
            id: "05",
            name: "Tech",
            tagline: "Designs the systems behind your growth.",
            description: "Scopes AI automations, selects tools, designs workflows, and builds implementation plans for the technical infrastructure your business needs — matched to your capability level.",
            outputs: ["Automation blueprints", "Tool comparisons", "Workflow designs", "AI integration plans"],
          },
        ],
      },
      differentiators: {
        eyebrow: "The system",
        heading: "Why this is different",
        headingSub: "from every AI tool you've tried.",
        items: [
          {
            title: "BusinessProfile",
            description: "A persistent profile for your company. Every agent reads it before responding. Set it once — it informs every answer, forever. No re-explaining who you are, what you do, or who you serve.",
            detail: "Name, description, target audience, brand voice, current goals, main challenges, and recent context. As your business evolves, so does the profile.",
          },
          {
            title: "Decisions Log",
            description: "Record the key choices you've made. Every agent can reference prior decisions to keep advice consistent. Your positioning decision from January shapes the content strategy in October.",
            detail: "Log any decision: strategic pivots, product choices, pricing changes, target market shifts. Context compounds.",
          },
          {
            title: "Cross-agent memory",
            description: "Switch between agents mid-project. Context carries through every session and across every agent. The Content agent knows what the Strategy agent recommended.",
            detail: "No manual handoffs. No copy-pasting context. The workspace is one coherent system, not five separate chatbots.",
          },
        ],
      },
      pricing: {
        eyebrow: "Pricing",
        heading: "Free to try. Built to grow with you.",
        subheading: "Start free. Upgrade when you need full access. No credit card required to join the waitlist.",
        mostTeams: "Most teams start here",
        plans: [
          {
            tier: "Free",
            price: "€0",
            period: "forever",
            description: "Learn what specialist AI looks like.",
            items: ["3 agents (Strategy, Content, Marketing)", "25 messages per month", "BusinessProfile — 3 fields", "Decisions Log — 5 entries"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: false,
          },
          {
            tier: "Pro",
            price: "€29",
            period: "/mo",
            description: "The full workspace for serious founders.",
            items: ["All 5 agents", "Unlimited messages", "Full BusinessProfile + file uploads", "Unlimited Decisions Log", "Cross-agent memory", "Output export"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: true,
          },
          {
            tier: "Builder",
            price: "€99",
            period: "/mo",
            description: "For power users and development teams.",
            items: ["Everything in Pro", "Opus model (Claude 3 Opus equivalent)", "Eleviq Flow automations", "API access", "Unlimited workspaces", "Priority support"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: false,
          },
        ],
        agencyNote: "Agency clients:",
        agencyNoteText: "All Eleviq Agency retainers include Pro platform access at no extra cost.",
        agencyNoteLink: "See retainer tiers →",
      },
      cta: {
        heading: "Be first in.",
        p: "Early access opens to the waitlist in order. The founders on the list now will shape the V1 product.",
        cta1: "Join the waitlist",
        cta2: "Explore agency services",
      },
    },
    pricing: {
      eyebrow: "Pricing",
      headline: "Two ways to grow.",
      headlineMuted: "One right fit for you.",
      subheadline:
        "Use the platform yourself and stay in control — or hand growth execution to the agency and focus on your business. Both options run on the same infrastructure.",
      whichPath: {
        diy: {
          label: "Platform — DIY",
          heading: "You run it yourself.",
          p: "Log in, run strategy sessions, generate content, manage decisions. Five specialist agents with full context about your business — available any time, no scheduling required.",
          items: [
            "You have time to engage with strategy and content",
            "You want to stay hands-on with the output",
            "You're comfortable directing AI tools yourself",
            "You want the lowest monthly cost",
            "You're testing the water before committing more",
          ],
          from: "From €0 — upgrades to €29/mo",
        },
        dfy: {
          label: "Agency — Done for you",
          heading: "We run it for you.",
          p: "We take strategy and execution off your plate. You review, approve, and focus on your clients and product. Every output is informed by your BusinessProfile — not built from scratch each time.",
          items: [
            "You're too busy to do marketing consistently yourself",
            "You've tried content before and it never stuck",
            "You want a strategic partner, not just a tool",
            "You need results within weeks, not months of learning",
            "You want accountability built into the engagement",
          ],
          from: "From €499/mo · Pro platform included",
        },
      },
      platformSection: {
        eyebrow: "Platform",
        heading: "Use ELVQ yourself.",
        subheading: "Five specialist agents that know your business. Start free — no credit card required. Waitlist members get founding pricing.",
        mostPopular: "Most popular",
        plans: [
          {
            tier: "Free",
            price: "€0",
            period: "forever",
            description: "Explore what specialist AI looks like before committing.",
            items: ["3 agents (Strategy, Content, Marketing)", "25 messages per month", "BusinessProfile — 3 fields", "Decisions Log — 5 entries"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: false,
          },
          {
            tier: "Pro",
            price: "€29",
            period: "/mo",
            description: "The full workspace for founders who want results now.",
            items: ["All 5 specialist agents", "Unlimited messages", "Full BusinessProfile + file uploads", "Unlimited Decisions Log", "Cross-agent memory", "Output export"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: true,
            badge: "Most popular",
          },
          {
            tier: "Builder",
            price: "€99",
            period: "/mo",
            description: "For power users and teams that want full platform depth.",
            items: ["Everything in Pro", "Advanced model (Opus equivalent)", "ELVQ Flow automations", "API access", "Unlimited workspaces", "Priority support"],
            cta: "Join waitlist",
            href: "/waitlist",
            highlight: false,
          },
        ],
      },
      agencySection: {
        eyebrow: "Agency",
        heading: "We run your growth.",
        subheading: "Done-for-you execution for NL founders and professional service firms. Month-to-month, cancel anytime. All retainers include Pro platform access.",
        note: "All agency retainers are month-to-month. 30-day cancellation notice. NL-based clients only.",
        tiers: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            tagline: "Momentum without overhead.",
            description: "For founders who need consistent marketing output and a strategic sounding board — without spending hours executing it themselves.",
            items: ["Monthly strategy session (60 min)", "8 LinkedIn posts per month", "LinkedIn profile optimisation", "Quarterly funnel audit", "Pro platform access included"],
            cta: "Book a discovery call",
            href: "/contact",
            highlight: false,
          },
          {
            name: "Grow",
            price: "€999",
            period: "/mo",
            tagline: "Full-stack growth execution.",
            description: "For businesses that want a dedicated growth partner handling strategy, content, and conversion — end to end.",
            items: ["Everything in Start", "Weekly execution sprints", "Email sequence copywriting", "Paid channel strategy", "Landing page optimisation", "Monthly performance report"],
            cta: "Book a discovery call",
            href: "/contact",
            highlight: true,
            badge: "Most chosen",
          },
          {
            name: "Scale",
            price: "€2,250",
            period: "+/mo",
            tagline: "A senior growth function, on retainer.",
            description: "For companies that need strategy, execution, and systems at the level of a full-time hire — without the fixed overhead.",
            items: ["Everything in Grow", "Dedicated growth strategist", "AI automation builds", "Website design & development", "Custom dashboard and reporting", "Monthly board-level review"],
            cta: "Book a discovery call",
            href: "/contact",
            highlight: false,
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        heading: "Common questions.",
        subheading: "Still unsure which path fits? Book a free 30-minute discovery call — we'll tell you honestly.",
        cta: "Book a call",
        items: [
          {
            q: "What's the difference between the platform and the agency?",
            a: "The platform is a DIY AI workspace — you use it yourself to run strategy sessions, create content, and manage decisions. The agency is done-for-you: we execute your growth strategy for you, using the same platform as our infrastructure.",
          },
          {
            q: "Can I use both?",
            a: "Yes, and many clients do. Every agency retainer includes Pro platform access, so if you start with the agency, you already have the full workspace. Some clients start on the platform independently, then add agency support as they grow.",
          },
          {
            q: "Which option is better for an early-stage founder?",
            a: "If you have the time and want to stay hands-on with your strategy and content, start with the platform (Pro at €29/mo). If you're already stretched and need output flowing without your involvement, the agency Start tier (€499/mo) is designed for that.",
          },
          {
            q: "Is there a contract or minimum commitment on the agency?",
            a: "Month-to-month by default. There's no lock-in. We operate on rolling retainers — you can upgrade, downgrade, or cancel with 30 days' notice.",
          },
          {
            q: "When does the platform launch publicly?",
            a: "We're in early access. Join the waitlist and you'll get access before public launch — along with founding pricing, which is locked in for as long as you stay subscribed.",
          },
          {
            q: "Is the agency only for Dutch companies?",
            a: "Currently yes — our agency work is focused on NL-based founders, coaches, and professional service firms. The platform is available globally.",
          },
        ],
      },
      cta: {
        heading: "Not sure yet?",
        p: "Start free on the platform, or book a 30-minute call with the agency. No pitch, no pressure — just an honest conversation about what makes sense.",
        cta1: "Try the platform free",
        cta2: "Talk to the agency",
      },
    },
    roadmap: {
      eyebrow: "Roadmap",
      headline: "Built in public.",
      subheadline:
        "This is what ELVQ can do right now, what ships next, and where the platform is headed. No hype — just an honest picture of where we are and what we're building toward.",
      status: {
        agentsLive: "Agents live today",
        v1Features: "V1 features in progress",
        firstPaidPlans: "First paid plans",
        earlyAccess: "Early access open",
      },
      shipped: {
        badge: "Live now",
        heading: "What's shipped.",
        subheading: "The core platform is live and working. These features are available to all early access users today.",
        items: [
          {
            item: "BusinessProfile",
            description: "A persistent profile for your company that every agent reads before responding. Set it once — it informs every answer from that point forward.",
          },
          {
            item: "5 specialist agents",
            description: "Strategy, Content, Marketing, Research, and Tech — each built for a specific domain of running a business, not a generic chat interface.",
          },
          {
            item: "Decisions Log",
            description: "Record the calls you've made. Agents reference your past decisions to keep advice consistent and avoid contradicting earlier direction.",
          },
          {
            item: "Cross-agent memory",
            description: "Context carries through every session and across agents. No re-explaining who you are or what you're building — ever.",
          },
          {
            item: "Secure workspace",
            description: "Full account management, session security, and a private workspace where your business data stays yours.",
          },
          {
            item: "Focused workspace UI",
            description: "A clean, dark interface designed for thinking and execution — not a chat playground with novelty features on top.",
          },
        ],
      },
      v1: {
        badge: "Coming next · Q2–Q3 2026",
        heading: "V1 — The complete workspace.",
        subheading: "The six features that take ELVQ from early access to a fully launched product. Waitlist members get access first.",
        items: [
          {
            item: "Paid plans",
            description: "Free, Pro, and Builder tiers — upgrade or cancel anytime. Early waitlist members get priority access and founding pricing.",
            quarter: "Q2 2026",
          },
          {
            item: "File uploads to BusinessProfile",
            description: "Upload your pitch deck, brand guide, or strategy doc. Agents read it before answering, so output is grounded in your actual assets.",
            quarter: "Q2 2026",
          },
          {
            item: "Output preview",
            description: "See a live preview of posts, emails, and briefs before saving or exporting — no copy-pasting into a separate editor.",
            quarter: "Q2 2026",
          },
          {
            item: "Export to clipboard / markdown",
            description: "Copy any output with formatting intact for immediate use in your own tools. One click, ready to paste.",
            quarter: "Q3 2026",
          },
          {
            item: "Conversation search",
            description: "Find any past session, output, or decision instantly. No scrolling back through months of threads.",
            quarter: "Q3 2026",
          },
          {
            item: "Mobile workspace",
            description: "A properly designed mobile experience — not a shrunken desktop view. Usable on the go without friction.",
            quarter: "Q3 2026",
          },
        ],
      },
      v2: {
        badge: "V2 — 2027",
        heading: "The growth platform.",
        subheading: "After V1 ships, ELVQ becomes the connective tissue of your entire growth operation — automations, teams, and deeper integrations.",
        items: [
          {
            item: "ELVQ Flow — automations",
            description: "Schedule recurring tasks, trigger agents on events, and automate your content calendar without manual input.",
          },
          {
            item: "Team workspaces",
            description: "Invite colleagues, assign tasks to agents, and collaborate on a shared BusinessProfile.",
          },
          {
            item: "Deeper agent memory",
            description: "Longer memory windows, stronger recall of past sessions, and recommendations that adapt over time.",
          },
          {
            item: "Additional agents",
            description: "Sales, Finance, Legal, and Operations agents currently in design. Built the same way — specialist, not generic.",
          },
          {
            item: "API & integrations",
            description: "Connect ELVQ to the tools you already use and build custom workflows on top of the agent layer.",
          },
        ],
      },
      v3: {
        badge: "V3 — Long horizon",
        heading: "The long horizon.",
        subheading: "Where we intend to go — shaped by what we learn from V1 and V2 users. These are directions, not commitments.",
        items: [
          "Mobile app (iOS & Android)",
          "Adaptive intelligence — agents that improve on your patterns over time",
          "Social scheduling and direct publishing",
          "CRM and pipeline integrations",
          "White-label access for agencies and partners",
        ],
      },
      cta: {
        heading: "Be first in line.",
        p: "Waitlist members get early access to V1 and founding pricing — before public launch.",
        cta1: "Join the waitlist",
        cta2: "Explore the platform",
      },
    },
    waitlist: {
      eyebrow: "Platform · Coming soon",
      headline: "Be first into the workspace that remembers your business.",
      subheadline:
        "Eleviq is a specialist AI workspace for Dutch founders, coaches, and consultants. Five agents — Strategy, Content, Marketing, Research, Tech — each reading your BusinessProfile before every answer. Not a chatbot. A system that compounds.",
      whatYouGet: "What you're getting access to",
      agentSuffix: "Agent",
      agents: [
        {
          name: "Strategy",
          role: "Synthesises your BusinessProfile to produce positioning, ICP definitions, and growth frameworks.",
        },
        {
          name: "Content",
          role: "Writes LinkedIn posts, newsletters, and copy grounded in your actual story — not generic filler.",
        },
        {
          name: "Marketing",
          role: "Builds campaigns, audits your funnel, and delivers channel strategies tuned to your market.",
        },
        {
          name: "Research",
          role: "Scans markets, competitors, and trends and returns structured briefings you can act on.",
        },
        {
          name: "Tech",
          role: "Designs automations, selects tools, and scopes AI integrations matched to your capabilities.",
        },
      ],
      whatMakesItDifferent: "What makes it different",
      features: [
        {
          label: "BusinessProfile",
          description: "Every agent reads a persistent profile of your business before answering. No re-explaining.",
        },
        {
          label: "Decisions Log",
          description: "Record key choices. Every agent references prior decisions so advice stays consistent.",
        },
        {
          label: "Cross-agent memory",
          description: "Switch between agents mid-project. Context carries through every session.",
        },
      ],
    },
    waitlistForm: {
      name: "Name",
      namePlaceholder: "Julian Peters",
      email: "Email",
      emailPlaceholder: "julian@company.com",
      challengeLabel: "What's your biggest marketing challenge right now?",
      challengePlaceholder: "We struggle to generate consistent leads from LinkedIn. Our content doesn't convert…",
      submitButton: "Join the waitlist",
      submitting: "Joining…",
      fineprint: "Free forever · No credit card required · Early access in order of signup",
      error: "Something went wrong. Email us at",
      successBadge: "You're on the list",
      successHeading: "We'll reach out as soon as access opens.",
      successP: "Early access goes to the waitlist in order. You'll receive a confirmation at",
    },
    insights: {
      eyebrow: "Insights",
      headline: "Thinking out loud.",
      subheadline:
        "Practical writing on AI, growth strategy, and building a business that compounds. No recycled advice — only what we've tested in real client work.",
      readCta: "Read →",
      topics: "Topics",
    },
  },

  nl: {
    nav: {
      platform: "Platform",
      agency: "Agency",
      roadmap: "Roadmap",
      insights: "Inzichten",
      pricing: "Prijzen",
      contact: "Contact",
      joinWaitlist: "Aanmelden voor wachtlijst",
    },
    footer: {
      tagline: "Slimme Systemen. Echte Impact.",
      description:
        "Specialistische agents, persistent geheugen en echte strategische uitkomsten. Gratis beginnen.",
      product: "Product",
      company: "Bedrijf",
      links: {
        about: "Over ons",
        agency: "Agency",
        insights: "Inzichten",
        contact: "Contact",
        privacy: "Privacy",
        terms: "Voorwaarden",
      },
      copyright: "Alle rechten voorbehouden.",
    },
    announcement: {
      badge: "Web App — Binnenkort beschikbaar.",
      text: "Vroege toegang gaat als eerste naar de wachtlijst.",
      cta: "Aanmelden voor wachtlijst →",
      dismiss: "Melding sluiten",
    },
    hero: {
      badge: "Web App",
      badgeSoon: "Binnenkort",
      eyebrow: "Slimme Systemen. Echte Impact.",
      headline: "De enige AI-werkplek die jouw bedrijf onthoudt.",
      subheadline:
        "Specialistische agents die jouw profiel en recente beslissingen lezen vóór elk antwoord. Scherper in maand zes dan in maand één.",
      ctaPrimary: "Aanmelden voor wachtlijst",
      ctaSecondary: "Zie hoe het werkt",
      fineprint:
        "Altijd gratis · Geen creditcard vereist · Vijf specialistische agents",
    },
    home: {
      problem: {
        line1: "Elke AI-chat begint van nul.",
        line2: "Jouw bedrijf niet.",
        p1: "ChatGPT weet niet wat jouw marketingconsultant vorige dinsdag aan jouw prijsadviseur heeft verteld. Standaard Claude herinnert zich de strategische koerswijziging van afgelopen maart niet. Elke sessie begint van nul, zelfs binnen hetzelfde project.",
        p2: "ELVQ onderhoudt een persistent BusinessProfile en beslissingenlog. Elke specialistische agent leest jouw volledige context vóór het eerste woord. Hoe langer je het gebruikt, hoe nauwkeuriger het wordt.",
      },
      builtFor: {
        eyebrow: "Gebouwd voor",
        heading: "Niet voor iedereen.",
        headingMuted: "Precies goed voor sommigen.",
        audiences: [
          {
            label: "MKB-ondernemers",
            descriptor: "€250K–€5M omzet",
            description:
              "Je draagt te veel hoeden. Marketing wordt achtergesteld als de omzet tegenvalt. Je hebt strategie en content nodig die voortgang boeken zonder extra personeel.",
            fits: [
              "Nog geen fulltime marketingaanstelling",
              "Positioneringsbeslissingen alleen nemen",
              "LinkedIn is je voornaamste acquisitiekanaal",
              "Beslissingen snel genomen, context sneller verloren",
            ],
          },
          {
            label: "Consultants & coaches",
            descriptor: "Zelfstandige beroepsbeoefenaars",
            description:
              "Jij verkoopt expertise. Je content moet dat weerspiegelen — specifiek, op schaal, in jouw stem. Geen template dat klinkt als iedereen in jouw niche.",
            fits: [
              "Jij bent het merk — consistentie telt",
              "Content nodig die klinkt alsof jij het schreef",
              "Positionering tegenover andere specialisten",
              "Maandelijks retainermodel of projectmatig",
            ],
          },
          {
            label: "Professionele dienstverleners",
            descriptor: "Juridisch, financieel, advies, zorg",
            description:
              "Groei was altijd doorverwijzingsgedreven. Dat verandert. Je hebt een herhaalbaar marketingsysteem nodig zonder het risico iemand aan te nemen die jouw sector niet begrijpt.",
            fits: [
              "Doorverwijzingen vertragen of begrenzen de groei",
              "Geen marketingfunctie aanwezig",
              "Senior team kan content niet handmatig bijhouden",
              "Compliance-gevoelig — nauwkeurige toon vereist",
            ],
          },
        ],
      },
      howItWorks: {
        eyebrow: "Hoe het werkt",
        heading: "Drie stappen. Eén samengesteld systeem.",
        steps: [
          {
            number: "01",
            title: "Bouw je BusinessProfile",
            body: "Beschrijf je bedrijf, upload je plan, definieer je doelgroep en prijsstelling. Elke agent leest dit vóór het eerste woord. Hoe rijker het profiel, hoe scherper de uitkomst.",
          },
          {
            number: "02",
            title: "Schakel specialistische agents in",
            body: "Vijf agents, elk met gerichte expertise. Marketing leest wat de Offer Architect heeft gebouwd. Strategie leest het beslissingenlog. Context is altijd actueel.",
          },
          {
            number: "03",
            title: "Zie hoe het groeit",
            body: "Elke beslissing wordt gelogd. Elke upload blijft in context. Elke sessie is scherper dan de vorige. Niets reset als je het tabblad sluit.",
          },
        ],
      },
      agents: {
        eyebrow: "De agents",
        heading: "Vijf specialisten. Eén gedeeld geheugen.",
        subheading:
          "Elke agent heeft een gerichte scope. Al deze agents lezen hetzelfde BusinessProfile en beslissingenlog vóór ze antwoorden.",
        items: [
          {
            name: "Business Strategy Advisor",
            role: "Prijsstelling, positionering, groeibeslissingen",
            detail:
              "Je on-demand strategische co-piloot. Gefundeerde antwoorden met trade-offs en een uitvoeringsplan, niet alleen een lijst met opties.",
          },
          {
            name: "Offer Architect",
            role: "Aanbodsontwerp, verpakking, waardepropositie",
            detail:
              "Zet een ruw dienstenmenu om in een helder, koopbaar aanbod. Leest je BusinessProfile vóór het herstructureren van een enkele tier.",
          },
          {
            name: "Marketing & Content Strategist",
            role: "LinkedIn, nieuwsbrieven, campagnes",
            detail:
              "Afgestemd op jouw pijlers, trechterslagen en een premium toon. Leest wat de Offer Architect heeft gebouwd vóór het opstellen.",
          },
          {
            name: "Finance & Profit Optimizer",
            role: "Marges, prijsberekeningen, terugkerende inkomsten",
            detail:
              "Adviseert over de paar getallen die er echt toe doen. Spreekt in unit economics, niet in gevoel.",
          },
          {
            name: "Sales Growth Engine",
            role: "Trechterdiagnose, scripts, DM's, follow-ups",
            detail:
              "Diagnosticeert waar je pipeline breekt en schrijft de exacte berichten om het te repareren, in een premium toon.",
          },
        ],
        moreAgents:
          "Meer in de bibliotheek: Operaties & Automatisering, Klantsucces, Investeerders & Pitch Coach, Team & Aanwerving, en meer. Groeit met elke release.",
      },
      twoDelivery: {
        eyebrow: "Twee leveringskanalen",
        heading: "Één merk. Twee manieren om te groeien.",
        agency: {
          label: "Agency",
          heading: "Voor jou gedaan.",
          p: "Premium groeispartner voor het MKB. Expertlevering bij €499–€2.250/mo retainers, of eenmalige projecten vanaf €500. Marketing, web, AI-automatisering en strategie, uitgevoerd door ons.",
          services: [
            "Marketingstrategie en uitvoering",
            "Website design en ontwikkeling",
            "AI-systemen en automatisering",
            "Groeiadvies en strategie",
          ],
          cta: "Boek een kennismakingsgesprek",
        },
        platform: {
          label: "Platform",
          heading: "Met AI gedaan.",
          p: "Dezelfde strategische expertise ingebed in software, vanaf €29/mo. Bouw je BusinessProfile, schakel specialistische agents in, log beslissingen. Het platform groeit in de loop van de tijd.",
          services: [
            "5 specialistische AI agents (bibliotheek groeit)",
            "Persistent BusinessProfile en geheugen",
            "Beslissingenlog met agent-overschrijdende context",
            "ELEVIQ Flow automatiseringen (Builder tier)",
          ],
          cta: "Aanmelden voor wachtlijst",
        },
        flywheel: {
          label: "Het vliegwiel",
          text: "Elke agency-casestudy wordt platformbewijs. Elke platformgebruiker die DIY ontgroeit wordt een agencyprospect bij vrijwel geen kosten. De twee armen voeden elkaar zonder betaalde acquisitie.",
        },
      },
      socialProof: {
        eyebrow: "Wat klanten zeggen",
        heading: "Resultaten die voor zichzelf spreken.",
        testimonials: [
          {
            quote:
              "Eindelijk AI-output die echt klinkt als ik. Ik stopte met elke post herschrijven zodra mijn BusinessProfile goed was ingesteld.",
            name: "Sophie van den Berg",
            role: "Marketingconsultant",
            company: "Amsterdam",
            initial: "S",
          },
          {
            quote:
              "De strategiesessies alleen al zijn het waard. Het leest mijn volledige context vóór het antwoorden — geen opwarming, geen herhaling. Gewoon direct inzicht.",
            name: "Mark Hendriks",
            role: "Directeur",
            company: "Hendriks Advies",
            initial: "M",
          },
          {
            quote:
              "We hadden een groeispartner nodig die ons tempo bijhoudt. Binnen de eerste maand had de agency onze positionering vastgelegd, LinkedIn aan de gang en de trechter in kaart gebracht.",
            name: "Lisa de Vries",
            role: "Oprichter",
            company: "Studio Bloom",
            initial: "L",
          },
        ],
      },
      comparison: {
        eyebrow: "De echte vraag",
        heading: "ELVQ vs. een fractional CMO.",
        subheading:
          "Je hebt waarschijnlijk beiden afgewogen. Hier is een eerlijk antwoord — zonder spin.",
        colElvq: "ELVQ Platform",
        colCmo: "Fractional CMO",
        rows: [
          { dimension: "Maandelijkse kosten", elvq: "€29–99", cmo: "€3.000–8.000", highlight: true },
          { dimension: "Beschikbaarheid", elvq: "24/7, direct", cmo: "Alleen geplande uren", highlight: false },
          { dimension: "Context & geheugen", elvq: "Persistent — groeit in de loop van de tijd", cmo: "Elke sessie opnieuw ingeleid", highlight: true },
          { dimension: "Tijd tot waarde", elvq: "Dezelfde sessie", cmo: "4–6 weken onboarding", highlight: false },
          { dimension: "Uitvoering", elvq: "Jij voert uit, AI begeleidt", cmo: "Zij voeren voor jou uit", highlight: false },
          { dimension: "Schaalt met gebruik", elvq: "Onbeperkt bij vaste kosten", cmo: "Meer output = meer uren = meer kosten", highlight: true },
          { dimension: "Senior oordeel", elvq: "Gestructureerd, niet intuïtief", cmo: "15 jaar aan patroonherkenning", highlight: false },
        ],
        footnote:
          "Het platform is voor ondernemers die zelf marketing uitvoeren en het scherper willen doen. De agency is voor ondernemers die uitvoering volledig van hun bord willen. Een fractional CMO heeft zin bij €5M+ als je een interne functie wilt opbouwen en beheren.",
        footnoteLink: "Volledig overzicht →",
      },
      pricing: {
        eyebrow: "Prijzen",
        heading: "Begin gratis. Schaal op wanneer klaar.",
        fullBreakdown: "Volledig overzicht →",
        plans: [
          {
            tier: "Gratis",
            description: "Ontdek het platform. Ervaar hoe agent-overschrijdend geheugen aanvoelt.",
            price: "€0",
            note: "altijd",
            cta: "Begin gratis",
            href: "/waitlist",
            accent: false,
            badge: null,
          },
          {
            tier: "Pro",
            description: "Volledig geheugen, alle 5 agents, bestandsuploads naar BusinessProfile, onbeperkte berichten.",
            price: "€29",
            note: "per maand",
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            accent: true,
            badge: "De meeste teams beginnen hier",
          },
          {
            tier: "Builder",
            description: "Opus model, ELEVIQ Flow automatiseringen, API-toegang, onbeperkte werkruimtes.",
            price: "€99",
            note: "per maand",
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            accent: false,
            badge: null,
          },
        ],
      },
      finalCta: {
        eyebrow: "Begin nu",
        heading: "Klaar om je AI-werkplek te bouwen?",
        subheading: "Altijd gratis. Pro wanneer je het volledige geheugen en alle vijf agents nodig hebt.",
        cta1: "Aanmelden voor wachtlijst",
        cta2: "Verken het platform",
        fineprint: "Geen creditcard vereist · Gratis plan verloopt nooit",
      },
    },
    about: {
      eyebrow: "Over ons",
      headline: "Gebouwd door een beoefenaar.",
      headlineSub: "Niet door een prompt engineer.",
      subheadline:
        "ELVQ bestaat omdat generieke AI-tools faalden in de echte wereld. Ze waren krachtig in demo's en nutteloos in klantwerk — niet omdat de modellen slecht waren, maar omdat ze geen herinnering hadden van wie je was of wat je probeerde te bouwen.",
      founder: {
        title: "Julian Peters",
        role: "Oprichter — ELVQ",
        p1: "Ik begon als groeiconsultant voor Nederlandse ondernemers, coaches en professionele dienstverleners. Het werk had altijd dezelfde structuur: help ze duidelijkheid krijgen over hun positionering, bouw een contentsysteem op en zet dat om in consistente omzet.",
        p2: "Toen AI-tools volwassen genoeg werden om nuttig te zijn, begon ik ze te integreren in klantworkflows. De resultaten waren frustrerend op een specifieke manier — de modellen waren capabel, maar ze wisten niet wie de klant was. Elke sessie begon met een muur van context. Elke output moest worden gecorrigeerd voor toon, doelgroep en situatie.",
        p3: "Ik heb ELVQ gebouwd om dat op te lossen. Het BusinessProfile-systeem betekent dat agents je bedrijf kennen vóór ze antwoorden — je markt, je stem, je huidige prioriteiten, je eerdere beslissingen. De output is nuttig vanaf het eerste bericht.",
        p4: "De agency draait nog steeds. Dat is opzettelijk. Elke week klantwerk stroomt direct door in wat we vervolgens bouwen op het platform.",
        currentlyLabel: "Op dit moment",
        currentlyItems: [
          "ELVQ Agency runnen — NL klantwerk",
          "Het ELVQ platform bouwen",
          "Gevestigd in Nederland",
        ],
        linkedIn: "LinkedIn ↗",
      },
      model: {
        eyebrow: "Het model",
        heading: "Waarom we de agency en het platform samen runnen.",
        p1: "De meeste softwarebedrijven verliezen het contact met het probleem dat ze oorspronkelijk oplosten. Ze stoppen met klanten te spreken. Productbeslissingen worden genomen in vergaderzalen in plaats van op klantgesprekken. De kloof tussen wat het product doet en wat gebruikers echt nodig hebben wordt elk kwartaal groter.",
        p2: "Het runnen van een actieve agency voorkomt dat. Elke week worden dezelfde tools die we uitbrengen gebruikt op echte klantproblemen met echte commerciële druk. Als iets moeilijk te gebruiken is of zwakke output produceert, voelen we dat direct — niet in een supportticket zes maanden later.",
        p3: "De agencyclanten vertellen ons ook wat er ontbreekt. De integraties, de workflows, de randgevallen. De ELVQ platformroadmap is in wezen een geprioriteerde lijst van dingen die opdoken in klantwerk en niet goed genoeg konden worden opgelost zonder ze goed te bouwen.",
        rulePrefix: "De regel die we volgen:",
        rule: "Niets wordt naar het platform uitgebracht tenzij het eerst in agencywerk is getest. Geen hypothetische functies. Geen oplossing zonder een geverifieerd probleem.",
      },
      timeline: {
        eyebrow: "Tijdlijn",
        heading: "Hoe we hier zijn gekomen.",
        items: [
          {
            year: "2023",
            event: "Agency opgericht",
            detail: "Begon met werken voor Nederlandse ondernemers en coaches op het gebied van groeistrategie, content en LinkedIn. Eerste klanten binnen 90 dagen.",
          },
          {
            year: "2024",
            event: "Het AI-probleem",
            detail: "Begon AI-tools te integreren in klantwerk. Elke keer hetzelfde probleem: de tools waren krachtig maar amnesisch. Elke sessie begon van nul.",
          },
          {
            year: "Begin 2025",
            event: "Eerste prototype",
            detail: "Bouwde het BusinessProfile-systeem — een persistent geheugenlaag die elke AI-interactie eerst kon lezen. Begon het intern te gebruiken voor agencywerk.",
          },
          {
            year: "Midden 2025",
            event: "Specialistische agents",
            detail: "Vijf specialistische agents toegevoegd, afgestemd op de specifieke vragen die ondernemers stellen: strategie, content, marketing, onderzoek en technologie.",
          },
          {
            year: "2026",
            event: "ELVQ gelanceerd",
            detail: "Vroege toegang geopend. De agency blijft parallel draaien — echte klantproblemen worden direct in de platformroadmap gevoed.",
          },
        ],
      },
      values: {
        eyebrow: "Principes",
        heading: "Wat we geloven.",
        items: [
          {
            title: "Context boven opdrachten",
            description: "Generieke AI geeft generieke antwoorden. De enige manier om nuttige output te krijgen is het model echte bedrijfscontext te geven — en die te onthouden. Dat is de hele premisse van ELVQ.",
          },
          {
            title: "Terughoudendheid boven functieovervloed",
            description: "We zullen geen tien half afgewerkte dingen uitbrengen. We brengen minder dingen uit, maar goed. Elke functie op de roadmap verdient zijn plek door het kernproduct nuttiger te maken.",
          },
          {
            title: "Beoefenaars, geen theoretici",
            description: "Het platform is gebouwd door iemand die een klantgericht bureau runt. Elke functie bestaat omdat wij het zelf nodig hadden — niet omdat een productmanager dacht dat het slim klonk.",
          },
          {
            title: "Eerlijk over wat we zijn",
            description: "ELVQ is een vroeg-stadia product. We publiceren de roadmap, zeggen wat er wordt uitgebracht en wanneer, en beloven niet te veel. Als iets nog niet klaar is, zeggen we dat.",
          },
        ],
      },
      cta: {
        heading: "Werk met ons.",
        subheading: "Meld je aan voor de platformwachtlijst, of praat met ons over wat de agency voor jouw bedrijf kan doen.",
        cta1: "Aanmelden voor wachtlijst",
        cta2: "Praat met de agency",
      },
    },
    agency: {
      eyebrow: "Agency",
      headline: "Je groeiarm.",
      headlineMuted: "Expert levering op schaal.",
      subheadline:
        "Eleviq Agency is done-for-you groeiuitvoering voor Nederlandse ondernemers, coaches en professionele dienstverleners. Drie retainertiers. Van strategie tot uitvoering. Gebouwd op hetzelfde platform dat we verkopen — zodat je data, beslissingen en context door alles wat we doen heen gaan.",
      cta1: "Boek een kennismakingsgesprek",
      cta2: "Bekijk retainertiers",
      whyLabel: "Waarom Eleviq Agency",
      whyItems: [
        "Gebouwd op hetzelfde platform dat we verkopen",
        "Strategie en uitvoering in één team",
        "Geen accountmanagers tussen jou en het werk",
        "Maandelijkse exitclausule — geen lock-in",
        "Alle retainers bevatten platformtoegang",
      ],
      whoWeWorkWith: {
        eyebrow: "Met wie we werken",
        heading: "Gebouwd voor ondernemers die klaar zijn met zelf marketing doen.",
        audiences: [
          {
            type: "Ondernemers & directeuren",
            description: "B2B-bedrijven tussen €500K–€5M omzet die een marketingfunctie nodig hebben maar geen volledig intern team kunnen rechtvaardigen.",
          },
          {
            type: "Coaches & consultants",
            description: "Zelfstandige beroepsbeoefenaars die consistente content, een duidelijke positionering en een leadgeneratiesysteem nodig hebben.",
          },
          {
            type: "Professionele dienstverleners",
            description: "Advocatenkantoren, accountants, klinieken en bureaus die willen groeien zonder een marketingdirecteur aan te nemen.",
          },
          {
            type: "Scale-up teams",
            description: "Snelgroeiende teams die een groeispartner nodig hebben die hun tempo bijhoudt en met hen meegroeit.",
          },
        ],
      },
      services: {
        eyebrow: "Diensten",
        heading: "Wat we voor je uitvoeren.",
        subheading: "Elke dienst loopt via het Eleviq platform. Je BusinessProfile informeert elk stuk werk — geen generieke output.",
        items: [
          {
            name: "Marketingstrategie",
            items: ["ICP-definitie en doelgroepmapping", "Positionerings- en berichtgevingskader", "Kanaalmix en budgetverdeling", "Kwartaalreviews van de strategie"],
          },
          {
            name: "Content & LinkedIn",
            items: ["Maandelijkse redactionele kalender", "Post schrijven en plannen", "Profieloptimalisatie", "Volgersgroeimanagement"],
          },
          {
            name: "Website & conversie",
            items: ["Landingspagina design en bouw", "CRO-audits en A/B-testen", "SEO on-page optimalisatie", "Lead magneet creatie"],
          },
          {
            name: "AI-systemen & automatisering",
            items: ["Workflow automatiseringen bouwen", "AI-toolselectie en integratie", "Lead-kwalificatiesystemen", "Rapportagedashboards"],
          },
        ],
      },
      tiers: {
        eyebrow: "Retainertiers",
        heading: "Drie niveaus van betrokkenheid.",
        subheading: "Begin klein en schaal op. Elke retainer bevat toegang tot het Eleviq platform. Maand-tot-maand, op elk moment opzegbaar.",
        mostPopular: "Meest populair",
        priceNote: "Alle prijzen exclusief BTW. Aangepaste prijzen beschikbaar voor multi-locatie of enterprise klanten.",
        priceNoteContact: "Neem contact op",
        items: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            tagline: "Momentum zonder overhead",
            description: "Voor ondernemers die consistente marketingoutput nodig hebben zonder er zelf uren aan te besteden.",
            items: ["Maandelijkse strategiesessie (60 min)", "Contentkalender — 8 LinkedIn posts/mo", "LinkedIn profieloptimalisatie", "Kwartaalaudit van de trechter", "Toegang tot Eleviq platform (Pro tier)"],
            cta: "Boek een gesprek",
            href: "/contact",
            highlight: false,
          },
          {
            name: "Groeien",
            price: "€999",
            period: "/mo",
            tagline: "Volledige groeistapel uitvoering",
            description: "Voor bedrijven die een toegewijde groeispartner willen voor strategie, content en conversie.",
            items: ["Alles in Start", "Wekelijkse uitvoeringssprints", "E-mailsequentie copywriting", "Betaalde kanalenstrategie", "Landingspagina optimalisatie", "Maandelijks prestatierapport"],
            cta: "Boek een gesprek",
            href: "/contact",
            highlight: true,
          },
          {
            name: "Schalen",
            price: "€2.250",
            period: "+/mo",
            tagline: "Toegewijde groeispartner",
            description: "Voor bedrijven die een senior groeifunctie nodig hebben — strategie, uitvoering en systemen — zonder de fulltime aanstelling.",
            items: ["Alles in Groeien", "Toegewijde groeistrateg", "AI-automatiseringen bouwen", "Website design & ontwikkeling", "Aangepast dashboard en rapportage", "Maandelijkse directiereview"],
            cta: "Boek een gesprek",
            href: "/contact",
            highlight: false,
          },
        ],
      },
      process: {
        eyebrow: "Hoe het werkt",
        heading: "Van gesprek tot resultaten in vier stappen.",
        steps: [
          {
            step: "01",
            title: "Kennismakingsgesprek",
            description: "30 minuten. We diagnosticeren waar je groei vastzit, begrijpen je doelen en bepalen welke tier zinvol is.",
          },
          {
            step: "02",
            title: "Strategiesprint",
            description: "In week één bouwen we je volledige strategie: ICP, positionering, contentpijlers en kanaalplan. Jij keurt het goed vóór we uitvoeren.",
          },
          {
            step: "03",
            title: "Uitvoering",
            description: "We voeren het plan uit. Elke output is gebaseerd op je BusinessProfile in het Eleviq platform — geen generieke templates.",
          },
          {
            step: "04",
            title: "Review & compound",
            description: "Maandelijkse reviews en kwartaalstrategie-verfijningen. Je Beslissingenlog groeit. Het platform wordt slimmer. De agency wordt sneller.",
          },
        ],
      },
      platformBridge: {
        label: "Gebouwd op het platform",
        heading: "De agency draait op Eleviq.",
        headingSub: "Jij ook.",
        p: "Elke retainer bevat Pro-toegang tot het Eleviq platform. De werkruimte die wij gebruiken om je strategie te bouwen is de werkruimte die jij dagelijks gebruikt. Je BusinessProfile voedt beide. Je Beslissingenlog is gedeeld. Niets gaat verloren in overdrachten.",
        cta1: "Boek een kennismakingsgesprek",
        cta2: "Verken het platform",
      },
    },
    contact: {
      eyebrow: "Agency",
      headline: "Boek een kennismakingsgesprek.",
      subheadline:
        "30 minuten. Geen pitchdeck. Een directe diagnose van waar je bedrijfsgroei vastzit — en een eerlijk antwoord of we de juiste keuze zijn.",
      whatWeCover: {
        label: "Wat we bespreken in het gesprek",
        items: [
          "Waar je huidige marketing- en groeisystemen het laten afweten",
          "Of je knelpunt bij strategie, uitvoering of beide ligt",
          "Welke Eleviq retainertier zinvol is voor jouw fase en budget",
          "Hoe een realistisch resultaat na 90 dagen eruitziet voor jouw bedrijf",
        ],
      },
      asyncText: "Liever asynchroon? Mail ons direct.",
      form: {
        title: "Vraag een gesprek aan",
        subtext: "We reageren binnen één werkdag.",
      },
      retainerOverview: {
        label: "Retainertiers",
        heading: "Drie niveaus van betrokkenheid.",
        subheading: "Alle retainers bevatten toegang tot het Eleviq platform. Je groeidata en strategie blijven in één verbonden werkruimte.",
        mostPopular: "Meest populair",
        tiers: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            description: "Momentum zonder overhead",
            items: ["Maandelijkse strategiesessie", "Contentkalender + 8 posts/mo", "LinkedIn groeimanagement", "Kwartaalaudit van de trechter"],
            highlight: false,
          },
          {
            name: "Groeien",
            price: "€999",
            period: "/mo",
            description: "Volledige groeistapel uitvoering",
            items: ["Alles in Start", "Wekelijkse uitvoeringssprints", "E-mailsequentie copywriting", "Betaalde kanalenstrategie", "Landingspagina optimalisatie"],
            highlight: true,
          },
          {
            name: "Schalen",
            price: "€2.250",
            period: "+/mo",
            description: "Toegewijde groeispartner",
            items: ["Alles in Groeien", "Toegewijde groeistrateg", "AI-automatiseringen bouwen", "Website design & ontwikkeling", "Maandelijkse directierapportage"],
            highlight: false,
          },
        ],
      },
    },
    contactForm: {
      name: "Naam",
      namePlaceholder: "Julian Peters",
      company: "Bedrijf",
      companyPlaceholder: "Eleviq BV",
      email: "E-mail",
      emailPlaceholder: "julian@eleviq.nl",
      tierLabel: "Retainer die je overweegt",
      tierPlaceholder: "Selecteer een tier…",
      tierOptions: [
        { value: "start", label: "Start — €499/mo" },
        { value: "grow", label: "Groeien — €999/mo" },
        { value: "scale", label: "Schalen — €2.250+/mo" },
        { value: "unsure", label: "Nog niet zeker" },
      ],
      challengeLabel: "Wat is je grootste groeiuitdaging op dit moment?",
      challengePlaceholder: "We hebben moeite om consistente leads van LinkedIn te genereren. We hebben geprobeerd…",
      submitButton: "Vraag een kennismakingsgesprek aan",
      submitting: "Versturen…",
      fineprint: "We reageren binnen één werkdag. Geen verkoopdruk — alleen een diagnose of we de juiste keuze zijn.",
      error: "Er is iets fout gegaan. Mail ons direct op",
      successBadge: "Verzoek ontvangen",
      successHeading: "We reageren binnen één werkdag.",
      successP: "Je hoort van ons op {email}. Als je een snellere reactie wilt, mail ons dan direct op",
    },
    platform: {
      eyebrow: "Platform",
      soonBadge: "Binnenkort",
      headline: "De enige AI-werkplek die",
      headlineMuted: "jouw bedrijf onthoudt.",
      subheadline:
        "Vijf specialistische agents — Strategie, Content, Marketing, Onderzoek en Technologie — die elk je BusinessProfile lezen vóór elk antwoord. Geen chatbot. Een systeem dat samengesteld wordt elke keer dat je het gebruikt.",
      cta1: "Aanmelden voor wachtlijst",
      cta2: "Maak kennis met de agents",
      problem: {
        eyebrow: "Het probleem",
        heading: "Generieke AI-tools kennen jouw bedrijf niet.",
        p1: "Elke keer dat je ChatGPT of een andere algemene AI-tool opent, begin je van nul. Je legt je doelgroep, je merkstem, je concurrentielandschap, je huidige prioriteiten opnieuw uit.",
        p2: "En als je een antwoord krijgt, is het gebouwd voor een gemiddeld bedrijf in een gemiddelde markt — niet het jouwe. De output is competent, generiek en direct herkenbaar voor iedereen die het leest.",
        p3: "Eleviq lost dit op door je context persistent te houden, je agents gespecialiseerd en je werk verbonden over elke sessie heen.",
      },
      howItWorks: {
        eyebrow: "Hoe het werkt",
        heading: "Eenmalig instellen.",
        headingSub: "Daarna samengesteld groeien.",
        steps: [
          {
            step: "01",
            title: "Stel je BusinessProfile in",
            description: "Besteed 10 minuten aan het beschrijven van je bedrijf, je doelen, je doelgroep en je merkstem. Dit wordt het gedeelde brein waaruit elke agent put.",
          },
          {
            step: "02",
            title: "Kies de juiste agent",
            description: "Strategieagent voor kaders en positionering. Content voor schrijven. Marketing voor campagnes. Onderzoek voor informatie. Technologie voor systemen. Elk gespecialiseerd — geen algemene chatinterface.",
          },
          {
            step: "03",
            title: "Werk, log, verbouw",
            description: "Voer sessies uit. Log sleutelbeslissingen. De werkruimte wordt slimmer bij elke interactie. Wat je vandaag bouwt wordt context voor alles wat je hierna doet.",
          },
        ],
      },
      agents: {
        eyebrow: "Specialistische agents",
        heading: "Vijf agents. Elk gebouwd",
        headingSub: "voor een specifieke taak.",
        subheading: "Niet één algemene assistent die alles gemiddeld doet. Vijf specialisten die hun werk uitzonderlijk goed doen — geworteld in jouw bedrijf.",
        outputsLabel: "Uitkomsten",
        items: [
          {
            id: "01",
            name: "Strategie",
            tagline: "Positioneert je bedrijf en bouwt het kader.",
            description: "Leest je BusinessProfile, recente beslissingen en marktcontext om positioneringskaders, ICP-definities, groeimodellen en strategische prioriteiten te produceren — afgestemd op jouw werkelijke bedrijf, niet een generiek archetype.",
            outputs: ["Positioneringsstatement", "ICP-definitie", "Groeikader", "Kwartaalprioriteiten"],
          },
          {
            id: "02",
            name: "Content",
            tagline: "Schrijft in jouw stem. Op schaal.",
            description: "Geworteld in jouw verhaal, jouw branche en je BusinessProfile. Produceert LinkedIn-posts, nieuwsbrieven, websiteteksten en e-mailsequenties die klinken alsof jij ze schreef — niet als templates.",
            outputs: ["LinkedIn-posts", "Nieuwsbriefconcepten", "Websitetekst", "E-mailsequenties"],
          },
          {
            id: "03",
            name: "Marketing",
            tagline: "Bouwt het plan en beheert de trechter.",
            description: "Ontwerpt campagnes, audits je huidige trechter, beveelt kanaalmix aan en levert gestructureerde marketingplannen. Werkt vanuit je echte beperkingen — budget, teamgrootte, markt — niet geïdealiseerde scenario's.",
            outputs: ["Campagneplannen", "Trechteraudits", "Kanalenstrategie", "Lanceringsplannen"],
          },
          {
            id: "04",
            name: "Onderzoek",
            tagline: "Levert intelligentie, niet ruwe data.",
            description: "Scant markten, concurrenten, trends en klantensignalen. Geeft gestructureerde briefings die je direct kunt uitvoeren — geen muur van tekst om zelf te verwerken.",
            outputs: ["Concurrentieanalyse", "Marktbriefings", "Trendrapporten", "Doelgroepinzichten"],
          },
          {
            id: "05",
            name: "Technologie",
            tagline: "Ontwerpt de systemen achter je groei.",
            description: "Stelt AI-automatiseringen samen, selecteert tools, ontwerpt workflows en bouwt implementatieplannen voor de technische infrastructuur die je bedrijf nodig heeft — afgestemd op jouw vaardigheidsniveau.",
            outputs: ["Automatiseringsplannen", "Toolsvergelijkingen", "Workflowontwerpen", "AI-integratieplanner"],
          },
        ],
      },
      differentiators: {
        eyebrow: "Het systeem",
        heading: "Waarom dit anders is dan",
        headingSub: "elk AI-tool dat je hebt geprobeerd.",
        items: [
          {
            title: "BusinessProfile",
            description: "Een persistent profiel voor je bedrijf. Elke agent leest het vóór het antwoorden. Eenmalig instellen — het informeert elk antwoord, voor altijd. Geen herhaald uitleggen wie je bent, wat je doet of wie je bedient.",
            detail: "Naam, beschrijving, doelgroep, merkstem, huidige doelen, voornaamste uitdagingen en recente context. Naarmate je bedrijf evolueert, doet het profiel dat ook.",
          },
          {
            title: "Beslissingenlog",
            description: "Leg de sleutelkeuzes vast die je hebt gemaakt. Elke agent kan eerdere beslissingen raadplegen om advies consistent te houden. Je positioneringsbeslissing van januari beïnvloedt de contentstrategie in oktober.",
            detail: "Log elke beslissing: strategische koerswijzigingen, productbeslissingen, prijswijzigingen, doelmarktverschuivingen. Context stapelt op.",
          },
          {
            title: "Agent-overschrijdend geheugen",
            description: "Wissel van agent midden in een project. Context wordt doorgegeven door elke sessie en via elke agent. De Contentagent weet wat de Strategieagent heeft aanbevolen.",
            detail: "Geen handmatige overdrachten. Geen copy-paste context. De werkruimte is één samenhangend systeem, geen vijf afzonderlijke chatbots.",
          },
        ],
      },
      pricing: {
        eyebrow: "Prijzen",
        heading: "Gratis te proberen. Gebouwd om met je mee te groeien.",
        subheading: "Begin gratis. Upgrade wanneer je volledige toegang nodig hebt. Geen creditcard vereist om je aan te melden voor de wachtlijst.",
        mostTeams: "De meeste teams beginnen hier",
        plans: [
          {
            tier: "Gratis",
            price: "€0",
            period: "altijd",
            description: "Ontdek hoe specialistische AI eruitziet.",
            items: ["3 agents (Strategie, Content, Marketing)", "25 berichten per maand", "BusinessProfile — 3 velden", "Beslissingenlog — 5 vermeldingen"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: false,
          },
          {
            tier: "Pro",
            price: "€29",
            period: "/mo",
            description: "De volledige werkruimte voor serieuze ondernemers.",
            items: ["Alle 5 agents", "Onbeperkte berichten", "Volledig BusinessProfile + bestandsuploads", "Onbeperkt Beslissingenlog", "Agent-overschrijdend geheugen", "Output exporteren"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: true,
          },
          {
            tier: "Builder",
            price: "€99",
            period: "/mo",
            description: "Voor power users en ontwikkelteams.",
            items: ["Alles in Pro", "Opus model (Claude 3 Opus equivalent)", "Eleviq Flow automatiseringen", "API-toegang", "Onbeperkte werkruimtes", "Prioriteitsondersteuning"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: false,
          },
        ],
        agencyNote: "Agencyclanten:",
        agencyNoteText: "Alle Eleviq Agency retainers bevatten Pro platformtoegang zonder extra kosten.",
        agencyNoteLink: "Zie retainertiers →",
      },
      cta: {
        heading: "Als eerste erin.",
        p: "Vroege toegang gaat naar de wachtlijst op volgorde. De ondernemers op de lijst nu zullen het V1-product vormgeven.",
        cta1: "Aanmelden voor wachtlijst",
        cta2: "Verken agencydiensten",
      },
    },
    pricing: {
      eyebrow: "Prijzen",
      headline: "Twee manieren om te groeien.",
      headlineMuted: "Eén juiste keuze voor jou.",
      subheadline:
        "Gebruik het platform zelf en blijf in controle — of geef groeiuitvoering over aan de agency en focus op je bedrijf. Beide opties draaien op dezelfde infrastructuur.",
      whichPath: {
        diy: {
          label: "Platform — Zelf doen",
          heading: "Jij beheert het zelf.",
          p: "Log in, voer strategiesessies uit, genereer content, beheer beslissingen. Vijf specialistische agents met volledige context over jouw bedrijf — altijd beschikbaar, geen planning vereist.",
          items: [
            "Je hebt tijd om betrokken te zijn bij strategie en content",
            "Je wilt hands-on blijven met de output",
            "Je bent comfortabel met het zelf aansturen van AI-tools",
            "Je wilt de laagste maandelijkse kosten",
            "Je test het water vóór je meer committeert",
          ],
          from: "Vanaf €0 — upgrade naar €29/mo",
        },
        dfy: {
          label: "Agency — Voor jou gedaan",
          heading: "Wij beheren het voor je.",
          p: "Wij nemen strategie en uitvoering van je bord. Jij reviewt, keurt goed en focust op je klanten en product. Elke output is gebaseerd op je BusinessProfile — niet elke keer van nul gebouwd.",
          items: [
            "Je bent te druk om marketing zelf consistent te doen",
            "Je hebt content geprobeerd en het heeft nooit gewerkt",
            "Je wilt een strategische partner, niet alleen een tool",
            "Je hebt resultaten nodig binnen weken, niet maanden van leren",
            "Je wilt verantwoording ingebouwd in de samenwerking",
          ],
          from: "Vanaf €499/mo · Pro platform inbegrepen",
        },
      },
      platformSection: {
        eyebrow: "Platform",
        heading: "Gebruik ELVQ zelf.",
        subheading: "Vijf specialistische agents die jouw bedrijf kennen. Begin gratis — geen creditcard vereist. Wachtlijstleden krijgen oprichtersprijzen.",
        mostPopular: "Meest populair",
        plans: [
          {
            tier: "Gratis",
            price: "€0",
            period: "altijd",
            description: "Ontdek hoe specialistische AI eruitziet vóór je je committeert.",
            items: ["3 agents (Strategie, Content, Marketing)", "25 berichten per maand", "BusinessProfile — 3 velden", "Beslissingenlog — 5 vermeldingen"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: false,
          },
          {
            tier: "Pro",
            price: "€29",
            period: "/mo",
            description: "De volledige werkruimte voor ondernemers die nu resultaten willen.",
            items: ["Alle 5 specialistische agents", "Onbeperkte berichten", "Volledig BusinessProfile + bestandsuploads", "Onbeperkt Beslissingenlog", "Agent-overschrijdend geheugen", "Output exporteren"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: true,
            badge: "Meest populair",
          },
          {
            tier: "Builder",
            price: "€99",
            period: "/mo",
            description: "Voor power users en teams die volledige platformdiepte willen.",
            items: ["Alles in Pro", "Geavanceerd model (Opus equivalent)", "ELVQ Flow automatiseringen", "API-toegang", "Onbeperkte werkruimtes", "Prioriteitsondersteuning"],
            cta: "Aanmelden voor wachtlijst",
            href: "/waitlist",
            highlight: false,
          },
        ],
      },
      agencySection: {
        eyebrow: "Agency",
        heading: "Wij beheren je groei.",
        subheading: "Done-for-you uitvoering voor Nederlandse ondernemers en professionele dienstverleners. Maand-tot-maand, op elk moment opzegbaar. Alle retainers bevatten Pro platformtoegang.",
        note: "Alle agency retainers zijn maand-tot-maand. 30 dagen opzegtermijn. Alleen NL-gebaseerde klanten.",
        tiers: [
          {
            name: "Start",
            price: "€499",
            period: "/mo",
            tagline: "Momentum zonder overhead.",
            description: "Voor ondernemers die consistente marketingoutput en een strategische klankbord nodig hebben — zonder er zelf uren aan te besteden.",
            items: ["Maandelijkse strategiesessie (60 min)", "8 LinkedIn posts per maand", "LinkedIn profieloptimalisatie", "Kwartaalaudit van de trechter", "Pro platformtoegang inbegrepen"],
            cta: "Boek een kennismakingsgesprek",
            href: "/contact",
            highlight: false,
          },
          {
            name: "Groeien",
            price: "€999",
            period: "/mo",
            tagline: "Volledige groeistapel uitvoering.",
            description: "Voor bedrijven die een toegewijde groeispartner willen voor strategie, content en conversie — van begin tot eind.",
            items: ["Alles in Start", "Wekelijkse uitvoeringssprints", "E-mailsequentie copywriting", "Betaalde kanalenstrategie", "Landingspagina optimalisatie", "Maandelijks prestatierapport"],
            cta: "Boek een kennismakingsgesprek",
            href: "/contact",
            highlight: true,
            badge: "Meest gekozen",
          },
          {
            name: "Schalen",
            price: "€2.250",
            period: "+/mo",
            tagline: "Een senior groeifunctie, op retainer.",
            description: "Voor bedrijven die strategie, uitvoering en systemen nodig hebben op het niveau van een fulltime aanstelling — zonder de vaste overhead.",
            items: ["Alles in Groeien", "Toegewijde groeistrateg", "AI-automatiseringen bouwen", "Website design & ontwikkeling", "Aangepast dashboard en rapportage", "Maandelijkse directiereview"],
            cta: "Boek een kennismakingsgesprek",
            href: "/contact",
            highlight: false,
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        heading: "Veelgestelde vragen.",
        subheading: "Nog steeds onzeker welk pad bij jou past? Boek een gratis gesprek van 30 minuten — we vertellen het je eerlijk.",
        cta: "Boek een gesprek",
        items: [
          {
            q: "Wat is het verschil tussen het platform en de agency?",
            a: "Het platform is een doe-het-zelf AI-werkruimte — je gebruikt het zelf voor strategiesessies, het maken van content en het beheren van beslissingen. De agency is done-for-you: we voeren je groeistrategie voor je uit, met hetzelfde platform als onze infrastructuur.",
          },
          {
            q: "Kan ik beide gebruiken?",
            a: "Ja, en veel klanten doen dat. Elke agency retainer bevat Pro platformtoegang, dus als je begint met de agency, heb je al de volledige werkruimte. Sommige klanten beginnen onafhankelijk op het platform en voegen agencyondersteuning toe naarmate ze groeien.",
          },
          {
            q: "Welke optie is beter voor een vroeg-stadia ondernemer?",
            a: "Als je tijd hebt en hands-on wilt blijven met je strategie en content, begin dan met het platform (Pro op €29/mo). Als je al te druk bent en output wilt zonder jouw betrokkenheid, is de agency Start-tier (€499/mo) daarvoor ontworpen.",
          },
          {
            q: "Is er een contract of minimale verplichting bij de agency?",
            a: "Standaard maand-tot-maand. Geen lock-in. We werken op doorlopende retainers — je kunt upgraden, downgraden of opzeggen met een opzegtermijn van 30 dagen.",
          },
          {
            q: "Wanneer lanceert het platform publiekelijk?",
            a: "We zijn in vroege toegang. Meld je aan voor de wachtlijst en je krijgt toegang vóór de publieke lancering — samen met oprichtersprijzen, die zijn vergrendeld zolang je geabonneerd blijft.",
          },
          {
            q: "Is de agency alleen voor Nederlandse bedrijven?",
            a: "Op dit moment wel — ons agencywerk richt zich op in Nederland gevestigde ondernemers, coaches en professionele dienstverleners. Het platform is wereldwijd beschikbaar.",
          },
        ],
      },
      cta: {
        heading: "Nog niet zeker?",
        p: "Begin gratis op het platform, of boek een gesprek van 30 minuten met de agency. Geen pitch, geen druk — gewoon een eerlijk gesprek over wat zinvol is.",
        cta1: "Probeer het platform gratis",
        cta2: "Praat met de agency",
      },
    },
    roadmap: {
      eyebrow: "Roadmap",
      headline: "Gebouwd in het openbaar.",
      subheadline:
        "Dit is wat ELVQ nu kan, wat er als volgende uitkomt en waar het platform naartoe gaat. Geen hype — alleen een eerlijk beeld van waar we zijn en wat we bouwen.",
      status: {
        agentsLive: "Agents live vandaag",
        v1Features: "V1-functies in uitvoering",
        firstPaidPlans: "Eerste betaalde plannen",
        earlyAccess: "Vroege toegang open",
      },
      shipped: {
        badge: "Nu live",
        heading: "Wat er is uitgebracht.",
        subheading: "Het kernplatform is live en werkt. Deze functies zijn vandaag beschikbaar voor alle vroege toegangsgebruikers.",
        items: [
          {
            item: "BusinessProfile",
            description: "Een persistent profiel voor je bedrijf dat elke agent leest vóór het antwoorden. Eenmalig instellen — het informeert elk antwoord vanaf dat moment.",
          },
          {
            item: "5 specialistische agents",
            description: "Strategie, Content, Marketing, Onderzoek en Technologie — elk gebouwd voor een specifiek domein van het runnen van een bedrijf, geen generieke chatinterface.",
          },
          {
            item: "Beslissingenlog",
            description: "Leg de keuzes vast die je hebt gemaakt. Agents raadplegen je eerdere beslissingen om advies consistent te houden en eerder gegeven richting niet tegen te spreken.",
          },
          {
            item: "Agent-overschrijdend geheugen",
            description: "Context wordt doorgegeven door elke sessie en via agents. Nooit meer uitleggen wie je bent of wat je bouwt — nooit.",
          },
          {
            item: "Veilige werkruimte",
            description: "Volledig accountbeheer, sessiebeveiliging en een privéwerkruimte waar jouw bedrijfsdata van jou blijft.",
          },
          {
            item: "Gerichte werkruimte-UI",
            description: "Een schone, donkere interface ontworpen voor denken en uitvoering — geen chatplaats met nieuwigheidsfuncties erop.",
          },
        ],
      },
      v1: {
        badge: "Binnenkort · Q2–Q3 2026",
        heading: "V1 — De volledige werkruimte.",
        subheading: "De zes functies die ELVQ van vroege toegang naar een volledig gelanceerd product brengen. Wachtlijstleden krijgen als eersten toegang.",
        items: [
          {
            item: "Betaalde plannen",
            description: "Gratis, Pro en Builder tiers — op elk moment upgraden of opzeggen. Vroege wachtlijstleden krijgen prioritaire toegang en oprichtersprijzen.",
            quarter: "Q2 2026",
          },
          {
            item: "Bestandsuploads naar BusinessProfile",
            description: "Upload je pitchdeck, merkgids of strategiedocument. Agents lezen het vóór het antwoorden, zodat de output is gebaseerd op je werkelijke assets.",
            quarter: "Q2 2026",
          },
          {
            item: "Outputpreview",
            description: "Bekijk een live preview van posts, e-mails en briefings vóór het opslaan of exporteren — geen copy-paste in een aparte editor.",
            quarter: "Q2 2026",
          },
          {
            item: "Exporteren naar klembord / markdown",
            description: "Kopieer elke output met opmaak intact voor onmiddellijk gebruik in je eigen tools. Eén klik, klaar om te plakken.",
            quarter: "Q3 2026",
          },
          {
            item: "Gesprekszoekopdracht",
            description: "Vind elke vorige sessie, output of beslissing direct. Niet terug scrollen door maanden van threads.",
            quarter: "Q3 2026",
          },
          {
            item: "Mobiele werkruimte",
            description: "Een goed ontworpen mobiele ervaring — geen verkleinde desktopweergave. Bruikbaar onderweg zonder wrijving.",
            quarter: "Q3 2026",
          },
        ],
      },
      v2: {
        badge: "V2 — 2027",
        heading: "Het groeiplatform.",
        subheading: "Nadat V1 is uitgebracht, wordt ELVQ het bindweefsel van je hele groeioperatie — automatiseringen, teams en diepere integraties.",
        items: [
          {
            item: "ELVQ Flow — automatiseringen",
            description: "Plan terugkerende taken, activeer agents op events en automatiseer je contentkalender zonder handmatige invoer.",
          },
          {
            item: "Teamwerkruimtes",
            description: "Nodig collega's uit, wijs taken toe aan agents en werk samen aan een gedeeld BusinessProfile.",
          },
          {
            item: "Dieper agentgeheugen",
            description: "Langere geheugenvensters, sterkere herinnering van vorige sessies en aanbevelingen die in de loop van de tijd aanpassen.",
          },
          {
            item: "Aanvullende agents",
            description: "Verkoop-, Financiën-, Juridische en Operationele agents momenteel in ontwerp. Gebouwd op dezelfde manier — specialistisch, niet generiek.",
          },
          {
            item: "API & integraties",
            description: "Verbind ELVQ met de tools die je al gebruikt en bouw aangepaste workflows bovenop de agentlaag.",
          },
        ],
      },
      v3: {
        badge: "V3 — Lange horizon",
        heading: "De lange horizon.",
        subheading: "Waar we naartoe willen — vormgegeven door wat we leren van V1- en V2-gebruikers. Dit zijn richtingen, geen verplichtingen.",
        items: [
          "Mobiele app (iOS & Android)",
          "Adaptieve intelligentie — agents die zich aanpassen aan je patronen in de loop van de tijd",
          "Sociale planning en directe publicatie",
          "CRM- en pipeline-integraties",
          "White-label toegang voor bureaus en partners",
        ],
      },
      cta: {
        heading: "Als eerste in de rij.",
        p: "Wachtlijstleden krijgen vroege toegang tot V1 en oprichtersprijzen — vóór de publieke lancering.",
        cta1: "Aanmelden voor wachtlijst",
        cta2: "Verken het platform",
      },
    },
    waitlist: {
      eyebrow: "Platform · Binnenkort",
      headline: "Als eerste toegang tot de werkruimte die jouw bedrijf onthoudt.",
      subheadline:
        "Eleviq is een specialistische AI-werkruimte voor Nederlandse ondernemers, coaches en consultants. Vijf agents — Strategie, Content, Marketing, Onderzoek, Technologie — die elk je BusinessProfile lezen vóór elk antwoord. Geen chatbot. Een systeem dat samengesteld groeit.",
      whatYouGet: "Waar je toegang toe krijgt",
      agentSuffix: "Agent",
      agents: [
        {
          name: "Strategie",
          role: "Synthetiseert je BusinessProfile om positionering, ICP-definities en groeikaders te produceren.",
        },
        {
          name: "Content",
          role: "Schrijft LinkedIn-posts, nieuwsbrieven en teksten gebaseerd op je werkelijke verhaal — geen generieke opvulling.",
        },
        {
          name: "Marketing",
          role: "Bouwt campagnes, audits je trechter en levert kanalstrategieën afgestemd op jouw markt.",
        },
        {
          name: "Onderzoek",
          role: "Scant markten, concurrenten en trends en geeft gestructureerde briefings die je kunt uitvoeren.",
        },
        {
          name: "Technologie",
          role: "Ontwerpt automatiseringen, selecteert tools en stelt AI-integraties voor afgestemd op je mogelijkheden.",
        },
      ],
      whatMakesItDifferent: "Wat het anders maakt",
      features: [
        {
          label: "BusinessProfile",
          description: "Elke agent leest een persistent profiel van je bedrijf vóór het antwoorden. Geen herhaald uitleggen.",
        },
        {
          label: "Beslissingenlog",
          description: "Leg sleutelkeuzes vast. Elke agent raadpleegt eerdere beslissingen zodat advies consistent blijft.",
        },
        {
          label: "Agent-overschrijdend geheugen",
          description: "Wissel van agent midden in een project. Context wordt doorgegeven door elke sessie.",
        },
      ],
    },
    waitlistForm: {
      name: "Naam",
      namePlaceholder: "Julian Peters",
      email: "E-mail",
      emailPlaceholder: "julian@bedrijf.com",
      challengeLabel: "Wat is je grootste marketinguitdaging op dit moment?",
      challengePlaceholder: "We hebben moeite om consistente leads van LinkedIn te genereren. Onze content converteert niet…",
      submitButton: "Aanmelden voor wachtlijst",
      submitting: "Aanmelden…",
      fineprint: "Altijd gratis · Geen creditcard vereist · Vroege toegang op volgorde van aanmelding",
      error: "Er is iets fout gegaan. Mail ons op",
      successBadge: "Je staat op de lijst",
      successHeading: "We nemen contact met je op zodra de toegang wordt geopend.",
      successP: "Vroege toegang gaat naar de wachtlijst op volgorde. Je ontvangt een bevestiging op",
    },
    insights: {
      eyebrow: "Inzichten",
      headline: "Hardop denken.",
      subheadline:
        "Praktisch schrijven over AI, groeistrategie en het bouwen van een bedrijf dat samengesteld groeit. Geen gerecycled advies — alleen wat we hebben getest in echt klantwerk.",
      readCta: "Lees →",
      topics: "Onderwerpen",
    },
  },
} as const;

export type Dict = typeof dict.en;

export function t(locale: Locale): Dict {
  return (dict[locale] ?? dict[DEFAULT_LOCALE]) as Dict;
}
