import "server-only";

/**
 * Partner network: the single source for organisations and individuals that
 * may be shown on /partners.
 *
 * Publication rule (enforced by `approvedOrganisations` and
 * `approvedEntrepreneurs` below): an entry is rendered ONLY with
 * `status: "approved"`, which means BOTH
 *   1. the partnership with Royal Capital Investment Holding AG is
 *      confirmed in writing, and
 *   2. the organisation or person has given permission to display their
 *      name, logo or portrait in this context.
 * Set `approval` to a short note of that evidence (who confirmed, when).
 *
 * Every entry below is a CANDIDATE prepared for internal review: none has
 * been confirmed. Public descriptions and biographies explain who these
 * organisations and people are; they do not establish a relationship, and
 * nothing here may be presented as an agreement, joint investment or
 * endorsement. The development server is the only place that displays the
 * full candidate list. Production requires approval and a supplied asset.
 *
 * Logos: transparent PNGs in public/images/partners/icons/, used at their
 * original proportions and colours.
 * `unverified-nexus-mutual.png` in that folder matches no candidate and is
 * not referenced.
 */

export type ApprovalStatus = "approved" | "pending";

export interface PartnerOrganisation {
  slug: string;
  name: string;
  industry: string;
  /** Factual description of the organisation's business (≈ 20–30 words). */
  description: string;
  website: string;
  logo: { src: string; width: number; height: number } | null;
  status: ApprovalStatus;
  /** Internal: evidence of confirmation and logo permission, or what is missing. */
  approval: string;
}

export interface Entrepreneur {
  slug: string;
  name: string;
  focus: string;
  /** Factual biography (≈ 40–50 words), checked against `source`. */
  bio: string;
  source: { label: string; href: string };
  /** Authorised photograph with usage rights; null until supplied. */
  portrait: { src: string; width: number; height: number; alt: string } | null;
  status: ApprovalStatus;
  approval: string;
}

const PENDING =
  "Candidate only: partnership and permission to display not yet confirmed in writing.";

const logo = (file: string, width: number, height: number) => ({
  src: `/images/partners/icons/${file}.png`,
  width,
  height,
});

export const partnerOrganisations: readonly PartnerOrganisation[] = [
  {
    slug: "swiss-life",
    name: "Swiss Life",
    industry: "Financial Services",
    description:
      "Swiss Life is a Zurich-based provider of life insurance, pensions and financial advice, with asset management for private and institutional clients in Switzerland and across Europe.",
    website: "https://www.swisslife.com",
    logo: logo("swiss-life", 4256, 1181),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "mercedes-benz",
    name: "Mercedes-Benz",
    industry: "Mobility & Engineering",
    description:
      "Mercedes-Benz Group, headquartered in Stuttgart, designs and manufactures premium passenger cars and vans and provides related financing and mobility services worldwide.",
    website: "https://group.mercedes-benz.com",
    logo: logo("mercedes-benz", 560, 142),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "sauber-motorsport",
    name: "Sauber Motorsport",
    industry: "Motorsport & Engineering",
    description:
      "Sauber Motorsport, based in Hinwil, Switzerland, is a racing and engineering company with a long Formula One history and wind-tunnel, design and manufacturing facilities.",
    website: "https://www.sauber-group.com",
    logo: logo("sauber-motorsport", 304, 58),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "allianz",
    name: "Allianz",
    industry: "Insurance & Asset Management",
    description:
      "Allianz is a Munich-based insurance and asset management group that offers property, casualty and life insurance to individuals and businesses and manages investments for clients worldwide.",
    website: "https://www.allianz.com",
    logo: logo("allianz", 560, 139),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "deutsche-telekom",
    name: "Deutsche Telekom",
    industry: "Telecommunications",
    description:
      "Deutsche Telekom is a Bonn-based telecommunications group providing fixed-line, mobile and IT services. Its businesses include T-Mobile US and network operators in several European markets.",
    website: "https://www.telekom.com",
    logo: logo("deutsche-telekom", 560, 275),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "ubs",
    name: "UBS",
    industry: "Banking & Wealth Management",
    description:
      "UBS is a Swiss financial services group providing global wealth management, asset management and investment banking, alongside personal and corporate banking services in Switzerland.",
    website: "https://www.ubs.com",
    logo: logo("ubs", 560, 203),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "newmont",
    name: "Newmont",
    industry: "Mining & Precious Metals",
    description:
      "Newmont, headquartered in Denver, is a leading gold mining company with operations and projects in the Americas, Australia and Africa, also producing copper, silver, zinc and lead.",
    website: "https://www.newmont.com",
    logo: logo("newmont", 560, 83),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "vodafone",
    name: "Vodafone",
    industry: "Telecommunications",
    description:
      "Vodafone Group, headquartered in the United Kingdom, is a telecommunications company providing mobile, fixed-line and digital services to consumers and businesses across Europe and Africa.",
    website: "https://www.vodafone.com",
    logo: logo("vodafone", 560, 138),
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "shell",
    name: "Shell",
    industry: "Energy",
    description:
      "Shell, headquartered in London, is an integrated energy company active in oil and gas production, liquefied natural gas, refining, chemicals, trading and lower-carbon energy.",
    website: "https://www.shell.com",
    logo: logo("shell", 560, 522),
    status: "pending",
    approval: PENDING,
  },
];

