/**
 * /corporate content (MB-14). Governance principles are business principles,
 * not certified standards or regulatory claims. Company details come only
 * from src/config/company.ts; documents only from corporate-documents.ts.
 */
export const corporateSectionIds = {
  hero: "corporate-hero",
  profile: "corporate-profile",
  documents: "corporate-documents",
  governance: "corporate-governance",
  enquiries: "corporate-enquiries",
} as const;

export const corporateHero = {
  label: "Corporate information",
  title: ["Corporate", "information."] as const,
  description:
    "An officially registered Swiss company. Our registration details and the principles that guide our business.",
} as const;

export const corporateProfile = {
  label: "Corporate profile",
  title: ["Our corporate", "identity."] as const,
  description:
    "Our company details, as entered in the official Swiss registers.",
  statement: ["A diversified perspective.", "A long-term approach."] as const,
  verifyTitle: "Verify these details",
  verifyBody:
    "Our entries can be checked directly in the official registers. The business purpose above is a summary in English.",
  pendingTitle: "Registered company details",
  pendingBody:
    "Registered company details will be shown here once they are confirmed. For company information, please send us a corporate enquiry.",
  pendingCta: "Corporate enquiries",
} as const;

export const corporateDocumentsCopy = {
  label: "Document centre",
  title: ["Corporate", "documents."] as const,
  description:
    "Access available company documents and published corporate information.",
} as const;

export const corporateGovernance = {
  label: "Corporate governance",
  title: ["Responsibility in", "every decision."] as const,
  description:
    "Our approach to business is guided by clear responsibilities, careful evaluation and a long-term perspective.",
  statement: ["Clear principles.", "Responsible decisions."] as const,
  principles: [
    {
      number: "01",
      title: "Accountability",
      body: "Clear responsibilities and considered decision-making are the foundation of responsible business management.",
    },
    {
      number: "02",
      title: "Business Integrity",
      body: "We value professional conduct, honest communication and respectful business relationships.",
    },
    {
      number: "03",
      title: "Risk Awareness",
      body: "We identify risks and challenges early and weigh them in every business decision.",
    },
    {
      number: "04",
      title: "Transparency",
      body: "We communicate clearly and provide relevant information for well-informed business discussions.",
    },
    {
      number: "05",
      title: "Confidentiality",
      body: "We handle sensitive business information with care and discretion.",
    },
  ],
} as const;

export const corporateEnquiries = {
  label: "Corporate enquiries",
  title: ["How can", "we help?"] as const,
  description:
    "For questions about our company, corporate information or business activities, please get in touch.",
  topics: [
    "Company information",
    "Corporate documentation",
    "General business enquiries",
  ],
} as const;
