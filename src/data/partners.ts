import type { JourneyTheme } from "@/components/animation/HorizontalJourney";

/**
 * /partners content (MB-13). Partnership categories are presented as
 * potential ways to collaborate: no existing partners, agreements,
 * transactions, results or regulatory permissions.
 */
export const partnersSectionIds = {
  hero: "partners-hero",
  journey: "partnership-journey",
  logos: "partner-network",
  approach: "partnership-approach",
  invitation: "partnership-invitation",
} as const;

export const partnersHero = {
  label: "Our partnerships",
  title: ["Partner", "with us."] as const,
  description:
    "Strong business relationships are built on shared interests, clear communication and a long-term vision.",
  primaryCta: "Become a partner",
  secondaryCta: "Ways to work together",
} as const;

export const partnershipJourney = {
  label: "Working together",
  title: ["Different opportunities.", "Shared ambitions."] as const,
  description: "Four ways to build opportunities and work together.",
  navLabel: "Partnership opportunities",
  chapters: [
    {
      number: "01",
      name: "Investment",
      category: "Investment Partnerships",
      theme: "navy" as JourneyTheme,
      title: ["Investing", "together."] as const,
      body: "We welcome businesses and investment professionals who want to pursue shared investment opportunities.",
      points: [
        "Shared investment interests",
        "New opportunities",
        "Long-term collaboration",
      ],
    },
    {
      number: "02",
      name: "Corporate",
      category: "Corporate Partnerships",
      theme: "pearl" as JourneyTheme,
      title: ["Growing", "together."] as const,
      body: "We welcome businesses that seek new opportunities, strong commercial relationships and sustainable growth.",
      points: [
        "Business development",
        "Commercial cooperation",
        "Shared growth opportunities",
      ],
    },
    {
      number: "03",
      name: "International",
      category: "International Partnerships",
      theme: "dark" as JourneyTheme,
      title: ["Beyond", "borders."] as const,
      body: "We welcome international business connections that bring new perspectives, market knowledge and opportunities across different regions.",
      points: [
        "International markets",
        "Cross-border opportunities",
        "Global business relationships",
      ],
    },
    {
      number: "04",
      name: "Strategic",
      category: "Strategic Collaborations",
      theme: "porcelain" as JourneyTheme,
      title: ["Better", "together."] as const,
      body: "Different skills, ideas and resources create new possibilities when businesses work towards shared objectives.",
      points: [
        "Complementary expertise",
        "Shared business objectives",
        "Strategic development",
      ],
    },
  ],
} as const;

/**
 * Partner logos. Add an entry ONLY for a confirmed partner that has
 * approved the use of its name and logo. Files go in
 * public/images/partners/logos/ (SVG preferred, or a transparent PNG/WebP).
 * While this list is empty the partner network section is not rendered.
 */
export interface PartnerLogo {
  name: string;
  /** e.g. "/images/partners/logos/example.svg" */
  logo: string;
  width: number;
  height: number;
  /** Optional partner website, opened in a new tab. */
  href?: string;
}

export const partnerLogos: PartnerLogo[] = [];

export const partnerNetwork = {
  label: "Partner network",
  title: ["The organisations", "we work with."] as const,
  description:
    "Selected organisations we work with, shown with their permission.",
} as const;

export const partnershipApproach = {
  label: "Our approach",
  title: ["Good relationships", "start simply."] as const,
  description:
    "Working together begins with a conversation. We take time to understand your business, your objectives and where our interests align.",
  stages: [
    {
      number: "01",
      title: "Connect",
      body: "Tell us about your business and what you are looking for.",
    },
    {
      number: "02",
      title: "Understand",
      body: "We discuss your objectives and shared interests.",
    },
    {
      number: "03",
      title: "Explore",
      body: "Together, we assess the opportunities and the best way to collaborate.",
    },
    {
      number: "04",
      title: "Collaborate",
      body: "Where our interests align, we discuss the next steps.",
    },
  ],
} as const;

export const partnershipInvitation = {
  label: "Start a conversation",
  title: ["Let's build", "something together."] as const,
  description:
    "Have a business opportunity or an idea for collaboration? We would welcome a conversation.",
  checklistTitle: "Helpful to include",
  checklist: [
    "A short introduction to your business",
    "The type of partnership you have in mind",
    "What you hope to achieve together",
  ],
} as const;
