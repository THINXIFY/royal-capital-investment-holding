import { company, legalName } from "@/config/company";
import type { InvestmentSectorSlug } from "@/data/investment-sectors";
import type { ServiceSlug } from "@/data/services";

/**
 * Search result texts, up to about 155 characters, based on the content of
 * each page. No figures, promises or regulatory claims.
 */
export const homeSeo = {
  title: `${legalName} · Zug, Switzerland`,
  description: `${company.displayName} is a Swiss investment holding company in Zug focused on strategic investments, business participation and international development.`,
} as const;

export const sectorDescriptions: Record<InvestmentSectorSlug, string> = {
  "real-estate":
    "Real estate at Royal Capital: international property, construction and development, selected for location, design quality and lasting relevance.",
  "energy-infrastructure":
    "Energy and infrastructure at Royal Capital: renewable generation, power networks and the physical systems that economies depend upon.",
  "oil-petroleum":
    "Oil and petroleum at Royal Capital: petroleum resources and the processing, storage and distribution networks that supply industry and transport.",
  "precious-metals":
    "Precious metals at Royal Capital: gold, silver and related metals as tangible assets, from trading markets to mining and processing.",
  "private-equity":
    "Private equity at Royal Capital: participation in privately held businesses with sound fundamentals, capable management and room to grow.",
  "strategic-opportunities":
    "Strategic opportunities at Royal Capital: distinctive situations beyond conventional sectors, where changing markets create room to participate.",
  "technology-artificial-intelligence":
    "Technology at Royal Capital: artificial intelligence, digital infrastructure and enterprise technology that change how organisations operate.",
  "healthcare-life-sciences":
    "Healthcare and life sciences at Royal Capital: healthcare services, scientific research and medical innovation with steady, long-term demand.",
  "logistics-transportation":
    "Logistics and transportation at Royal Capital: freight, warehousing and transport networks that support regional and international trade.",
};

export const serviceDescriptions: Record<ServiceSlug, string> = {
  "real-estate":
    "Real estate expertise from Royal Capital: international property, construction and development, guided by market knowledge and careful evaluation.",
  "wealth-management":
    "Wealth management at Royal Capital: clear financial objectives, long-term planning and an understanding of how asset categories behave.",
  "asset-management":
    "Asset management at Royal Capital: understanding types of assets, their commercial potential and what influences their value over time.",
  "venture-marketing":
    "Venture marketing at Royal Capital: helping emerging businesses understand their market, strengthen their position and plan for growth.",
  "mergers-acquisitions":
    "Mergers and acquisitions at Royal Capital: business acquisitions and corporate participation, based on careful commercial evaluation.",
  "corporate-strategic-advisory":
    "Corporate and strategic advisory at Royal Capital: strategic direction, financial structuring and business development through clear analysis.",
};
