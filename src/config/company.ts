import { companyConfigSchema, type CompanyConfig } from "@/types/company";

/**
 * Central company identity. All brand references in the UI derive from this
 * object, so the site can be rebranded by editing one file.
 *
 * Registration details were supplied by the client (MB-16R), based on the
 * registry notification of 19 November 2026. Name, address, UID, register
 * number, legal form and status match the federal UID register (checked
 * 16 December 2026). Fields stay `null` until confirmed, and unconfirmed
 * fields are hidden everywhere.
 *
 * Never add share capital, share quantities or any other capital figure:
 * they must not appear on the website, in metadata or in structured data.
 */
export const company: CompanyConfig = companyConfigSchema.parse({
  displayName: "Royal Capital",
  shortName: "Royal Capital",
  industry: "Investment Holding",
  brand: {
    monogram: "RC",
    wordmark: "Royal Capital",
    descriptor: "Investment Holding",
  },
  legal: {
    legalName: "Royal Capital Investment Holding AG",
    jurisdiction: "Switzerland",
    canton: "Zug (ZG)",
    seat: "Zug",
    legalForm: "Aktiengesellschaft (AG)",
    status: "Active",
    registrationNumber: "CH-020.3.053.318-8",
    uid: "CHE-302.671.224",
    registeredSince: "2023-07-14",
    address: {
      street: "Lauriedhofweg 1",
      postalCode: "6300",
      locality: "Zug",
      countryCode: "CH",
    },
    tradingName: null,
    industryClassification: "Operation of other financial institutions",
    businessActivities:
      "Investment holding, corporate participation, financing structures, construction and development, international real estate, and the acquisition, management and strategic development of businesses.",
    vatNumber: null,
    lei: null,
    registryLinks: [
      {
        label: "Commercial Register of the Canton of Zug",
        url: "https://zg.chregister.ch/cr-portal/auszug/auszug.xhtml?uid=CHE-302.671.224",
      },
      {
        label: "Swiss UID Register (Federal Statistical Office)",
        url: "https://www.uid.admin.ch/Detail.aspx?uid_id=CHE-302.671.224",
      },
    ],
    registryName: "Commercial Register of the Canton of Zug",
    latestPublication: { date: "2026-11-19", number: "HR02-1006814871" },
  },
  contact: {
    email: "info@royal-capital-investment-holding.com",
    telephone: null,
    address: null,
    businessHours: null,
  },
  domain: "royal-capital-investment-holding.com",
  management: [
    {
      name: "Rolf Schmied",
      // Confirmed by the client on 16 December 2026.
      title: "Chief Executive Officer",
      role: "Member of the Board of Directors",
      signingAuthority: "Individual signature",
    },
  ],
} satisfies CompanyConfig);

/** One wording for each registration detail, used on every page. */
export const companyLabels = {
  legalName: "Legal name",
  legalForm: "Legal form",
  registeredOffice: "Registered office",
  registrationNumber: "Registration number",
  uid: "UID number",
  registeredSince: "Registered since",
  registry: "Commercial register",
  purpose: "Registered business purpose",
} as const;

/** Full legal name where one is needed (copyright, legal pages, register). */
export const legalName = company.legal.legalName ?? company.displayName;

/** Standard company description, used on every page that introduces the company. */
export const companyDescription = `${legalName} is an officially registered Swiss investment holding company based in Zug, Switzerland, with a corporate focus on strategic investments, business participation, financial structuring and international development opportunities.`;

/** Registered address on one line, or null while unconfirmed. */
export const registeredAddress = company.legal.address
  ? `${company.legal.address.street}, ${company.legal.address.postalCode} ${company.legal.address.locality}, ${company.legal.jurisdiction ?? company.legal.address.countryCode}`
  : null;
