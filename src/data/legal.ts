import {
  company,
  companyLabels,
  legalName,
  registeredAddress,
} from "@/config/company";
import { site } from "@/config/site";
import { formatDate } from "@/lib/format-date";

/**
 * Legal & supporting pages (MB-16): content and approval status, in one place.
 *
 * The four documents were published as final on the client's instruction of
 * 16 December 2026. They were written from the website as built (forms,
 * storage and third-party requests were inspected).
 *
 * Safeguard for later changes: a document with `status: "draft"` is shown,
 * clearly marked, only while indexing is disabled. Once indexing is enabled it
 * is no longer served and its links disappear. Set `status: "approved"` and
 * `lastUpdated` (ISO date) together when a new version is approved.
 *
 * Company facts come only from src/config/company.ts. Unconfirmed company
 * details are left out.
 *
 * Inline links in text use `[label](href)`. `contact:<category>` opens the
 * contact form with that category preselected.
 */

export const legalRoutes = {
  notice: "/impressum",
  privacy: "/privacy-policy",
  disclaimer: "/disclaimer",
  cookies: "/cookie-policy",
} as const;

export type LegalKey = keyof typeof legalRoutes;

export type LegalBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; items: readonly string[] }
  /** Information that must be confirmed by the company or its legal adviser. */
  | { kind: "pending"; text: string }
  /** Label / value rows. `null` values render as "To be confirmed". */
  | {
      kind: "details";
      rows: ReadonlyArray<{ label: string; value: string | null }>;
    }
  /** A downloadable company document (see corporate-documents.ts). */
  | { kind: "registration-pdf" }
  | {
      kind: "table";
      caption: string;
      head: readonly string[];
      rows: ReadonlyArray<readonly string[]>;
    };

export interface LegalSection {
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
}

export interface LegalDocument {
  key: LegalKey;
  route: string;
  /** Short name used in navigation and metadata. */
  name: string;
  title: readonly [string, string];
  intro: string;
  metaDescription: string;
  status: "draft" | "approved";
  /** ISO date, set only when the approved version is published. */
  lastUpdated: string | null;
  sections: readonly LegalSection[];
}

/**
 * Pre-launch preview: drafts are viewable (and marked) while indexing is
 * disabled. At launch, only approved documents are served.
 */
export const legalPreviewMode = !site.allowIndexing;

export function isLegalDocumentPublished(doc: LegalDocument): boolean {
  return doc.status === "approved" || legalPreviewMode;
}

const legal = company.legal;
const contact = company.contact;

type DetailRow = { label: string; value: string | null };
/** Rows with a confirmed value only. */
const confirmed = (rows: readonly DetailRow[]) => rows.filter((r) => r.value);

const contactRows = confirmed([
  { label: "Company", value: legalName },
  { label: "Postal address", value: contact.address ?? registeredAddress },
  { label: "Email", value: contact.email },
  { label: "Telephone", value: contact.telephone },
]);

/* -------------------------------------------------------------------------- */
/* 01 — Impressum                                                              */
/* -------------------------------------------------------------------------- */

const representatives: LegalBlock = company.management?.length
  ? {
      kind: "details",
      rows: company.management.map((m) => ({
        label: [m.title, m.role].filter(Boolean).join(", "),
        value: m.signingAuthority
          ? `${m.name} (${m.signingAuthority.toLowerCase()})`
          : m.name,
      })),
    }
  : {
      kind: "pending",
      text: "The names and roles of the people legally authorised to represent the company, such as directors or managing directors, will be listed here once confirmed.",
    };

