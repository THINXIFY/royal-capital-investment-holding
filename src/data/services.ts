import type { BusinessArea } from "@/types/content";

interface ServiceArea extends BusinessArea {
  /** /services directory (MB-09). `summary` stays the homepage line. */
  subtitle: string;
  description: string;
  areas: readonly [string, string, string];
}

/**
 * Service areas, described as areas of expertise and interest.
 * Do not imply regulatory authorisation, discretionary management or
 * advisory licences for any service without confirmation.
 */
export const services = [
  {
    order: 1,
    slug: "real-estate",
    name: "Real Estate",
    status: "proposed",
    summary:
      "International property, construction and development opportunities, and real estate strategy.",
    subtitle: "Perspective on the built environment.",
    description:
      "International real estate, construction and development, supported by commercial evaluation and knowledge of local markets.",
    areas: [
      "Property Evaluation",
      "Development Opportunities",
      "Real Estate Strategy",
    ],
  },
  {
    order: 2,
    slug: "wealth-management",
    name: "Wealth Management",
    status: "proposed",
    summary:
      "A long-term view of financial objectives, diversification and the preservation of value.",
    subtitle: "A long-term financial perspective.",
    description:
      "Clear financial objectives, the preservation of value and long-term planning as market conditions change.",
    areas: [
      "Financial Objectives",
      "Long-Term Wealth Planning",
      "Long-Term Capital Perspective",
    ],
  },
  {
    order: 3,
    slug: "asset-management",
    name: "Asset Management",
    status: "proposed",
    summary:
      "Evaluating and developing property, businesses and other assets with a disciplined view of risk.",
    subtitle: "Clarity across asset categories.",
    description:
      "The characteristics, commercial fundamentals and development potential of property, businesses and other assets over the long term.",
    areas: [
      "Asset Evaluation",
      "Asset Allocation",
      "Asset Development Strategy",
    ],
  },
  {
    order: 4,
    slug: "venture-marketing",
    name: "Venture Marketing",
    status: "proposed",
    summary:
      "Market intelligence, business development and strategic commercial relationships.",
    subtitle: "Connecting ideas with opportunity.",
    description:
      "Market positioning, business development and commercial strategy for new ventures and growing enterprises.",
    areas: [
      "Market Positioning",
      "Venture Development",
      "Commercial Opportunities",
    ],
  },
  {
    order: 5,
    slug: "mergers-acquisitions",
    name: "Mergers & Acquisitions",
    status: "proposed",
    summary:
      "Business acquisition, corporate participation and the management of businesses after a transaction.",
    subtitle: "Perspective on business transformation.",
    description:
      "Business acquisitions, corporate participation and strategic transactions, followed by active management and development.",
    areas: [
      "Business Acquisition",
      "Strategic Transactions",
      "Business Evaluation",
    ],
  },
  {
    order: 6,
    slug: "corporate-strategic-advisory",
    name: "Corporate & Strategic Advisory",
    status: "proposed",
    summary:
      "Corporate planning, financing structures and strategic business development.",
    subtitle: "Direction through informed thinking.",
    description:
      "Strategic priorities, financing structures and organisational development, based on structured analysis and close collaboration.",
    areas: ["Corporate Strategy", "Business Development", "Strategic Planning"],
  },
] as const satisfies readonly ServiceArea[];

export type ServiceSlug = (typeof services)[number]["slug"];
