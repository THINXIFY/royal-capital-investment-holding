/**
 * Homepage editorial content (HP-05 → HP-08). Copy as approved in the MB-03
 * brief. These are statements of approach and perspective, not claims of
 * operations, holdings, offices or performance.
 */

export const homeSectionIds = {
  overview: "overview",
  investments: "investments",
  services: "services",
  purpose: "purpose",
  philosophy: "philosophy",
  strategy: "strategy",
  global: "global-perspective",
  values: "values",
  partnerships: "partnerships",
  corporate: "corporate-information",
  contact: "contact",
} as const;

export const purposePanels = [
  {
    id: "vision",
    label: "Our vision",
    heading: "Building value that endures.",
    body: "To build lasting value from Switzerland through strategic investments, business participation and responsible development in international markets.",
    keywords: [
      "Strategic investments",
      "Business participation",
      "Responsible development",
    ],
  },
  {
    id: "mission",
    label: "Our mission",
    heading: "Investing with clarity and purpose.",
    body: "To identify strong opportunities in business and real estate, evaluate them with discipline and develop them for the long term.",
    keywords: ["Identify", "Evaluate", "Develop"],
  },
] as const;

export const principles = [
  {
    numeral: "i",
    title: "Long-Term Perspective",
    body: "Enduring business fundamentals before short-term market movements.",
  },
  {
    numeral: "ii",
    title: "Capital Discipline",
    body: "Capital decisions based on careful evaluation and clear objectives.",
  },
  {
    numeral: "iii",
    title: "Strategic Diversification",
    body: "A balanced focus across complementary industries and markets.",
  },
  {
    numeral: "iv",
    title: "Risk Awareness",
    body: "Exposure and downside assessed before resources are committed.",
  },
  {
    numeral: "v",
    title: "Responsible Governance",
    body: "Accountability and sound decision-making at the centre of our business.",
  },
  {
    numeral: "vi",
    title: "Independent Thinking",
    body: "Every opportunity judged on its own merits.",
  },
  {
    numeral: "vii",
    title: "Financial Fundamentals",
    body: "Business quality, commercial viability and financial understanding come first.",
  },
  {
    numeral: "viii",
    title: "Sustainable Value Creation",
    body: "A focus on opportunities that create enduring commercial value.",
  },
  {
    numeral: "ix",
    title: "International Perspective",
    body: "Opportunities seen in their global and regional context.",
  },
  {
    numeral: "x",
    title: "Integrity & Discretion",
    body: "Business relationships built on professionalism, responsibility and confidentiality.",
  },
] as const;

export interface StrategyStage {
  number: string;
  title: string;
  body: string;
  focus: readonly [string, string, string];
}

export const strategyStages: readonly StrategyStage[] = [
  {
    number: "01",
    title: "Opportunity Identification",
    body: "We study industries, businesses and markets to identify opportunities that match our purpose as an investment holding company.",
    focus: ["Market intelligence", "Industry research", "Opportunity sourcing"],
  },
  {
    number: "02",
    title: "Strategic Assessment",
    body: "We evaluate commercial relevance, business fundamentals and long-term strategic fit.",
    focus: ["Business quality", "Growth potential", "Strategic alignment"],
  },
  {
    number: "03",
    title: "Financial Analysis & Due Diligence",
    body: "We examine financial, operational and commercial information in detail.",
    focus: [
      "Financial fundamentals",
      "Operational assessment",
      "Due diligence",
    ],
  },
  {
    number: "04",
    title: "Risk & Capital Allocation",
    body: "We define risks, capital requirements and the right investment structure before any decision is made.",
    focus: [
      "Risk assessment",
      "Capital requirements",
      "Investment structuring",
    ],
  },
  {
    number: "05",
    title: "Long-Term Value Creation",
    body: "We take a long-term view of business development, strategic progress and value.",
    focus: ["Business development", "Ongoing evaluation", "Enduring value"],
  },
];

