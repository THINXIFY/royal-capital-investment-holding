import type { ServiceSlug } from "@/data/services";

/**
 * /services/[slug] content (MB-10), keyed by the centralised service slug.
 *
 * Plain, concise business English. Describes areas of expertise and
 * interest only: no licences, regulated advice, discretionary management,
 * guaranteed outcomes or completed transactions.
 */
export interface ServiceDetail {
  /** Hero heading: white serif, then gold italic. */
  heroTitle: readonly [string, string];
  /** 20–30 words. */
  intro: string;
  overview: {
    title: readonly [string, string];
    /** Two short paragraphs, 60–90 words in total. */
    paragraphs: readonly [string, string];
  };
  /** Four areas of expertise (15–30 words each); images align by index. */
  areas: ReadonlyArray<{ title: string; body: string }>;
  related: readonly [ServiceSlug, ServiceSlug];
  imageSide: "left" | "right";
}

export const serviceDetails: Record<ServiceSlug, ServiceDetail> = {
  "real-estate": {
    heroTitle: ["Real", "Estate"],
    intro:
      "International real estate, construction and development, guided by market knowledge and careful evaluation, from individual buildings to larger residential and commercial projects.",
    overview: {
      title: ["Understanding property.", "Exploring potential."],
      paragraphs: [
        "Every property decision starts with the basics: where a building is, what condition it is in and who needs the space. Location and local demand often matter more than any single feature.",
        "We also look at market conditions, planning context and development potential. Together, these factors show a property's commercial value today and its potential over time.",
      ],
    },
    areas: [
      {
        title: "Property Evaluation",
        body: "Understanding a property's location, condition, market position and commercial potential before any decision is made.",
      },
      {
        title: "Commercial Real Estate",
        body: "Offices, retail spaces and other commercial properties, with attention to tenant demand and building quality.",
      },
      {
        title: "Residential Development",
        body: "Residential projects in areas with real housing demand, where good design and sound planning create lasting value.",
      },
      {
        title: "Real Estate Strategy",
        body: "Long-term property objectives and the development approach that best suits each site, budget and market.",
      },
    ],
    related: ["asset-management", "corporate-strategic-advisory"],
    imageSide: "right",
  },

  "wealth-management": {
    heroTitle: ["Wealth", "Management"],
    intro:
      "Clear financial objectives, long-term planning and an understanding of how different asset categories behave as markets change.",
    overview: {
      title: ["Planning for", "the longer term."],
      paragraphs: [
        "Good planning begins with understanding: what matters most, what the circumstances are and how much risk is acceptable.",
        "Clear priorities make it easier to plan for future needs, protect value and adapt over time.",
      ],
    },
    areas: [
      {
        title: "Financial Objectives",
        body: "Understanding financial priorities and longer-term goals, so that every later decision has a clear purpose behind it.",
      },
      {
        title: "Wealth Planning",
        body: "Aligning financial resources with future needs, plans and objectives over the years ahead.",
      },
      {
        title: "Capital Preservation",
        body: "Understanding the risks and outside factors, such as inflation or market changes, that affect the long-term value of capital.",
      },
      {
        title: "Long-Term Financial Perspective",
        body: "Regularly reviewing priorities as personal circumstances, market conditions and future financial needs change over time.",
      },
    ],
    related: ["asset-management", "real-estate"],
    imageSide: "left",
  },

  "asset-management": {
    heroTitle: ["Asset", "Management"],
    intro:
      "Understanding different types of assets, what gives them commercial potential and which factors influence their value over the long term.",
    overview: {
      title: ["A clearer perspective", "on assets."],
      paragraphs: [
        "Assets come in many forms, from buildings and businesses to equipment and financial holdings. Each has its own characteristics, strengths and risks. Understanding these differences is the first step.",
        "A close look at an asset, its market and its outlook builds a clear picture.",
      ],
    },
    areas: [
      {
        title: "Asset Evaluation",
        body: "Understanding the characteristics, condition and commercial potential of different assets, and how each one compares with similar alternatives.",
      },
      {
        title: "Asset Allocation",
        body: "How different asset categories work together and support broader financial objectives and timeframes.",
      },
      {
        title: "Performance Factors",
        body: "Understanding the market, economic and commercial factors that influence an asset's value over time.",
      },
      {
        title: "Asset Development",
        body: "Practical ways to improve an asset's usefulness, efficiency and long-term commercial potential, from upgrades to new uses.",
      },
    ],
    related: ["wealth-management", "real-estate"],
    imageSide: "right",
  },

  "venture-marketing": {
    heroTitle: ["Venture", "Marketing"],
    intro:
      "Helping emerging businesses understand their market, strengthen their position, identify commercial opportunities and develop clear, practical strategies for long-term growth.",
    overview: {
      title: ["Connecting businesses", "with opportunity."],
      paragraphs: [
        "Growing businesses often have strong ideas but little time to study their market. Knowing who the customers are and what they need is where good growth begins. It shapes every later decision.",
        "From there, clear positioning helps a business explain why it is different. Combined with the right commercial relationships, this creates practical routes to new customers, partners and markets.",
      ],
    },
    areas: [
      {
        title: "Market Research",
        body: "Understanding market conditions, customer needs and the competitive environment, so decisions rest on evidence rather than assumptions.",
      },
      {
        title: "Brand & Market Positioning",
        body: "Helping a business communicate its value clearly and stand apart from competitors in its chosen market.",
      },
      {
        title: "Business Development",
        body: "Identifying potential partners, commercial relationships and sales opportunities that support steady, sustainable business growth.",
      },
      {
        title: "Growth Strategy",
        body: "Practical approaches to entering new markets, expanding the customer base and building the business over the long term.",
      },
    ],
    related: ["corporate-strategic-advisory", "mergers-acquisitions"],
    imageSide: "left",
  },

  "mergers-acquisitions": {
    heroTitle: ["Mergers &", "Acquisitions"],
    intro:
      "Business acquisitions, corporate participation and the management of businesses, based on careful commercial evaluation, clear objectives and a long-term view.",
    overview: {
      title: ["Understanding", "business opportunities."],
      paragraphs: [
        "A merger brings two companies together. An acquisition is when one business buys another. Both can help a company grow faster, reach new markets or gain new skills and resources.",
        "The right fit matters. Careful evaluation of operations, finances and culture shows whether a combination makes sense and how the businesses will work together afterwards.",
      ],
    },
    areas: [
      {
        title: "Acquisition Opportunities",
        body: "Businesses that complement existing commercial interests, add new capabilities or open access to new markets.",
      },
      {
        title: "Business Evaluation",
        body: "Understanding a company's operations, financial fundamentals, market position and the people who run it day to day.",
      },
      {
        title: "Strategic Transactions",
        body: "The commercial side of acquisitions and combinations, from timing and structure to long-term fit.",
      },
      {
        title: "Business Integration",
        body: "Helping combined businesses align their operations, teams, resources and objectives after a transaction.",
      },
    ],
    related: ["corporate-strategic-advisory", "venture-marketing"],
    imageSide: "right",
  },

  "corporate-strategic-advisory": {
    heroTitle: ["Corporate &", "Strategic Advisory"],
    intro:
      "Strategic direction, financial structuring and business development through clear analysis, honest questions and a structured commercial perspective on each important decision.",
    overview: {
      title: ["Clear thinking.", "Better direction."],
      paragraphs: [
        "Many business challenges become easier to solve once they are clearly defined. Understanding the real issue, and the goal behind it, is always the starting point.",
        "From there, setting clear objectives and comparing the available options helps leaders choose a direction with confidence. A structured approach keeps decisions focused on what matters most. It also makes progress easier to measure.",
      ],
    },
    areas: [
      {
        title: "Corporate Strategy",
        body: "Clear business priorities and a long-term direction that fits the organisation's strengths and market.",
      },
      {
        title: "Business Development",
        body: "New markets, commercial relationships and expansion that build on what the business already does well.",
      },
      {
        title: "Strategic Planning",
        body: "Structured, step-by-step plans for achieving business objectives, with clear priorities, realistic timelines and shared responsibility.",
      },
      {
        title: "Organisational Development",
        body: "Corporate and financing structures, teams and processes shaped to support commercial objectives.",
      },
    ],
    related: ["mergers-acquisitions", "venture-marketing"],
    imageSide: "left",
  },
};

export const serviceDetailSectionIds = {
  hero: "service-hero",
  overview: "service-overview",
  expertise: "service-expertise",
  related: "service-related",
} as const;
