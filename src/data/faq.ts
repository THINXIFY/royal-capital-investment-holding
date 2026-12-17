import {
  company,
  companyDescription,
  legalName,
  registeredAddress,
} from "@/config/company";
import { enquiryHref, routes } from "@/config/navigation";
import { investmentSectors } from "@/data/investment-sectors";
import { services } from "@/data/services";
import { formatDate } from "@/lib/format-date";

import { legalRoutes } from "./legal";

/**
 * /faq content (MB-16). Answers are drawn from existing website content.
 * No investment requirements, minimum amounts, returns, fees, response times
 * or regulatory claims.
 */
export const faqSectionIds = {
  hero: "faq-hero",
  directory: "faq-directory",
  contact: "faq-contact",
} as const;

export interface FaqLink {
  label: string;
  href: string;
  /** Enquiry category preselected on the contact form. */
  enquiry?: string;
}

export interface FaqItem {
  q: string;
  a: string;
  links?: readonly FaqLink[];
}

export interface FaqCategory {
  id: string;
  title: string;
  items: readonly FaqItem[];
}

const name = company.displayName;
const list = (names: readonly string[]) =>
  `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export const faqHero = {
  label: "Help & information",
  title: ["Frequently asked", "questions."] as const,
  description:
    "Clear answers about our company, our investment sectors, our services and how to get in touch.",
} as const;

export const faqDirectory = {
  title: "Browse by topic",
  searchLabel: "Search questions",
  searchPlaceholder: "Search questions",
  noResults: "No questions match your search.",
  clear: "Clear search",
} as const;

export const faqCategories: readonly FaqCategory[] = [
  {
    id: "faq-general",
    title: "General Information",
    items: [
      {
        q: `What does ${name} do?`,
        a: companyDescription,
        links: [{ label: "About us", href: routes.about }],
      },
      {
        q: "What guides the way you work?",
        a: "Our work is guided by clear principles: independent thinking, disciplined evaluation and a long-term perspective. Sound governance and responsible business practices support every decision.",
        links: [
          { label: "Our investment strategy", href: routes.strategy },
          { label: "Governance principles", href: routes.corporate },
        ],
      },
      {
        q: `Who leads ${name}?`,
        a: (company.management ?? [])
          .map((m) => `${m.name} is ${m.title} and ${m.role} of ${legalName}.`)
          .join(" "),
        links: [{ label: "Meet our team", href: routes.team }],
      },
      {
        q: "Do you work internationally?",
        a: "Yes. We are based in Switzerland and have an international outlook. We welcome business connections that bring new market knowledge and perspectives from different regions.",
        links: [{ label: "Strategic partnerships", href: routes.partners }],
      },
    ],
  },
  {
    id: "faq-investments",
    title: "Investments",
    items: [
      {
        q: "Which sectors do you focus on?",
        a: `We focus on nine sectors: ${list(investmentSectors.map((s) => s.name))}.`,
        links: [{ label: "Explore all sectors", href: routes.investments }],
      },
      {
        q: "How do you evaluate opportunities?",
        a: "Every opportunity begins with understanding. We assess market conditions, business fundamentals and long-term potential before we take the next step.",
        links: [{ label: "Our strategic approach", href: routes.strategy }],
      },
      {
        q: "Can I present an investment opportunity?",
        a: "Yes. Choose “Investment opportunities” on the contact form and briefly describe the opportunity, your organisation and what you have in mind.",
        links: [
          {
            label: "Share an opportunity",
            href: enquiryHref("investment"),
            enquiry: "investment",
          },
        ],
      },
      {
        q: "Where can I read about investment risk?",
        a: "Our investment disclaimer gives a short overview of investment risk and of how to use the information on this website.",
        links: [
          { label: "Investment disclaimer", href: legalRoutes.disclaimer },
        ],
      },
    ],
  },
  {
    id: "faq-services",
    title: "Professional Services",
    items: [
      {
        q: "Which areas of expertise do you cover?",
        a: `Our six areas of expertise are ${list(services.map((s) => s.name))}. Each has its own page.`,
        links: [{ label: "Our services", href: routes.services }],
      },
      {
        q: "Where can I learn more about a specific service?",
        a: "Each service has its own page describing what it covers and how we approach it. You can reach them from the Services menu or the services overview.",
        links: [{ label: "Browse services", href: routes.services }],
      },
      {
        q: "How do I discuss a service with you?",
        a: "Choose “Professional services” on the contact form and tell us which service you are interested in and what you would like to achieve.",
        links: [
          {
            label: "Ask about a service",
            href: enquiryHref("services"),
            enquiry: "services",
          },
        ],
      },
    ],
  },
  {
    id: "faq-partnerships",
    title: "Strategic Partnerships",
    items: [
      {
        q: "What kinds of partnership do you offer?",
        a: "Investment partnerships, corporate partnerships, international business connections and strategic collaborations that combine different skills and resources.",
        links: [{ label: "Ways to work together", href: routes.partners }],
      },
      {
        q: "How does a partnership conversation start?",
        a: "It starts simply. You tell us about your business and what you are looking for. We discuss your objectives, identify shared interests and, where they align, agree the next steps together.",
      },
      {
        q: "How do I propose a partnership?",
        a: "Select “Strategic partnerships” on the contact form and tell us about your organisation, your expertise and how you see our interests aligning.",
        links: [
          {
            label: "Propose a partnership",
            href: enquiryHref("partnerships"),
            enquiry: "partnerships",
          },
        ],
      },
    ],
  },
  {
    id: "faq-corporate",
    title: "Corporate Information",
    items: [
      {
        q: `Is ${name} a registered Swiss company?`,
        a: `Yes. ${legalName} is a Swiss stock corporation, ${company.legal.legalForm}, registered since ${company.legal.registeredSince ? formatDate(company.legal.registeredSince) : ""} in the canton of Zug.`,
        links: [{ label: "Corporate information", href: routes.corporate }],
      },
      {
        q: "Where is the company registered?",
        a: `${legalName} is officially registered in the ${company.legal.registryName} under number ${company.legal.registrationNumber} (UID ${company.legal.uid}). Its registered office is at ${registeredAddress}.`,
        links: [{ label: "Corporate information", href: routes.corporate }],
      },
      {
        q: "Where can I find company details?",
        a: "Our Corporate information page brings together our company profile and governance principles. Registration details are published there and in our Impressum.",
        links: [
          { label: "Corporate information", href: routes.corporate },
          { label: "Impressum", href: legalRoutes.notice },
        ],
      },
      {
        q: "How can I request corporate information or documents?",
        a: "Choose “Request Private Documents” on our contact page, confirm your email address with the code we send you, and receive the documents by email. For other company information, select “Corporate information” on the contact form.",
        links: [
          {
            label: "Corporate enquiries",
            href: enquiryHref("corporate"),
            enquiry: "corporate",
          },
        ],
      },
      {
        q: "Where can I read your legal and privacy information?",
        a: "Our Impressum, privacy policy, cookie policy and investment disclaimer are linked at the bottom of every page.",
        links: [
          { label: "Privacy policy", href: legalRoutes.privacy },
          { label: "Cookie policy", href: legalRoutes.cookies },
        ],
      },
    ],
  },
  {
    id: "faq-enquiries",
    title: "Contact & Enquiries",
    items: [
      {
        q: "How can I contact you?",
        a: `Write to ${company.contact.email} or use the contact form. Choose the category that best fits your message and add a few details, so it reaches the right people.`,
        links: [
          {
            label: "Contact us",
            href: enquiryHref("general"),
            enquiry: "general",
          },
        ],
      },
      {
        q: "Which enquiry category should I choose?",
        a: "Choose the topic closest to your message: general enquiry, investment opportunities, professional services, strategic partnerships or corporate information. If you are unsure, “General enquiry” is always fine.",
      },
      {
        q: "Can I arrange a meeting?",
        a: "You can ask for a meeting in your message. Please include some background and your preferred format, so we can consider the most suitable next step.",
      },
      {
        q: "What happens to the information I send?",
        a: "We use your details to read and reply to your enquiry. Our privacy policy explains how form submissions are handled and the choices you have.",
        links: [{ label: "Privacy policy", href: legalRoutes.privacy }],
      },
      {
        q: "What if the form says online enquiries are unavailable?",
        a: "It means messages cannot be sent online at the moment, and nothing has been sent. Your entries stay in the form, so you can try again later.",
      },
    ],
  },
];

export const faqContact = {
  label: "Still have a question?",
  title: ["We're happy", "to help."] as const,
  description:
    "If you could not find what you were looking for, send us a message and choose the topic that fits best.",
  cta: "Contact us",
} as const;
