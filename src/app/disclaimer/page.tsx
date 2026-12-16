import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage } from "@/components/sections/legal/LegalPage";
import { isLegalDocumentPublished, legalDocuments } from "@/data/legal";

const doc = legalDocuments.disclaimer;

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: doc.name,
  description: doc.metaDescription,
};

/** /disclaimer — investment disclaimer (MB-16). Served while approved, or as a marked draft before launch. */
export default function DisclaimerPage() {
  if (!isLegalDocumentPublished(doc)) notFound();
  return <LegalPage doc={doc} />;
}
