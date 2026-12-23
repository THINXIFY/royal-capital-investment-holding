/**
 * Corporate document centre (MB-14, CP-03).
 *
 * Add a document ONLY when it is genuine, final and approved for public
 * distribution. Put the file under public/documents/corporate/ and record
 * its real size. Never add samples, drafts, certificates or reports that
 * have not been formally approved. While no approved document exists, the
 * document centre is not rendered at all.
 */
export const documentCategories = [
  {
    id: "registration",
    number: "01",
    label: "Company Registration",
    description: "Official company registration documents.",
  },
  {
    id: "profile",
    number: "02",
    label: "Corporate Profile",
    description: "Company overview and business information.",
  },
  {
    id: "governance",
    number: "03",
    label: "Corporate Governance",
    description: "Approved governance documents and company policies.",
  },
  {
    id: "financial",
    number: "04",
    label: "Financial Reports",
    description: "Available published financial statements and annual reports.",
  },
  {
    id: "legal",
    number: "05",
    label: "Legal & Compliance",
    description: "Relevant approved legal and compliance documents.",
  },
] as const;

export type DocumentCategoryId = (typeof documentCategories)[number]["id"];

export interface CorporateDocument {
  id: string;
  title: string;
  description: string;
  category: DocumentCategoryId;
  /** ISO date (YYYY-MM-DD), only when confirmed. */
  publishedOn: string | null;
  /** Public path, e.g. "/documents/corporate/company-profile.pdf". */
  file: string;
  format: "PDF" | "DOCX" | "XLSX";
  /** Actual file size in bytes. */
  sizeBytes: number;
  /** Only "approved" documents are ever displayed. */
  status: "approved" | "draft" | "withdrawn";
}

export const corporateDocuments: CorporateDocument[] = [];

export function getPublishedDocuments(): CorporateDocument[] {
  return corporateDocuments.filter((d) => d.status === "approved");
}

/**
 * Company registration dossier (Moneyhouse "Firmendossier", 23 December
 * 2026), supplied by the client for the "Company Registration PDF" buttons
 * on the about, contact, corporate and Impressum pages. Only the register
 * extract issued by the commercial register office is legally binding.
 */
export const registrationDocument = {
  label: "Company Registration PDF",
  file: "/documents/corporate/royal-capital-company-registration.pdf",
  format: "PDF",
  sizeBytes: 103080,
} as const;
