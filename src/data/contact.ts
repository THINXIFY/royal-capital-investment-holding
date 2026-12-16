/**
 * /contact content (MB-15). Contact details come only from
 * src/config/company.ts; enquiry categories from src/data/home.ts. Answers
 * promise no response times or meeting availability.
 */
export const contactSectionIds = {
  hero: "contact-hero",
  enquiry: "contact-enquiry",
  faq: "contact-faq",
} as const;

export const contactHero = {
  label: "Contact us",
  title: ["Get in", "touch."] as const,
  description:
    "Have a question, a business opportunity or an idea for collaboration? We would love to hear from you.",
} as const;

export const contactPanel = {
  title: "We're here to listen.",
  description:
    "Whether you have a question, an idea or an opportunity to discuss, we would be glad to hear from you.",
  /** Replaces the description while no email address or telephone number is confirmed. */
  formOnly:
    "Have a question, an idea or an opportunity to discuss? Please send us a message using the form on this page.",
  /** Used instead while the form cannot deliver messages either. */
  postOnly:
    "Have a question, an idea or an opportunity to discuss? Please write to us at our registered office.",
  corporateLink: "Corporate information",
} as const;

export const contactForm = {
  title: "Send us a message.",
  description: "Tell us how we can help.",
  submit: "Send message",
  privacy:
    "By sending this message, you agree that we may use the details you provide to respond to your enquiry.",
} as const;

export const contactFaq = {
  label: "Questions",
  title: ["Frequently asked", "questions."] as const,
  items: [
    {
      title: "How can I contact Royal Capital?",
      body: "Use the form on this page. Choose the category that best fits your message, add a few details and send it. Your message goes to the right people based on the category you choose.",
    },
    {
      title: "Can I discuss a business opportunity?",
      body: "Yes. Choose “Investment opportunities” or “General enquiry” and briefly describe the opportunity, your organisation and what you have in mind.",
    },
    {
      title: "Can I enquire about a partnership?",
      body: "Yes. Select “Strategic partnerships” and tell us about your organisation, your expertise and how you see our interests aligning.",
    },
    {
      title: "How can I request corporate information?",
      body: "Use “Request Private Documents” on this page to receive our company documents by email. For anything else, select “Corporate information” in the form. Our registration details are published on the Corporate information page.",
    },
    {
      title: "Can I arrange a meeting?",
      body: "You can ask for a meeting in your message. Please include some background and your preferred format, so we can consider the most suitable next step.",
    },
  ],
} as const;
