import { company } from "@/config/company";
import { routes } from "@/config/navigation";
import { partnersImages } from "@/data/images";

/**
 * /partners page copy (redesign). Partner organisations and individuals
 * live in src/data/partner-network.ts and appear only once approved.
 * Nothing here states an existing partnership, count, agreement or result.
 */

export const partnersPageIds = {
  hero: "partners-hero",
  network: "partner-network",
  spotlight: "partner-spotlight",
  collaborate: "how-we-collaborate",
  opportunities: "partnership-opportunities",
  closing: "partners-closing",
} as const;

/** /contact with the Partnerships category preselected, scrolled to the form. */
export const partnershipEnquiryHref = `${routes.contact}?enquiry=partnerships#contact-enquiry`;

export const partnersPageHero = {
  label: "Strategic Partnerships",
  title: {
    lead: "Value Through",
    emphasis: "Partnership.",
  },
  description:
    "We believe meaningful collaboration begins with shared objectives, complementary expertise and a long-term perspective.",
  network: "Explore Our Network",
  /** Used instead of "Explore Our Network" while no partner is approved. */
  networkFallback: "How We Collaborate",
  become: "Become a Partner",
} as const;

export const partnersNetworkCopy = {
  label: "Strategic Partner Network",
  title: ["Connecting Expertise", "Across Global Industries."] as const,
} as const;

export const partnersSpotlightCopy = {
  label: "Individual Partners",
  title: ["Exceptional People.", "Shared Ambitions."] as const,
} as const;

export const partnersCollaborate = {
  label: "How We Collaborate",
  title: ["Partnerships Built on Trust", "and Shared Ambition."] as const,
  principles: [
    {
      title: "Strategic Alignment",
      body: "We begin with shared objectives, so every collaboration rests on a clear and common direction.",
    },
    {
      title: "Mutual Trust",
      body: "Open communication and reliability form the foundation of every relationship we build.",
    },
    {
      title: "Shared Expertise",
      body: "Complementary knowledge and experience create possibilities neither side could reach alone.",
    },
    {
      title: "Responsible Governance",
      body: "Transparency, accountability and sound decision-making guide how we work together.",
    },
    {
      title: "Long-Term Commitment",
      body: "We value relationships that grow over time rather than short-term transactions.",
    },
  ],
} as const;

export const partnersOpportunities = {
  label: "Partnership Opportunities",
  title: ["Explore Opportunities", "to Work Together."] as const,
  cta: "Discuss this",
  image: partnersImages.chapters.investment,
  panels: [
    {
      title: "Investment Opportunities",
      body: "Present an investment opportunity or a business that may align with our long-term perspective.",
    },
    {
      title: "Institutional Partnerships",
      body: "Explore collaboration with institutions that share our commitment to responsible, long-term value.",
    },
    {
      title: "Co-Investment Opportunities",
      body: "Discuss investing alongside one another where objectives, horizons and expectations align.",
    },
    {
      title: "Business Development",
      body: "Work with us on commercial initiatives, new markets and complementary business relationships.",
    },
    {
      title: "International Expansion",
      body: "Talk to us about cross-border opportunities and growth in new regions.",
    },
  ],
} as const;

export const partnersClosing = {
  title: ["Let’s Build Lasting", "Value Together."] as const,
  description:
    "Connect with Royal Capital Investment Holding AG to explore prospective business relationships and strategic collaboration.",
  email: company.contact.email,
  cta: "Become a Partner",
} as const;
