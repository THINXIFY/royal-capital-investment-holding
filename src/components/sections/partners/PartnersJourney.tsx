import { HorizontalJourney } from "@/components/animation/HorizontalJourney";
import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { partnersImages } from "@/data/images";
import { partnershipJourney, partnersSectionIds } from "@/data/partners";

import { SectionIntro } from "../home/SectionIntro";
import {
  ChapterCorporate,
  ChapterInternational,
  ChapterInvestment,
  ChapterStrategic,
} from "./PartnerChapters";

const ID = partnersSectionIds.journey;
const c = partnershipJourney.chapters;
const img = partnersImages.chapters;

/** PT-02 — Horizontal partnership gallery (signature): introduction, then the pinned continuous gallery. */
export function PartnersJourney() {
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative bg-navy"
    >
      <Container className="pt-(--section-y) pb-8 md:pb-10">
        <SectionIntro
          id={`${ID}-title`}
          label={partnershipJourney.label}
          title={partnershipJourney.title}
          description={partnershipJourney.description}
        />
      </Container>
      <HorizontalJourney
        items={c.map((ch) => ({
          number: ch.number,
          name: ch.name,
          theme: ch.theme,
          caption: ch.category,
        }))}
        navLabel={partnershipJourney.navLabel}
        regionLabel="Partnership opportunities"
        idPrefix="partner-ch"
        variant="gallery"
        pace={0.7}
      >
        {[
          <ChapterInvestment
            key="01"
            chapter={c[0]}
            image={img.investment}
            detail={img.investmentDetail}
            id="partner-ch-01"
          />,
          <ChapterCorporate
            key="02"
            chapter={c[1]}
            image={img.corporate}
            inset={img.corporateInset}
            id="partner-ch-02"
          />,
          <ChapterInternational
            key="03"
            chapter={c[2]}
            image={img.international}
            id="partner-ch-03"
          />,
          <ChapterStrategic
            key="04"
            chapter={c[3]}
            image={img.strategic}
            inset={img.strategicInset}
            id="partner-ch-04"
          />,
        ]}
      </HorizontalJourney>
      <SectionFx targetId={ID} />
    </section>
  );
}
