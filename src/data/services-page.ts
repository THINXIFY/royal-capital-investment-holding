import type { ServiceSlug } from "@/data/services";

/**
 * /services page content (MB-09). Approved brief copy plus short supporting
 * lines. Describes areas of expertise only: no regulated services,
 * discretionary management, advisory licences, clients or results.
 */
export const servicesSectionIds = {
  hero: "services-hero",
  expertise: "expertise",
  directory: "service-directory",
  connected: "connected-capabilities",
  approach: "service-approach",
  relationships: "professional-relationships",
  closing: "services-closing",
} as const;

export const servicesHero = {
  label: "Our professional services",
  title: ["Our areas", "of expertise."] as const,
  description:
    "Real estate, business acquisition, financial structuring and strategic development, united by one long-term approach.",
  index: [
    { number: "01", label: "Expertise", id: servicesSectionIds.expertise },
    { number: "02", label: "Services", id: servicesSectionIds.directory },
    { number: "03", label: "Capabilities", id: servicesSectionIds.connected },
    { number: "04", label: "Approach", id: servicesSectionIds.approach },
    {
      number: "05",
      label: "Relationships",
      id: servicesSectionIds.relationships,
    },
  ],
} as const;

export const expertise = {
  label: "Our expertise",
  title: ["Beyond conventional", "thinking."] as const,
  paragraphs: [
    "We bring together investment understanding, asset knowledge and strategic business expertise.",
    "Capital, commercial objectives and changing markets are closely linked. We approach them together, with clarity and discipline.",
  ],
  annotation: "Capital · Assets · Strategy",
  pillars: [
    {
      number: "01",
      title: "Capital",
      body: "Financial objectives, investment structures and long-term priorities.",
    },
    {
      number: "02",
      title: "Assets",
      body: "The fundamentals, characteristics and potential of each asset.",
    },
    {
      number: "03",
      title: "Strategy",
      body: "Business development, strategic alignment and growth.",
    },
  ],
} as const;

export const serviceDirectory = {
  label: "Our professional services",
  title: ["Expertise across", "disciplines."] as const,
  description:
    "Six complementary areas that connect investment with business strategy.",
} as const;

export const connectedCapabilities = {
  label: "Connected capabilities",
  title: ["Stronger through", "connection."] as const,
  description:
    "Capital, assets and business strategy are closely connected. Bringing them together gives a complete view of each opportunity.",
  centre: "Integrated perspective",
  themes: [
    {
      key: "capital",
      title: "Capital",
      body: "Financial structuring, capital decisions and long-term objectives.",
      detail:
        "Capital decisions shape what is possible. Understanding objectives, timeframes and priorities gives every other conversation a clearer foundation.",
      services: [
        "wealth-management",
        "asset-management",
        "corporate-strategic-advisory",
      ],
    },
    {
      key: "assets",
      title: "Assets",
      body: "Property, commercial assets and their development potential.",
      detail:
        "Assets carry value in their characteristics, location and use. Evaluating them carefully links capital to tangible, long-term potential.",
      services: ["real-estate", "asset-management"],
    },
    {
      key: "strategy",
      title: "Strategy",
      body: "Business positioning, strategic transactions and development opportunities.",
      detail:
        "Strategy gives capital and assets direction, from market positioning to business combinations and organisational development.",
      services: [
        "venture-marketing",
        "mergers-acquisitions",
        "corporate-strategic-advisory",
      ],
    },
  ] satisfies ReadonlyArray<{
    key: string;
    title: string;
    body: string;
    detail: string;
    services: readonly ServiceSlug[];
  }>,
} as const;

export const serviceApproach = {
  label: "How we approach business",
  title: ["From understanding", "to direction."] as const,
  description:
    "A structured approach brings clarity, sound evaluation and strong professional relationships.",
  stages: [
    {
      number: "01",
      title: "Understanding",
      body: "We establish a clear picture of objectives, circumstances and business priorities.",
    },
    {
      number: "02",
      title: "Evaluation",
      body: "We examine the facts, the commercial fundamentals and the challenges.",
    },
    {
      number: "03",
      title: "Strategic Direction",
      body: "We define the right approach and the areas that matter most.",
    },
    {
      number: "04",
      title: "Collaboration",
      body: "We work in open dialogue towards shared objectives.",
    },
    {
      number: "05",
      title: "Review",
      body: "We review priorities as circumstances and business environments change.",
    },
  ],
} as const;

export const relationships = {
  label: "Professional relationships",
  title: ["Relationships built", "on understanding."] as const,
  description:
    "Meaningful professional relationships begin with clear communication, mutual understanding and respect for individual business objectives.",
  principles: [
    {
      number: "01",
      title: "Clarity",
      body: "Clear communication and a shared understanding of objectives.",
    },
    {
      number: "02",
      title: "Discretion",
      body: "Respect for confidentiality and sensitive business information.",
    },
    {
      number: "03",
      title: "Responsibility",
      body: "Careful decisions with their wider commercial impact in mind.",
    },
    {
      number: "04",
      title: "Long-Term Perspective",
      body: "Professional relationships built to last.",
    },
  ],
} as const;

export const servicesClosing = {
  title: ["Every opportunity begins", "with a conversation."] as const,
  description:
    "Connect with us to discuss your business objectives and how we can work together.",
} as const;
