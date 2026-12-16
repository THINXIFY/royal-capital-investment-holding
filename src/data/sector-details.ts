import type { InvestmentSectorSlug } from "@/data/investment-sectors";

/**
 * /investments/[slug] content (MB-08), keyed by the centralised sector slug.
 *
 * Copy describes areas of interest and an investment perspective only: no
 * holdings, transactions, portfolio companies, figures, operational
 * capabilities or regulatory claims.
 */
export interface SectorDetail {
  /** Hero heading: white serif line, then gold italic line. */
  heroTitle: readonly [string, string];
  /** 20–30 words. */
  intro: string;
  overview: {
    title: readonly [string, string];
    /** Two paragraphs, 80–110 words in total. */
    paragraphs: readonly [string, string];
  };
  /** Four areas of interest, 20–35 words each; images align by index. */
  focus: ReadonlyArray<{ title: string; body: string }>;
  related: readonly [InvestmentSectorSlug, InvestmentSectorSlug];
  /** Overview photograph side, alternated across sectors for variety. */
  imageSide: "left" | "right";
}

export const sectorDetails: Record<InvestmentSectorSlug, SectorDetail> = {
  "real-estate": {
    heroTitle: ["Real", "Estate"],
    intro:
      "International real estate, construction and development, selected for location, design quality and lasting relevance as cities change.",
    overview: {
      title: ["Value in the", "built environment."],
      paragraphs: [
        "Property connects capital with the places where people live, work and meet. We focus on assets whose location, specification and setting give them a lasting role within their surroundings. Good property also shapes how a place feels and functions for years to come.",
        "We look at the built environment as a whole: how a building serves its occupiers, how a neighbourhood is evolving and where thoughtful development or renewal strengthens long-term value. Each opportunity is weighed against market conditions, planning context and the quality of its design.",
      ],
    },
    focus: [
      {
        title: "Commercial Property",
        body: "Offices, retail and logistics space in established locations, assessed for occupier demand, building quality and the role each asset plays within its local commercial market.",
      },
      {
        title: "Residential Development",
        body: "Well-designed homes in areas with sustained housing demand, where careful planning, sound construction and attention to community needs create enduring residential value.",
      },
      {
        title: "Mixed-Use Developments",
        body: "Schemes combining living, working and leisure space, creating active places that respond to how urban communities increasingly prefer to use their neighbourhoods.",
      },
      {
        title: "Property Repositioning",
        body: "Existing buildings with untapped potential, where refurbishment, a change of use or improved environmental performance restores relevance and extends their useful life.",
      },
    ],
    related: ["energy-infrastructure", "private-equity"],
    imageSide: "right",
  },

  "energy-infrastructure": {
    heroTitle: ["Energy &", "Infrastructure"],
    intro:
      "Renewable generation, power networks and the physical systems that economies depend upon, viewed through a long-term lens as energy demand grows and the transition to cleaner sources gathers pace.",
    overview: {
      title: ["Powering long-term", "development."],
      paragraphs: [
        "Reliable energy and resilient infrastructure underpin almost every other industry. As electricity demand rises and generation shifts toward renewable sources, the systems that produce, store and move power are being rebuilt. Investment in these systems tends to unfold over decades rather than market cycles, rewarding careful planning and patient capital.",
        "We follow this transition closely, across generation, transmission and the wider infrastructure that supports economic activity. Long asset lives, regulatory frameworks and technological change all shape our assessment of where durable value lies.",
      ],
    },
    focus: [
      {
        title: "Renewable Energy",
        body: "Wind, solar and other low-carbon generation, assessed for resource quality, grid access and the policy environment that shapes long-term viability.",
      },
      {
        title: "Energy Infrastructure",
        body: "Substations, storage and the connective equipment that allows power to flow reliably between generation sources and the communities and businesses that depend on it.",
      },
      {
        title: "Utilities & Power Systems",
        body: "Transmission networks, distribution grids and essential utility services, where stable demand and long operating horizons align with a patient investment perspective.",
      },
      {
        title: "Infrastructure Development",
        body: "Large-scale engineering projects such as hydropower, transport links and public works that support regional growth and require careful, long-range evaluation.",
      },
    ],
    related: ["oil-petroleum", "logistics-transportation"],
    imageSide: "left",
  },

  "oil-petroleum": {
    heroTitle: ["Oil &", "Petroleum"],
    intro:
      "A disciplined view of petroleum resources and the processing, storage and distribution networks that continue to supply industry, transport and energy markets around the world.",
    overview: {
      title: ["Perspective across", "energy markets."],
      paragraphs: [
        "Petroleum remains a significant part of the global energy mix, supplying fuels and feedstocks to industry and transport. Its value chain spans exploration, refining, storage and distribution across many markets. Few industries are as closely tied to global trade, industrial output and the daily movement of people and goods.",
        "Our perspective takes account of this full chain, alongside price cycles, regulation and the gradual evolution of energy demand. We focus on established infrastructure, operational discipline and responsible practices in a changing sector.",
      ],
    },
    focus: [
      {
        title: "Petroleum Resources",
        body: "Upstream resources and production, assessed for geology, operating environment and each asset's position against long-term demand and environmental expectations.",
      },
      {
        title: "Processing & Refining",
        body: "Refining and processing facilities that convert crude into fuels and industrial products, where efficiency, reliability and environmental performance carry particular weight.",
      },
      {
        title: "Energy Distribution",
        body: "Pipelines, rail terminals and supply networks that move petroleum products between producers and markets, valued for their connectivity and dependable throughput.",
      },
      {
        title: "Industrial Infrastructure",
        body: "Storage terminals, tank farms and supporting industrial assets that provide capacity, flexibility and security of supply within regional energy systems.",
      },
    ],
    related: ["energy-infrastructure", "logistics-transportation"],
    imageSide: "right",
  },

  "precious-metals": {
    heroTitle: ["Precious", "Metals"],
    intro:
      "Gold, silver and related metals as tangible assets, from the markets where they trade to the mining and processing that bring them into circulation.",
    overview: {
      title: ["Perspective on", "tangible value."],
      paragraphs: [
        "Precious metals have held a distinctive place in commerce for centuries. Their physical scarcity, wide recognition and established markets give them a character unlike most other asset classes. Gold and silver in particular have long served as reference points for value during periods of economic uncertainty.",
        "We look at precious metals across their full journey, from extraction and refining to trading and industrial use. Our perspective pays attention to supply dynamics, market liquidity and the responsible sourcing standards that increasingly define the sector.",
      ],
    },
    focus: [
      {
        title: "Gold & Silver",
        body: "Physical gold and silver as tangible stores of value, with attention to provenance, secure custody and the role each metal plays across economic cycles.",
      },
      {
        title: "Precious Metals Markets",
        body: "The established exchanges and markets through which precious metals are priced and traded, assessed for liquidity, transparency and long-term demand.",
      },
      {
        title: "Mining & Processing",
        body: "Extraction and refining activity, assessed for resource quality, operating standards, environmental stewardship and the relationship between mines and their surrounding communities.",
      },
      {
        title: "Industrial Applications",
        body: "Demand from electronics, healthcare and manufacturing, where the physical properties of precious metals create uses that extend well beyond their traditional role as stores of value.",
      },
    ],
    related: ["private-equity", "strategic-opportunities"],
    imageSide: "left",
  },

  "private-equity": {
    heroTitle: ["Private", "Equity"],
    intro:
      "Corporate participation in privately held businesses with sound fundamentals and room to grow, selected for the quality of their operations, management and markets.",
    overview: {
      title: ["Potential within", "private enterprise."],
      paragraphs: [
        "Many capable businesses operate away from public markets, built over years by founders and committed management teams. Their strengths often lie in specialist knowledge, loyal customers and practical operating experience. Many are well established yet still have considerable room to develop.",
        "We focus on private enterprises where patient capital and constructive engagement support the next stage of development. We look closely at business models, governance and growth prospects, with a preference for relationships built on shared objectives rather than short-term outcomes.",
      ],
    },
    focus: [
      {
        title: "Established Businesses",
        body: "Mature companies with proven products, steady customer relationships and experienced teams, where continuity, sound governance and careful stewardship matter as much as growth.",
      },
      {
        title: "Growth Opportunities",
        body: "Businesses ready to expand into new markets, products or capacity, where additional capital and strategic support help convert momentum into sustainable scale.",
      },
      {
        title: "Business Transformation",
        body: "Companies facing operational or strategic change, where modernised processes, renewed facilities or a refocused direction unlocks hidden value.",
      },
      {
        title: "Strategic Acquisitions",
        body: "Opportunities to bring complementary businesses together, assessed for strategic fit, cultural alignment and the practical integration needed for a combination to succeed.",
      },
    ],
    related: ["strategic-opportunities", "technology-artificial-intelligence"],
    imageSide: "right",
  },

  "strategic-opportunities": {
    heroTitle: ["Strategic", "Opportunities"],
    intro:
      "Distinctive situations that sit beyond conventional sector definitions, where changing markets, new relationships or unmet needs create room for strategic participation.",
    overview: {
      title: ["Looking beyond", "conventional boundaries."],
      paragraphs: [
        "Some of the most interesting opportunities do not fit neatly within a single industry. They emerge where markets are developing, where sectors converge or where established approaches no longer meet changing needs. Recognising them early requires curiosity, broad networks and a willingness to look past familiar categories.",
        "We stay flexible and evaluate each situation on its own merits. Strategic relevance, credible partners and a clear understanding of risk guide our decisions.",
      ],
    },
    focus: [
      {
        title: "Emerging Markets",
        body: "Economies where growing populations, urbanisation and expanding commerce create new demand, assessed with careful attention to local conditions, governance and long-term stability.",
      },
      {
        title: "Business Development",
        body: "Early-stage ventures and new business lines with a clear commercial rationale, where experienced guidance and patient support help an idea mature into an enterprise.",
      },
      {
        title: "Cross-Sector Opportunities",
        body: "Situations that connect industries, such as energy and logistics or technology and healthcare, where combined perspectives reveal value that single-sector views overlook.",
      },
      {
        title: "Strategic Collaboration",
        body: "Partnerships and joint initiatives with aligned organisations, built on complementary strengths, shared objectives and clearly defined responsibilities from the outset.",
      },
    ],
    related: ["private-equity", "technology-artificial-intelligence"],
    imageSide: "left",
  },

  "technology-artificial-intelligence": {
    heroTitle: ["Technology &", "Artificial Intelligence"],
    intro:
      "Artificial intelligence, digital infrastructure and enterprise technology that change how organisations operate, compete and serve their customers.",
    overview: {
      title: ["Innovation shaping", "tomorrow."],
      paragraphs: [
        "Technology now shapes nearly every industry, from how goods are made to how services are delivered. Advances in data, computing power and artificial intelligence are accelerating that influence. The pace of change rewards a clear view of which developments are likely to endure and which may simply pass.",
        "We look beyond short-lived trends toward technologies with practical, lasting applications. We look at the infrastructure that digital systems require, the enterprises adopting them and the specialist businesses developing tools that make organisations more capable, efficient and secure.",
      ],
    },
    focus: [
      {
        title: "Artificial Intelligence",
        body: "Applied machine learning and intelligent software with clear commercial use, assessed for data quality, responsible development and measurable value for the organisations adopting it.",
      },
      {
        title: "Digital Infrastructure",
        body: "Data centres, connectivity and cloud capacity that support a growing digital economy, where reliability, energy efficiency and long-term demand inform our perspective.",
      },
      {
        title: "Enterprise Technology",
        body: "Software and systems that help businesses manage operations, information and customer relationships, valued for dependable performance and the depth of their integration.",
      },
      {
        title: "Automation & Intelligent Systems",
        body: "Robotics and automated processes that improve precision, safety and productivity across manufacturing, logistics and other industries facing rising operational demands.",
      },
    ],
    related: ["healthcare-life-sciences", "private-equity"],
    imageSide: "right",
  },

  "healthcare-life-sciences": {
    heroTitle: ["Healthcare &", "Life Sciences"],
    intro:
      "Healthcare services, scientific research and medical innovation that contribute to better outcomes and meet steady, long-term demand.",
    overview: {
      title: ["Progress through", "scientific innovation."],
      paragraphs: [
        "Ageing populations, scientific discovery and rising expectations of care continue to reshape healthcare. The sector combines essential services with some of the most rigorous research and development in any industry. Demand for better diagnosis, treatment and care continues to grow across many markets, supported by long-term demographic change.",
        "We look across care delivery, research and medical technology with respect for the sector's complexity. Clinical evidence, regulatory pathways and ethical responsibility are central to how we view its long-term potential.",
      ],
    },
    focus: [
      {
        title: "Healthcare Infrastructure",
        body: "Hospitals, clinics and specialist care facilities, assessed for their role in meeting community needs and for the quality of their design, operation and patient environment.",
      },
      {
        title: "Biotechnology",
        body: "Research-led companies developing biological therapies, diagnostics and tools, assessed for scientific foundations, development milestones and the practical path toward patient benefit.",
      },
      {
        title: "Pharmaceutical Development",
        body: "Drug development and specialist manufacturing, where quality systems, regulatory approval and reliable supply chains are fundamental to long-term value and patient trust.",
      },
      {
        title: "Medical Technology",
        body: "Imaging, diagnostic and treatment equipment that improves accuracy and efficiency of care, assessed for clinical adoption, servicing needs and continuing innovation.",
      },
    ],
    related: ["technology-artificial-intelligence", "strategic-opportunities"],
    imageSide: "left",
  },

  "logistics-transportation": {
    heroTitle: ["Logistics &", "Transportation"],
    intro:
      "Freight, warehousing and transport networks that move goods between producers, markets and consumers: essential infrastructure for regional and international trade.",
    overview: {
      title: ["Connecting markets.", "Enabling movement."],
      paragraphs: [
        "Every economy relies on the efficient movement of goods. Ports, warehouses, road and rail networks form the physical links between manufacturers, retailers and customers across continents. Their efficiency influences costs, delivery times and the competitiveness of businesses that rely on dependable access to customers and suppliers.",
        "Logistics and transportation are infrastructure with enduring relevance, shaped by trade patterns, e-commerce and the pursuit of more resilient supply chains. Location, connectivity and operational efficiency guide our view of where long-term value is created.",
      ],
    },
    focus: [
      {
        title: "Freight & Distribution",
        body: "Road freight, distribution hubs and the services that consolidate and deliver goods, assessed for network reach, operating efficiency and proximity to major consumer markets.",
      },
      {
        title: "Supply Chain Infrastructure",
        body: "Warehouses, fulfilment centres and storage facilities that keep products moving, valued for strategic location, modern specification and adaptability to changing demand.",
      },
      {
        title: "Commercial Transportation",
        body: "Truck fleets, rail freight and related services that carry goods between regions, assessed for reliability, safety standards and progress toward lower-emission operations.",
      },
      {
        title: "Ports & Logistics Facilities",
        body: "Container terminals, inland ports and intermodal facilities that connect sea, rail and road, forming critical gateways for international trade and domestic distribution.",
      },
    ],
    related: ["energy-infrastructure", "oil-petroleum"],
    imageSide: "right",
  },
};

export const sectorDetailSectionIds = {
  hero: "sector-hero",
  overview: "sector-overview",
  focus: "sector-focus",
  related: "sector-related",
} as const;