const legalNotice: LegalDocument = {
  key: "notice",
  route: legalRoutes.notice,
  name: "Impressum",
  title: ["", "Impressum."],
  intro: "Official information about the company that operates this website.",
  metaDescription: `Impressum of the ${company.displayName} website: operating company, registration and website ownership.`,
  status: "approved",
  lastUpdated: "2026-12-16",
  sections: [
    {
      id: "company-name",
      title: "Legal company name",
      blocks: [
        {
          kind: "p",
          text: `This website is operated by ${legalName}, an officially registered Swiss company limited by shares. “${company.displayName}” is used as its short name.`,
        },
        {
          kind: "details",
          rows: confirmed([
            { label: companyLabels.legalName, value: legal.legalName },
            { label: "Legal form", value: legal.legalForm },
            { label: "Trading name", value: legal.tradingName },
          ]),
        },
      ],
    },
    {
      id: "registered-office",
      title: "Registered office",
      blocks: [
        {
          kind: "details",
          rows: confirmed([
            { label: companyLabels.registeredOffice, value: registeredAddress },
            { label: "Canton", value: legal.canton },
            { label: "Country of registration", value: legal.jurisdiction },
          ]),
        },
      ],
    },
    {
      id: "registration",
      title: "Company registration",
      blocks: [
        {
          kind: "details",
          rows: confirmed([
            { label: companyLabels.registry, value: legal.registryName },
            {
              label: companyLabels.registrationNumber,
              value: legal.registrationNumber,
            },
            { label: companyLabels.uid, value: legal.uid },
            {
              label: companyLabels.registeredSince,
              value: legal.registeredSince
                ? formatDate(legal.registeredSince)
                : null,
            },
            { label: "VAT number", value: legal.vatNumber },
            { label: "LEI", value: legal.lei },
          ]),
        },
        ...legal.registryLinks.map((l): LegalBlock => ({
          kind: "details",
          rows: [{ label: l.label, value: l.url }],
        })),
        { kind: "registration-pdf" },
      ],
    },
    {
      id: "representatives",
      title: "Authorised representatives",
      blocks: [representatives],
    },
    {
      id: "contact",
      title: "Contact information",
      blocks: [
        { kind: "details", rows: contactRows },
        {
          kind: "p",
          text: "You can also reach us through the [contact form](contact:general).",
        },
      ],
    },
    {
      id: "website-ownership",
      title: "Website ownership",
      blocks: [
        {
          kind: "p",
          text: `This website and its content are published by ${legalName}.`,
        },
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        {
          kind: "p",
          text: "The text, design, layout and graphics of this website are protected by copyright and other intellectual property rights. You may view and print pages for your own personal, non-commercial use. Any other copying, adaptation or distribution requires our prior written permission, unless the law allows it.",
        },
        {
          kind: "p",
          text: "Photographs on this website are licensed from third-party image libraries and remain the property of their creators. Names and marks of other organisations belong to their respective owners.",
        },
      ],
    },
    {
      id: "external-links",
      title: "External links",
      blocks: [
        {
          kind: "p",
          text: "This website links to websites operated by others, such as the official Swiss registers. The operators of those websites are responsible for their content and privacy practices.",
        },
      ],
    },
    {
      id: "jurisdiction",
      title: "Applicable jurisdiction",
      blocks: [
        {
          kind: "p",
          text: "The company is registered in the Canton of Zug, Switzerland. Swiss law applies to this website and its use, subject to any mandatory legal provisions that apply to you.",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 02 — Privacy policy                                                          */
/* -------------------------------------------------------------------------- */

const privacyPolicy: LegalDocument = {
  key: "privacy",
  route: legalRoutes.privacy,
  name: "Privacy policy",
  title: ["Privacy", "policy."],
  intro:
    "How we handle the personal information you share with us, and the choices you have.",
  metaDescription: `How the ${company.displayName} website collects and uses personal information, including contact form submissions.`,
  status: "approved",
  lastUpdated: "2026-12-16",
  sections: [
    {
      id: "data-controller",
      title: "Data controller",
      blocks: [
        {
          kind: "p",
          text: `${legalName} is responsible for the personal information processed through this website (the “controller”). Further company details are in our [Impressum](/impressum).`,
        },
        {
          kind: "details",
          rows: confirmed([
            { label: companyLabels.legalName, value: legal.legalName },
            { label: companyLabels.registeredOffice, value: registeredAddress },
          ]),
        },
      ],
    },
    {
      id: "information-collected",
      title: "Information collected",
      blocks: [
        {
          kind: "p",
          text: "This website does not have user accounts, payments or a newsletter. We collect personal information only in the following ways.",
        },
        {
          kind: "list",
          items: [
            "Enquiry forms: your name, email address and message, and the enquiry category you choose. You may also add a telephone number and your company or organisation. The form on our homepage also offers optional fields for your country or region and a subject.",
            "Private document requests: the email address you enter to receive our documents, whether it was confirmed with the code we send you, and when the documents were requested and sent.",
            "Spam protection: when you send a form or request documents, your IP address is used to limit repeated submissions. The form also records when it was opened, to recognise automated messages.",
            "Server records: the server that hosts this website may record technical information such as your IP address, browser type, the page requested and the time of the request.",
          ],
        },
        {
          kind: "p",
          text: "This website does not use analytics, advertising or social media tracking. See our [Cookie policy](/cookie-policy) for details.",
        },
      ],
    },
    {
      id: "purpose",
      title: "Purpose of processing",
      blocks: [
        {
          kind: "p",
          text: "We use the information described above to:",
        },
        {
          kind: "list",
          items: [
            "read and reply to your enquiry, and pass it to the right people based on the category you choose;",
            "confirm your email address, send you the documents you request and keep a record of who received them;",
            "protect our forms and website against spam, misuse and attacks;",
            "operate the website and keep it secure.",
          ],
        },
        {
          kind: "p",
          text: "We do not use enquiry details for automated decision-making or profiling.",
        },
      ],
    },
    {
      id: "legal-basis",
      title: "Applicable law",
      blocks: [
        {
          kind: "p",
          text: "We are based in Switzerland and process personal information under the Swiss Federal Act on Data Protection (FADP) and its ordinance.",
        },
        {
          kind: "p",
          text: "We use the details in your enquiry because you send them to us and ask for a reply, and your email address for a document request because you ask us to send you documents. We process technical information because we have an interest in running a secure and reliable website.",
        },
      ],
    },
    {
      id: "contact-forms",
      title: "Contact form submissions",
      blocks: [
        {
          kind: "p",
          text: "When you send an enquiry, our server checks the form for completeness and spam. The enquiry is then sent by email to our team through an email delivery service. Your email address is included so that we can reply to you.",
        },
        {
          kind: "p",
          text: "The website itself does not save enquiries in a database. The form always tells you whether your message was sent.",
        },
      ],
    },
    {
      id: "document-requests",
      title: "Private document requests",
      blocks: [
        {
          kind: "p",
          text: "When you choose “Request Private Documents”, we send a six-digit code to the email address you enter. Once you enter the correct code, we send the documents to that address. Both emails are sent through our email delivery service.",
        },
        {
          kind: "p",
          text: "We keep a record of each request: the email address, the status and the times. Only our team can see this record. We do not add your address to a mailing list.",
        },
      ],
    },
    {
      id: "retention",
      title: "Data retention",
      blocks: [
        {
          kind: "list",
          items: [
            "Document requests: the record of your request is deleted automatically after 365 days, or earlier if you ask us to delete it. The code itself is never stored in this record. A one-way encoded form of the address is used for up to one hour to limit repeated requests. The emails we send are recorded by our email delivery service.",
            "Spam protection: the record of your IP address is kept only in the server's working memory and is used for a 15-minute period. It is not written to a database.",
            "Enquiries: enquiries are kept in our email system for as long as needed to deal with them.",
          ],
        },
      ],
    },
    {
      id: "service-providers",
      title: "Third-party service providers",
      blocks: [
        {
          kind: "p",
          text: "We use service providers to run this website. They may process personal information on our behalf.",
        },
        {
          kind: "list",
          items: [
            "Email delivery: online enquiries, verification codes and requested documents are sent through an email delivery service.",
            "Website hosting: the company that hosts this website and its servers.",
          ],
        },
        {
          kind: "p",
          text: "Fonts and images are served from our own website, so your browser does not contact third parties when you view these pages. The “Get directions” link opens Google Maps only when you choose to use it.",
        },
      ],
    },
    {
      id: "international-transfers",
      title: "International data transfers",
      blocks: [
        {
          kind: "p",
          text: "Some service providers may process information outside Switzerland. Swiss data protection law allows this only where the information remains suitably protected, for example through an adequate level of data protection in the country concerned or recognised contractual safeguards.",
        },
        {
          kind: "p",
          text: "You can [contact us](contact:general) to ask about the service providers we use and where they process information.",
        },
      ],
    },
    {
      id: "security",
      title: "Data security",
      blocks: [
        {
          kind: "p",
          text: "We use technical and organisational measures to protect personal information. On this website, form submissions are checked on our server, repeated submissions are limited, and the credentials for our email service are kept on the server only.",
        },
        {
          kind: "p",
          text: "No method of sending or storing information online is completely secure. Please do not include sensitive personal information in your message.",
        },
      ],
    },
    {
      id: "your-rights",
      title: "Individual privacy rights",
      blocks: [
        {
          kind: "p",
          text: "Under the Swiss Federal Act on Data Protection, and subject to its conditions and exceptions, you have the right to:",
        },
        {
          kind: "list",
          items: [
            "ask whether we process personal information about you, and receive information about it;",
            "ask us to correct inaccurate information;",
            "ask us to delete information or to stop a particular use of it;",
            "receive information you gave us in a common electronic format, or have it transferred.",
          ],
        },
        {
          kind: "p",
          text: "The supervisory authority in Switzerland is the Federal Data Protection and Information Commissioner (FDPIC).",
        },
      ],
    },
    {
      id: "privacy-enquiries",
      title: "Privacy enquiries",
      blocks: [
        {
          kind: "p",
          text: "To ask a question about your personal information or to use your rights, please [contact us](contact:general) and mention “Privacy” in your message.",
        },
        {
          kind: "p",
          text: registeredAddress
            ? `You can also write to ${legalName}, ${registeredAddress}.`
            : `You can also write to ${legalName}.`,
        },
      ],
    },
    {
      id: "policy-updates",
      title: "Policy updates",
      blocks: [
        {
          kind: "p",
          text: "We may update this policy when our website or the law changes. The date at the top of this page shows when it was last updated.",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 03 — Investment disclaimer                                                  */
/* -------------------------------------------------------------------------- */

const disclaimer: LegalDocument = {
  key: "disclaimer",
  route: legalRoutes.disclaimer,
  name: "Investment disclaimer",
  title: ["Investment", "disclaimer."],
  intro: "Key information about our company, our website and investing.",
  metaDescription: `Investment disclaimer of ${legalName}: company information, investment risk and use of this website.`,
  status: "approved",
  lastUpdated: "2026-12-16",
  sections: [
    {
      id: "general-information",
      title: "About this website",
      blocks: [
        {
          kind: "p",
          text: `${legalName} is an officially registered Swiss investment holding company. This website presents our company, our investment sectors and our areas of expertise.`,
        },
        {
          kind: "p",
          text: "The content is general information. It does not replace an individual agreement.",
        },
      ],
    },
    {
      id: "investment-risks",
      title: "Investment risk",
      blocks: [
        {
          kind: "p",
          text: "Investing involves opportunity and risk. The value of investments can rise and fall, and past performance is not a reliable indicator of future results.",
        },
        {
          kind: "p",
          text: "Market conditions, liquidity, currencies, interest rates, commodity prices and regulation can all influence the value of an investment.",
        },
      ],
    },
    {
      id: "forward-looking",
      title: "Strategy and outlook",
      blocks: [
        {
          kind: "p",
          text: "Statements about our strategy, plans and markets reflect our view at the time of publication. Actual developments may differ.",
        },
      ],
    },
    {
      id: "professional-advice",
      title: "Individual advice",
      blocks: [
        {
          kind: "p",
          text: "We recommend individual professional advice for personal financial, legal and tax decisions. Our content on wealth and asset management is general information, not personal advice.",
        },
        {
          kind: "p",
          text: "Our entry in the commercial register confirms our legal registration as a company. It is separate from authorisation by a financial-market supervisory authority.",
        },
      ],
    },
    {
      id: "photography",
      title: "Photography",
      blocks: [
        {
          kind: "p",
          text: "Photographs on this website are licensed images that illustrate our sectors and markets. They do not show our own properties, offices, investments or staff unless stated.",
        },
      ],
    },
    {
      id: "liability",
      title: "Accuracy and liability",
      blocks: [
        {
          kind: "p",
          text: "We prepare the content of this website with care. Information from other organisations remains their responsibility.",
        },
        {
          kind: "p",
          text: "To the extent permitted by Swiss law, we accept no liability for loss arising from the use of this website. Mandatory legal liability remains unaffected.",
        },
      ],
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* 04 — Cookie policy                                                          */
/* -------------------------------------------------------------------------- */

export interface CookieEntry {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  category: "essential" | "analytics" | "marketing";
}

/**
 * Cookies and browser storage set for visitors (the admin sign-in cookie is
 * described in the text below). Verified empty
 * (no cookies, localStorage or sessionStorage written; no third-party
 * requests). If anything is
 * added, list it here; non-essential items also require a consent mechanism
 * that blocks them until the visitor agrees.
 */
export const cookieInventory: readonly CookieEntry[] = [];

/** Date the inventory above was last checked against the running website. */
export const cookieInventoryCheckedOn = "2026-12-15";

const cookieRows: LegalBlock = cookieInventory.length
  ? {
      kind: "table",
      caption: "Cookies and storage used on this website",
      head: ["Name", "Provider", "Purpose", "Duration"],
      rows: cookieInventory.map((c) => [
        c.name,
        c.provider,
        c.purpose,
        c.duration,
      ]),
    }
  : {
      kind: "p",
      text: "This website sets no cookies for visitors. It also does not use local storage, session storage or similar technologies to store information on your device. The only exception is the password-protected administration area used by our own team, which needs one essential cookie to keep the team member signed in for up to eight hours.",
    };

const cookiePolicy: LegalDocument = {
  key: "cookies",
  route: legalRoutes.cookies,
  name: "Cookie policy",
  title: ["Cookie", "policy."],
  intro:
    "Which cookies and similar technologies this website uses, and how you can control them.",
  metaDescription: `Cookie policy for the ${company.displayName} website: cookies and browser storage in use, and how to manage them.`,
  status: "approved",
  lastUpdated: "2026-12-16",
  sections: [
    {
      id: "what-are-cookies",
      title: "What cookies are",
      blocks: [
        {
          kind: "p",
          text: "Cookies are small text files that a website saves in your browser. Similar technologies, such as local storage and session storage, also let a website keep information on your device. They can be used to make a website work, to remember your choices or to measure how a website is used.",
        },
      ],
    },
    {
      id: "cookies-used",
      title: "Cookies and storage we use",
      blocks: [
        cookieRows,
        {
          kind: "p",
          text: "Fonts and images are served from our own website, and no content from other websites is embedded in our pages. If a business address is shown, the “Get directions” link opens Google Maps in a new tab only when you choose to use it; Google's own policies then apply.",
        },
      ],
    },
    {
      id: "purposes-duration",
      title: "Purposes and duration",
      blocks: [
        {
          kind: "p",
          text: cookieInventory.length
            ? "The table above shows the purpose and duration of each item."
            : "As no cookies or similar technologies are used for visitors, there are no further purposes or durations to list. If this changes, each item will be listed on this page with its purpose and how long it is kept.",
        },
      ],
    },
    {
      id: "essential",
      title: "Essential functionality",
      blocks: [
        {
          kind: "p",
          text: "All parts of this website, including the contact form and document requests, work without cookies. If essential cookies are needed in future, for example for security, they will be listed here.",
        },
      ],
    },
    {
      id: "optional-technologies",
      title: "Optional analytics or marketing technologies",
      blocks: [
        {
          kind: "p",
          text: "This website does not use analytics, advertising, social media pixels or other tracking technologies. For this reason, no cookie banner is shown.",
        },
        {
          kind: "p",
          text: "If optional technologies are added in future, they will run only after you have agreed, and you will be able to change your choice at any time.",
        },
      ],
    },
    {
      id: "managing-preferences",
      title: "Managing preferences",
      blocks: [
        {
          kind: "p",
          text: "You can view, block and delete cookies and stored data in your browser settings. Most browsers also offer private browsing, which deletes this information when you close the window.",
        },
      ],
    },
    {
      id: "policy-updates",
      title: "Policy updates",
      blocks: [
        {
          kind: "p",
          text: "We will update this policy if the cookies or technologies used on this website change. The date at the top of this page shows when it was last updated.",
        },
      ],
    },
  ],
};

export const legalDocuments: Record<LegalKey, LegalDocument> = {
  notice: legalNotice,
  privacy: privacyPolicy,
  disclaimer,
  cookies: cookiePolicy,
};

/** Shared copy for the legal template. */
export const legalUi = {
  label: "Legal information",
  contents: "Contents",
  draftBadge: "Draft · awaiting legal approval",
  draftNotice:
    "This page has been prepared for legal review and is not yet an approved version.",
  pendingLabel: "To be confirmed",
  lastUpdated: "Last updated",
  related: "Related information",
} as const;
