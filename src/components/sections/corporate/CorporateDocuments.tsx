import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { corporateDocumentsCopy, corporateSectionIds } from "@/data/corporate";
import { getPublishedDocuments } from "@/data/corporate-documents";

import { SectionIntro } from "../home/SectionIntro";
import { DocumentDirectory } from "./DocumentDirectory";

const ID = corporateSectionIds.documents;

/**
 * CP-03 — Corporate document centre (porcelain). Renders nothing until at
 * least one genuine, publicly approved document is listed in
 * src/data/corporate-documents.ts; no sample or placeholder files.
 */
export function CorporateDocuments() {
  const documents = getPublishedDocuments();
  if (documents.length === 0) return null;
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={corporateDocumentsCopy.label}
          title={corporateDocumentsCopy.title}
          description={corporateDocumentsCopy.description}
        />
        <div data-fx="reveal" className="mt-12">
          <DocumentDirectory documents={documents} />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
