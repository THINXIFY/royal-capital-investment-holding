import { company, companyDescription } from "@/config/company";

/**
 * /about page content (MB-06). Copy is approved brief text only: no
 * statistics, history, milestones, personnel, licences or regulatory claims.
 */

/** Section anchors, also used by the hero's editorial index. */
export const aboutSectionIds = {
  hero: "about-hero",
  identity: "identity",
  purpose: "about-purpose",
  character: "character",
  responsibility: "responsibility",
  perspective: "business-perspective",
  closing: "about-closing",
} as const;

export const aboutHero = {
  label: `About ${company.displayName}`,
  title: ["Who we are", "and what we do."] as const,
  description:
    "An officially registered Swiss investment holding company, focused on strategic investments, business participation and international development.",
  index: [
    { number: "01", label: "Identity", id: aboutSectionIds.identity },
    { number: "02", label: "Purpose", id: aboutSectionIds.purpose },
    { number: "03", label: "Character", id: aboutSectionIds.character },
    {
      number: "04",
      label: "Responsibility",
      id: aboutSectionIds.responsibility,
    },
    { number: "05", label: "Perspective", id: aboutSectionIds.perspective },
  ],
} as const;

export const identity = {
  label: "Our identity",
  title: ["A broader perspective", "on investment."] as const,
  paragraphs: [
    companyDescription,
    "Our registered purpose includes the acquisition, management and strategic development of businesses, as well as construction and international real estate. Careful evaluation, independent thinking and lasting business relationships guide every step.",
  ],
  focus: [
    {
      number: "01",
      title: "Investment & Participation",
      body: "Investment holding and participation in businesses with long-term potential.",
    },
    {
      number: "02",
      title: "Real Estate & Development",
      body: "Construction, property development and international real estate.",
    },
    {
      number: "03",
      title: "Business Development",
      body: "Acquisition, management and strategic development of businesses.",
    },
  ],
} as const;

export const aboutPurpose = {
  label: "Our purpose",
  title: ["Looking forward.", "Thinking further."] as const,
  vision: {
    numeral: "I",
    label: "Vision",
    heading: "Building value that endures.",
    body: "To build lasting value from Switzerland through strategic investments, business participation and responsible development in international markets.",
  },
  mission: {
    numeral: "II",
    label: "Mission",
    heading: "Turning perspective into purpose.",
    body: "To identify strong opportunities, evaluate them with discipline and drive long-term growth through informed capital decisions and strategic collaboration.",
  },
} as const;

export const character = {
  label: "Our character",
  title: ["Built around", "principles."] as const,
  description:
    "The way we think, evaluate opportunities and approach business is guided by principles that place clarity, responsibility and long-term perspective at the centre of our decisions.",
  principles: [
    {
      number: "01",
      title: "Independent Thinking",
      body: "We rely on objective evaluation and sound judgement, beyond immediate market sentiment.",
    },
    {
      number: "02",
      title: "Disciplined Evaluation",
      body: "We examine commercial fundamentals, risks and strategic relevance before we act.",
    },
    {
      number: "03",
      title: "Responsible Development",
      body: "We take responsibility for our decisions and their wider business impact.",
    },
    {
      number: "04",
      title: "Long-Term Perspective",
      body: "We focus on enduring value, not short-term gains.",
    },
  ],
} as const;

export const responsibility = {
  label: "Responsible business",
  title: ["Responsibility", "in every decision."] as const,
  description:
    "Sound governance and responsible business practices are the foundation of our investment decisions and professional relationships.",
  /** Shown beneath the rows: these are guiding principles, not certified policies. */
  items: [
    {
      number: "01",
      title: "Accountability",
      body: "Clear responsibility for our decisions, commitments and business relationships.",
    },
    {
      number: "02",
      title: "Risk Awareness",
      body: "Financial, commercial and operational risks assessed for every opportunity.",
    },
    {
      number: "03",
      title: "Business Ethics",
      body: "Integrity, professional conduct and responsible business practices.",
    },
    {
      number: "04",
      title: "Transparency",
      body: "Clear communication and reliable information.",
    },
    {
      number: "05",
      title: "Confidentiality",
      body: "Sensitive information handled with professional discretion.",
    },
  ],
} as const;

export const businessPerspective = {
  label: "Beyond the immediate",
  title: ["Opportunity through", "a wider lens."] as const,
  description:
    "Our diversified approach connects industries, markets and long-term business opportunities.",
  cards: [
    {
      number: "01",
      title: "Industries & Assets",
      body: "Established industries, commercial assets and growing businesses.",
    },
    {
      number: "02",
      title: "Innovation & Development",
      body: "Technological progress that changes how businesses compete.",
    },
    {
      number: "03",
      title: "International Markets",
      body: "Regional strengths and cross-border business.",
    },
    {
      number: "04",
      title: "Strategic Relationships",
      body: "Complementary expertise and aligned business interests.",
    },
  ],
} as const;

export const aboutClosing = {
  title: ["Discover what", "drives us."] as const,
  description:
    "Explore our investment sectors, our strategy and the ways we work with business partners.",
} as const;
