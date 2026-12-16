import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ManagedImage } from "@/data/images";
import {
  sectorDetailSectionIds,
  type SectorDetail,
} from "@/data/sector-details";

import { SectionIntro } from "../home/SectionIntro";
import { FocusPanels } from "./FocusPanels";

const ID = sectorDetailSectionIds.focus;

/** SD-03 — Areas of interest (porcelain): split intro, then expanding photographic panels. */
export function SectorFocus({
  name,
  detail,
  images,
}: {
  name: string;
  detail: SectorDetail;
  images: readonly ManagedImage[];
}) {
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="scroll-mt-[var(--header-h)]"
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Areas of focus"
          title={["Where we", "focus."]}
          description={`Four areas of focus within ${name}. Select an area to read more.`}
        />
        <div data-fx="reveal" className="mt-10 md:mt-12">
          <FocusPanels items={detail.focus} images={images} />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
