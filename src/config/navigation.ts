import { homeSectionIds as ids } from "@/data/home";
import {
  investmentsImages,
  servicesPageImages,
  type ManagedImage,
} from "@/data/images";
import { investmentSectors } from "@/data/investment-sectors";
import { investmentsSectionIds } from "@/data/investments";
import {
  isLegalDocumentPublished,
  legalDocuments,
  legalRoutes,
} from "@/data/legal";
import { services } from "@/data/services";
import { servicesSectionIds } from "@/data/services-page";
import type { NavItem } from "@/types/content";

/** Every planned public route. Paths are reserved here; most are not built yet. */
export const routes = {
  home: "/",
  about: "/about",
  investments: "/investments",
  investment: (slug: string) => `/investments/${slug}`,
  services: "/services",
  service: (slug: string) => `/services/${slug}`,
  strategy: "/strategy",
  partners: "/partners",
  team: "/team",
  corporate: "/corporate",
  contact: "/contact",
  faq: "/faq",
  legal: legalRoutes.notice,
  privacy: legalRoutes.privacy,
  disclaimer: legalRoutes.disclaimer,
  cookies: legalRoutes.cookies,
} as const;

/**
 * Routes that actually exist. A link whose path is not listed here renders as
 * an explicitly unavailable ("in development") item instead of a broken link.
 * Add a path here in the same change that builds its page.
 */
export const availableRoutes: ReadonlySet<string> = new Set<string>([
  routes.home,
  routes.about,
  routes.investments,
  ...investmentSectors.map((s) => routes.investment(s.slug)),
  routes.services,
  ...services.map((s) => routes.service(s.slug)),
  routes.strategy,
  routes.team,
  routes.partners,
  routes.corporate,
  routes.contact,
  routes.faq,
  // Legal pages: approved documents, or clearly marked drafts before launch.
  ...Object.values(legalDocuments)
    .filter(isLegalDocumentPublished)
    .map((d) => d.route),
]);

