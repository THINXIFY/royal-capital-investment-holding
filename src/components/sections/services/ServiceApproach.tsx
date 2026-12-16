import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { servicesPageImages } from "@/data/images";
import { serviceApproach, servicesSectionIds } from "@/data/services-page";

import { SectionIntro } from "../home/SectionIntro";
import { ApproachNavigator } from "./ApproachNavigator";

const ID = servicesSectionIds.approach;

/** SV-05 — Our service approach (pearl). Presented as a general approach only. */
export function ServiceApproach() {
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={serviceApproach.label}
          title={serviceApproach.title}
          description={serviceApproach.description}
        />
        {/* No reveal wrapper: a transformed ancestor would break the desktop pin. */}
        <div className="mt-12 md:mt-16">
          <ApproachNavigator images={servicesPageImages.stages} />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
