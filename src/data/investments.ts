import type {
  InvestmentSectorSlug,
  SectorGroupSlug,
} from "@/data/investment-sectors";

/**
 * /investments page content (MB-07). Approved brief copy plus short,
 * conceptual supporting lines. No holdings, allocations, figures, results,
 * offices or regulatory claims: the connections map is conceptual only.
 */

export const investmentsSectionIds = {
  hero: "investments-hero",
  perspective: "investment-perspective",
  universe: "investment-universe",
  connections: "investment-connections",
  considerations: "investment-considerations",
  international: "international-perspective",
  closing: "investments-closing",
} as const;

export const investmentsHero = {
  label: "Investment sectors",
  title: ["The sectors", "we focus on."] as const,
  description:
    "Nine sectors, with business participation, construction and international real estate at the centre of our corporate purpose.",
  index: [
    {
      number: "01",
      label: "Perspective",
      id: investmentsSectionIds.perspective,
    },
    { number: "02", label: "Sectors", id: investmentsSectionIds.universe },
    {
      number: "03",
      label: "Connections",
      id: investmentsSectionIds.connections,
    },
    {
      number: "04",
      label: "Considerations",
      id: investmentsSectionIds.considerations,
    },
    {
      number: "05",
      label: "International",
      id: investmentsSectionIds.international,
    },
  ],
} as const;

export const investmentPerspective = {
  label: "A diversified perspective",
  title: ["Opportunity is rarely", "one-dimensional."] as const,
  paragraphs: [
    "Our investment focus extends across industries and asset categories. It covers established sectors as well as growing markets shaped by technological progress and changing business needs.",
    "We look beyond individual industries to understand how capital, economic development and long-term commercial potential work together.",
  ],
  focus: [
    {
      number: "01",
      title: "Established Industries",
      body: "Sectors with proven commercial fundamentals.",
    },
    {
      number: "02",
      title: "Emerging Opportunities",
      body: "Innovation and fast-changing business environments.",
    },
    {
      number: "03",
      title: "Diversified Perspective",
      body: "Opportunities across industries and asset categories.",
    },
  ],
  captions: {
    architecture: "Architecture",
    industry: "Industry",
    infrastructure: "Infrastructure",
  },
} as const;

export const investmentUniverse = {
  label: "Our investment universe",
  title: ["Nine sectors.", "Broader possibilities."] as const,
  description:
    "The industries that define our focus as an investment holding company.",
  /** Shown beside a filtered selection. Group membership lives in the sector data. */
  groupNotes: {
    "real-assets":
      "Tangible assets and resources connected to the built environment and commodity markets.",
    "capital-enterprise":
      "Privately held businesses and distinctive opportunities shaped by strategic relevance.",
    "innovation-life-sciences":
      "Technology, intelligent systems, healthcare and scientific progress.",
    "infrastructure-mobility":
      "Energy systems, transportation and the networks connecting markets.",
  } satisfies Record<SectorGroupSlug, string>,
} as const;

export const investmentConnections = {
  label: "Connected perspectives",
  title: ["Industries do not", "exist in isolation."] as const,
  description:
    "Technology, infrastructure and capital connect every industry. Understanding these connections gives us a clearer view of each opportunity.",
  hub: ["Investment", "perspective"] as const,
  themes: [
    {
      number: "01",
      title: "Physical Assets",
      summary: "Real estate, energy resources and tangible commercial assets.",
      explanation:
        "Tangible assets depend on the infrastructure that serves them and the capital that develops them.",
      sectors: ["real-estate", "oil-petroleum", "precious-metals"],
      connects: ["02", "04"],
    },
    {
      number: "02",
      title: "Business & Capital",
      summary:
        "Private enterprises, strategic opportunities and business development.",
      explanation:
        "Private capital links businesses with the resources, relationships and expertise they need to develop.",
      sectors: ["private-equity", "strategic-opportunities"],
      connects: ["01", "03"],
    },
    {
      number: "03",
      title: "Innovation",
      summary:
        "Technology, artificial intelligence, healthcare and scientific progress.",
      explanation:
        "Technological and scientific progress reshapes how established industries operate and compete.",
      sectors: [
        "technology-artificial-intelligence",
        "healthcare-life-sciences",
      ],
      connects: ["02", "04"],
    },
    {
      number: "04",
      title: "Connectivity",
      summary:
        "Infrastructure, transportation and international commercial networks.",
      explanation:
        "Infrastructure and transportation connect markets, resources and businesses across regions.",
      sectors: ["energy-infrastructure", "logistics-transportation"],
      connects: ["01", "03"],
    },
  ] satisfies ReadonlyArray<{
    number: string;
    title: string;
    summary: string;
    explanation: string;
    sectors: readonly InvestmentSectorSlug[];
    connects: readonly string[];
  }>,
} as const;

export const investmentConsiderations = {
  label: "Investment considerations",
  title: ["Fundamentals before", "opportunity."] as const,
  description:
    "We assess the commercial context, strategic relevance and long-term potential of every opportunity.",
  criteria: [
    {
      number: "01",
      title: "Commercial Fundamentals",
      body: "The business model, market environment and underlying economics.",
    },
    {
      number: "02",
      title: "Long-Term Potential",
      body: "Sustainable development and relevance beyond current market conditions.",
    },
    {
      number: "03",
      title: "Strategic Alignment",
      body: "A clear fit with our corporate purpose and objectives.",
    },
    {
      number: "04",
      title: "Risk Considerations",
      body: "Financial, operational and market risks, clearly identified.",
    },
    {
      number: "05",
      title: "Development Opportunities",
      body: "Room for innovation, expansion and responsible business development.",
    },
  ],
} as const;

export const internationalPerspective = {
  label: "An international perspective",
  title: ["Across industries.", "Beyond borders."] as const,
  paragraphs: [
    "From our base in Switzerland, we assess opportunities shaped by regional strengths, international relationships and changing economic conditions.",
    "Industries and markets evolve together. We follow both closely to support well-informed decisions and lasting business development.",
  ],
  caption: "An international financial district",
  points: [
    {
      number: "01",
      title: "Regional Strengths",
      body: "Each market carries its own resources, capabilities and commercial character.",
    },
    {
      number: "02",
      title: "Cross-Border Opportunities",
      body: "Trade, capital and relationships increasingly connect industries across regions.",
    },
    {
      number: "03",
      title: "Evolving Markets",
      body: "Economic conditions change. A long-term view keeps decisions steady.",
    },
  ],
} as const;

export const investmentsClosing = {
  title: ["Explore the", "possibilities."] as const,
  description:
    "Learn more about our strategy, our company and how to work with us.",
} as const;
