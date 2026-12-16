import type { BusinessArea } from "@/types/content";

/**
 * Sector groups used by the /investments directory filter (MB-07). Counts
 * are always derived from `investmentSectors`, never written by hand.
 */
export const sectorGroups = [
  { slug: "real-assets", label: "Real Assets" },
  { slug: "capital-enterprise", label: "Capital & Enterprise" },
  { slug: "innovation-life-sciences", label: "Innovation & Life Sciences" },
  { slug: "infrastructure-mobility", label: "Infrastructure & Mobility" },
] as const;

export type SectorGroupSlug = (typeof sectorGroups)[number]["slug"];

interface InvestmentSector extends BusinessArea {
  group: SectorGroupSlug;
  /** Longer directory description (/investments). `summary` stays the homepage line. */
  description: string;
}

/**
 * Investment sectors, described as areas of focus.
 * Do not add figures, performance data or holdings without confirmation.
 */
export const investmentSectors = [
  {
    order: 1,
    slug: "real-estate",
    name: "Real Estate",
    status: "proposed",
    group: "real-assets",
    summary:
      "Commercial, residential and mixed-use property, construction and development in Switzerland and abroad.",
    description:
      "International real estate, construction projects and development opportunities across the built environment.",
  },
  {
    order: 2,
    slug: "energy-infrastructure",
    name: "Energy & Infrastructure",
    status: "proposed",
    group: "infrastructure-mobility",
    summary:
      "Power generation, renewable capacity and the infrastructure that connects it.",
    description:
      "Energy systems, renewable technologies and infrastructure supporting economic development.",
  },
  {
    order: 3,
    slug: "oil-petroleum",
    name: "Oil & Petroleum",
    status: "proposed",
    group: "real-assets",
    summary:
      "Upstream, midstream and downstream activity within the wider energy landscape.",
    description:
      "Petroleum resources, industrial operations and related energy markets.",
  },
  {
    order: 4,
    slug: "precious-metals",
    name: "Precious Metals",
    status: "proposed",
    group: "real-assets",
    summary:
      "Physical gold, silver and related assets as a long-term store of value.",
    description: "Precious metals, tangible assets and commodity markets.",
  },
  {
    order: 5,
    slug: "private-equity",
    name: "Private Equity",
    status: "proposed",
    group: "capital-enterprise",
    summary:
      "Ownership interests in private businesses with durable fundamentals.",
    description:
      "Corporate participation in privately held businesses with commercial potential and room to develop.",
  },
  {
    order: 6,
    slug: "strategic-opportunities",
    name: "Strategic Opportunities",
    status: "proposed",
    group: "capital-enterprise",
    summary: "Selective situations beyond conventional sector boundaries.",
    description:
      "Business acquisitions, financing structures and distinctive situations shaped by changing markets.",
  },
  {
    order: 7,
    slug: "technology-artificial-intelligence",
    name: "Technology & Artificial Intelligence",
    status: "proposed",
    group: "innovation-life-sciences",
    summary:
      "Enterprise technology, data infrastructure, automation and applied AI.",
    description:
      "Technological innovation, intelligent systems and digital industries.",
  },
  {
    order: 8,
    slug: "healthcare-life-sciences",
    name: "Healthcare & Life Sciences",
    status: "proposed",
    group: "innovation-life-sciences",
    summary:
      "Research, pharmaceutical and healthcare businesses with lasting relevance.",
    description:
      "Healthcare development, medical innovation and life sciences.",
  },
  {
    order: 9,
    slug: "logistics-transportation",
    name: "Logistics & Transportation",
    status: "proposed",
    group: "infrastructure-mobility",
    summary:
      "Freight, shipping, distribution and the networks behind global trade.",
    description:
      "Commercial mobility, supply chains and the infrastructure that connects international markets.",
  },
] as const satisfies readonly InvestmentSector[];

export type InvestmentSectorSlug = (typeof investmentSectors)[number]["slug"];
