import { SectionFx } from "@/components/animation/SectionFx";
import { DocumentsCard } from "@/components/documents/DocumentsCard";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutSectionIds, responsibility } from "@/data/about";
import { aboutImages } from "@/data/images";

import { SectionIntro } from "../home/SectionIntro";
import { GovernanceRows } from "./GovernanceRows";

const ID = aboutSectionIds.responsibility;

/**
 * AB-05 — Governance & responsibility. Sticky editorial introduction on the
 * left; five expandable rows on the right. Presented as guiding principles,
 * never as formal policies, committees, licences or certifications.
 */
export function GovernanceResponsibility() {
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:col-span-4 lg:self-start">
            <SectionIntro
              id={`${ID}-title`}
              label={responsibility.label}
              title={responsibility.title}
              description={responsibility.description}
              layout="stack"
            />
          </div>
          <div data-fx="reveal" className="lg:col-span-7 lg:col-start-6">
            <GovernanceRows images={aboutImages.governance} />
          </div>
        </div>
        <div data-fx="reveal" className="mt-14 lg:mt-20">
          <DocumentsCard />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