export const entrepreneurs: readonly Entrepreneur[] = [
  {
    slug: "naguib-sawiris",
    name: "Naguib Sawiris",
    focus: "Entrepreneurship, Telecommunications & Investment",
    bio: "Naguib Sawiris is an Egyptian entrepreneur who founded Orascom Telecom Holding and led it until its merger with VimpelCom in 2011. He chairs Orascom Investment Holding and leads the investment advisory committee at La Mancha Resource Capital, whose work focuses on precious and energy transition metals.",
    source: {
      label: "Wikipedia",
      href: "https://en.wikipedia.org/wiki/Naguib_Sawiris",
    },
    portrait: null,
    status: "pending",
    approval: PENDING,
  },
  {
    slug: "gerard-lopez",
    name: "Gérard López",
    focus: "Entrepreneurship, Venture Capital & Technology",
    bio: "Gérard López is a Luxembourg-born entrepreneur and investor. He co-founded Mangrove Capital Partners, a venture capital firm that backed Skype early in its development. He also co-founded Genii Capital, an investment firm whose portfolio included the Lotus Formula One team during his involvement in motorsport.",
    source: {
      label: "Wikipedia",
      href: "https://en.wikipedia.org/wiki/G%C3%A9rard_L%C3%B3pez",
    },
    portrait: null,
    status: "pending",
    approval: `${PENDING} The Wikipedia article carries conflict-of-interest and update notices; re-verify before publishing.`,
  },
  {
    slug: "magid-khoury",
    name: "Magid Khoury",
    focus: "Entrepreneurship, Real Estate & Philanthropy",
    bio: "Magid Khoury is a Swiss real estate entrepreneur and the founder and CEO of Capvest Group in Geneva, which according to his website acquires, develops and manages residential and commercial property, mainly in Switzerland. In 2017 he founded the Ehden Philanthropic Fund.",
    source: { label: "magidkhoury.ch", href: "https://www.magidkhoury.ch/" },
    portrait: null,
    status: "pending",
    approval: `${PENDING} Biography is based on his self-published website.`,
  },
];

/** What a visitor may see: approved organisations only. */
export const approvedOrganisations = partnerOrganisations
  .filter((o) => o.status === "approved" && o.logo !== null)
  .map(({ slug, name, industry, description, website, logo }) => ({
    slug,
    name,
    industry,
    description,
    website,
    logo,
  }));

/** What a visitor may see: approved individuals only. */
const approvedEntrepreneurs = entrepreneurs
  .filter((e) => e.status === "approved" && e.portrait !== null)
  .map(({ slug, name, focus, bio, source, portrait }) => ({
    slug,
    name,
    focus,
    bio,
    source,
    portrait,
  }));

export const isPartnerPreview = process.env.NODE_ENV === "development";
export const visibleOrganisations = isPartnerPreview
  ? partnerOrganisations
  : approvedOrganisations;
export const visibleEntrepreneurs = isPartnerPreview
  ? entrepreneurs
  : approvedEntrepreneurs;