/** True for in-page anchors, external URLs and built internal routes. */
export function isRouteAvailable(href: string): boolean {
  if (href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href)) return true;
  const path = href.split(/[?#]/)[0] || "/";
  return availableRoutes.has(path);
}

/** In-page homepage anchors (available today). */
/**
 * Contact destination with an enquiry category preselected. Uses the /contact
 * page once it exists, otherwise the homepage enquiry section.
 */
export function enquiryHref(category?: string): string {
  const q = category ? `?enquiry=${category}` : "";
  return isRouteAvailable(routes.contact)
    ? `${routes.contact}${q}`
    : `/${q}#${ids.contact}`;
}

export const anchors = {
  overview: `/#${ids.overview}`,
  investments: `/#${ids.investments}`,
  services: `/#${ids.services}`,
  purpose: `/#${ids.purpose}`,
  philosophy: `/#${ids.philosophy}`,
  strategy: `/#${ids.strategy}`,
  global: `/#${ids.global}`,
  values: `/#${ids.values}`,
  partnerships: `/#${ids.partnerships}`,
  corporate: `/#${ids.corporate}`,
  contact: `/#${ids.contact}`,
} as const;

/**
 * Header navigation, in display order. "Contact us" renders as the header
 * action button. Items with children open a menu (see `navMenus`); a parent's
 * `href` is its own landing page, shown in the menu only once it exists.
 */
export const primaryNavigation: readonly NavItem[] = [
  { label: "Home", href: routes.home, sectionIds: ["home-hero"] },
  {
    label: "About",
    href: routes.about,
    sectionIds: [ids.overview, ids.purpose, ids.philosophy, ids.values],
  },
  {
    label: "Investments",
    href: routes.investments,
    sectionIds: [ids.investments],
    children: investmentSectors.map((s) => ({
      label: s.name,
      href: routes.investment(s.slug),
    })),
  },
  {
    label: "Services",
    href: routes.services,
    sectionIds: [ids.services],
    children: services.map((s) => ({
      label: s.name,
      href: routes.service(s.slug),
    })),
  },
  {
    label: "Strategy",
    href: routes.strategy,
    sectionIds: [ids.strategy, ids.global, ids.partnerships],
  },
  { label: "Team", href: routes.team },
  {
    label: "Corporate",
    href: routes.corporate,
    sectionIds: [ids.corporate],
    children: [
      { label: "Corporate information", href: routes.corporate },
      { label: "Strategic partnerships", href: routes.partners },
    ],
  },
];

export const contactNavigation: NavItem = {
  label: "Contact us",
  href: enquiryHref(),
  sectionIds: [ids.contact],
};

/** Editorial content for the header menus, keyed by navigation label. */
export interface NavMenu {
  kind: "mega" | "list";
  /** Heading above the link list. */
  listLabel: string;
  /** Lead link (the section's landing page). */
  overview?: { label: string; href: string; text: string };
  /** Photographic feature column (mega menus). */
  feature?: { image: ManagedImage; title: string; cta: NavItem };
  /** One-line descriptions for list-menu children, by href. */
  notes?: Record<string, string>;
}

export const navMenus: Record<string, NavMenu> = {
  Investments: {
    kind: "mega",
    listLabel: "Investment sectors",
    overview: {
      label: "Investment universe",
      href: routes.investments,
      text: "How our nine sectors connect",
    },
    feature: {
      image: investmentsImages.hero,
      title: "Nine sectors. One long-term perspective.",
      cta: { label: "Explore all investments", href: routes.investments },
    },
  },
  Services: {
    kind: "mega",
    listLabel: "Professional services",
    overview: {
      label: "Our services",
      href: routes.services,
      text: "Six areas of expertise",
    },
    feature: {
      image: servicesPageImages.hero,
      title: "Expertise with purpose.",
      cta: { label: "Explore all services", href: routes.services },
    },
  },
  Corporate: {
    kind: "list",
    listLabel: "Corporate",
    notes: {
      [routes.corporate]: "Company details and governance",
      [routes.partners]: "Ways to work together",
    },
  },
};

export interface FooterColumn {
  title: string;
  links: readonly NavItem[];
}

/**
 * Footer directory. Links whose route is not built yet are hidden by the
 * footer (never rendered as dead links) and appear once the page exists.
 */
export const footerNavigation: readonly FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About us", href: routes.about },
      { label: "Our team", href: routes.team },
      { label: "Investment strategy", href: routes.strategy },
      { label: "Strategic partnerships", href: routes.partners },
      { label: "Corporate information", href: routes.corporate },
    ],
  },
  {
    title: "Investments",
    links: [
      { label: "Investment universe", href: routes.investments },
      { label: "Real Estate", href: routes.investment("real-estate") },
      {
        label: "Energy & Infrastructure",
        href: routes.investment("energy-infrastructure"),
      },
      { label: "Private Equity", href: routes.investment("private-equity") },
      {
        label: "Explore all sectors",
        href: `${routes.investments}#${investmentsSectionIds.universe}`,
      },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Our services", href: routes.services },
      { label: "Wealth Management", href: routes.service("wealth-management") },
      { label: "Asset Management", href: routes.service("asset-management") },
      {
        label: "Mergers & Acquisitions",
        href: routes.service("mergers-acquisitions"),
      },
      {
        label: "Explore all services",
        href: `${routes.services}#${servicesSectionIds.directory}`,
      },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "Contact us", href: enquiryHref() },
      {
        label: "Corporate enquiries",
        href: enquiryHref("corporate"),
      },
      { label: "Frequently asked questions", href: routes.faq },
      { label: "Investment disclaimer", href: routes.disclaimer },
    ],
  },
];

/** Legal bar links (MB-16): shown only while each page is published. */
export const legalNavigation: readonly NavItem[] = [
  { label: "Impressum", href: routes.legal },
  { label: "Privacy policy", href: routes.privacy },
  { label: "Cookie policy", href: routes.cookies },
  { label: "Disclaimer", href: routes.disclaimer },
];

/** Routes whose first section is a full-bleed dark hero the header overlays. */
export const overlayHeaderRoutes: ReadonlySet<string> = new Set<string>([
  routes.home,
  // Proposed homepage preview (unlinked, noindex) awaiting client approval.
  "/home-new",
  routes.about,
  routes.investments,
  ...investmentSectors.map((s) => routes.investment(s.slug)),
  routes.services,
  ...services.map((s) => routes.service(s.slug)),
  routes.strategy,
  routes.team,
  routes.partners,
  routes.corporate,
  routes.contact,
  routes.faq,
  ...Object.values(legalRoutes),
]);
