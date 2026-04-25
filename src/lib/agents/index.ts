export type AgentSlug =
  | "business-strategy-advisor"
  | "offer-architect"
  | "marketing-content-strategist";

export type Agent = {
  slug: AgentSlug;
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  /** Hex color used for accents on the agent's card. Muted, dark-mode safe. */
  color: string;
  /** Three-letter code shown in the corner of the agent card. */
  initials: string;
  /** Example prompts a user might send. Surfaced on agent cards. */
  examples: string[];
};

export const AGENTS: readonly Agent[] = [
  {
    slug: "business-strategy-advisor",
    name: "Business Strategy Advisor",
    shortName: "Strategy",
    role: "Direction & decisions",
    tagline:
      "Cuts through noise to the next 90-day move. Pressure-tests pivots, pricing, and positioning.",
    color: "#7C8DE8",
    initials: "STR",
    examples: [
      "What should I focus on this quarter?",
      "Pressure-test my pricing for €29 Pro.",
      "Should I niche down or stay broad?",
    ],
  },
  {
    slug: "offer-architect",
    name: "Offer Architect",
    shortName: "Offers",
    role: "Packaging & price",
    tagline:
      "Designs offers that close — productized scopes, tiered packages, and pricing that holds up under scrutiny.",
    color: "#4FBFA8",
    initials: "OFR",
    examples: [
      "Package my consulting into a €2k retainer.",
      "Why is my close rate dropping at the proposal stage?",
      "Build me a tripwire offer for cold leads.",
    ],
  },
  {
    slug: "marketing-content-strategist",
    name: "Marketing & Content Strategist",
    shortName: "Marketing",
    role: "Demand & content",
    tagline:
      "Turns positioning into a publishing plan. Channel picks, content angles, and messages that don't read AI-generated.",
    color: "#D88AA0",
    initials: "MKT",
    examples: [
      "Plan my LinkedIn content for the next 30 days.",
      "Rewrite my homepage hero in your voice.",
      "Which channel should I double down on?",
    ],
  },
] as const;

export function getAgent(slug: AgentSlug): Agent {
  const agent = AGENTS.find((a) => a.slug === slug);
  if (!agent) throw new Error(`Unknown agent slug: ${slug}`);
  return agent;
}
