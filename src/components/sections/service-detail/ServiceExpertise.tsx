import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ManagedImage } from "@/data/images";
import {
  serviceDetailSectionIds,
  type ServiceDetail,
} from "@/data/service-details";

import { SectionIntro } from "../home/SectionIntro";
import { ExpertiseRows } from "./ExpertiseRows";

const ID = serviceDetailSectionIds.expertise;

/** SP-03 — Areas of expertise (porcelain). */
export function ServiceExpertise({
  name,
  detail,
  images,
}: {
  name: string;
  detail: ServiceDetail;
  images: readonly ManagedImage[];
}) {
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Areas of expertise"
          title={["How we", "approach it."]}
          description={`Four areas within ${name}. Select an area to read more.`}
        />
        <div data-fx="reveal" className="mt-10 md:mt-12">
          <ExpertiseRows items={detail.areas} images={images} />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