/** Region codes match scripts/generate-globe-dots.mjs. Centres are approximate [lon, lat]. */
export interface Region {
  code: 1 | 2 | 3 | 4 | 5;
  name: string;
  body: string;
  center: readonly [number, number];
}

export const regions: readonly Region[] = [
  {
    code: 1,
    name: "Switzerland & Europe",
    body: "Our home market. From our registered office in Zug, we focus on business participation, real estate and business development in Switzerland and Europe.",
    center: [8.5, 47.2],
  },
  {
    code: 2,
    name: "USA",
    body: "Enterprise, innovation, real estate and privately held businesses.",
    center: [-98, 42],
  },
  {
    code: 3,
    name: "Asia-Pacific",
    body: "Urban development, industry and growing commercial markets.",
    center: [112, 18],
  },
  {
    code: 4,
    name: "Middle East",
    body: "Construction, real estate, infrastructure and cross-border business opportunities.",
    center: [47, 27],
  },
  {
    code: 5,
    name: "Africa",
    body: "Infrastructure, urban development and emerging commercial markets.",
    center: [20, 4],
  },
];

/* ── MB-04 ─────────────────────────────────────────────────────────────── */

/** HP-09: twelve values, numbered 01–12 in display order. */
export const coreValues = [
  {
    title: "Integrity",
    body: "Honesty and consistency in every relationship.",
  },
  {
    title: "Discipline",
    body: "Structured thinking and considered decisions.",
  },
  {
    title: "Accountability",
    body: "Responsibility for decisions and commitments.",
  },
  { title: "Excellence", body: "High standards across business activities." },
  {
    title: "Responsibility",
    body: "Care for our broader business impact.",
  },
  { title: "Transparency", body: "Clear and meaningful communication." },
  { title: "Resilience", body: "Perspective through changing markets." },
  {
    title: "Innovation",
    body: "Openness to ideas and emerging opportunities.",
  },
  {
    title: "Independence",
    body: "Objective evaluation and independent thinking.",
  },
  { title: "Collaboration", body: "Strength through complementary expertise." },
  { title: "Discretion", body: "Respect for confidentiality and trust." },
  {
    title: "Long-Term Thinking",
    body: "Enduring value over short-term considerations.",
  },
] as const;

/** HP-10: partnership principles. No partner names or logos are shown until confirmed. */
export const partnershipPrinciples = [
  {
    title: "Strategic Alignment",
    body: "Shared objectives and complementary interests.",
  },
  {
    title: "Complementary Expertise",
    body: "Connecting knowledge and business capabilities.",
  },
  {
    title: "Cross-Border Opportunities",
    body: "Business relationships across international markets.",
  },
  {
    title: "Long-Term Relationships",
    body: "Professional connections that last.",
  },
] as const;

/** HP-12: enquiry categories. `value` is the form value validated by the enquiry schema. */
export const enquiryCategories = [
  {
    value: "general",
    label: "General enquiry",
    heading: "Start a conversation",
    guidance:
      "For any other matter, share a short description and we will direct it appropriately.",
  },
  {
    value: "investment",
    label: "Investment opportunities",
    heading: "Discuss an investment interest",
    guidance:
      "Share the sector, market or opportunity you would like to discuss, and any relevant context.",
  },
  {
    value: "services",
    label: "Professional services",
    heading: "Explore our expertise",
    guidance:
      "Tell us which service area is relevant and briefly describe your objectives.",
  },
  {
    value: "partnerships",
    label: "Strategic partnerships",
    heading: "Propose a collaboration",
    guidance:
      "Describe your organisation, its expertise and how you see our interests aligning.",
  },
  {
    value: "corporate",
    label: "Corporate information",
    heading: "Request corporate information",
    guidance:
      "Let us know which corporate details or documentation your enquiry concerns.",
  },
] as const;

export type EnquiryCategory = (typeof enquiryCategories)[number]["value"];
