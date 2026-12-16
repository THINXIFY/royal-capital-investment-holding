import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { servicesPageImages } from "@/data/images";
import {
  connectedCapabilities,
  servicesSectionIds,
} from "@/data/services-page";

import { SectionIntro } from "../home/SectionIntro";
import { CapabilitiesVenn } from "./CapabilitiesVenn";

const ID = servicesSectionIds.connected;
const c = servicesPageImages.connected;

/** SV-04 — Integrated expertise (midnight navy). */
export function ConnectedCapabilities() {
  return (
    <Section
      id={ID}
      tone="navy"
      aria-labelledby={`${ID}-title`}
      className="isolate overflow-hidden"
    >
      {/* Subtle dimensional ground. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_25%_45%,rgb(255_255_255/0.05),transparent_70%)]"
      />
      <Container>
        <div data-fx="reveal">
          <CapabilitiesVenn
            images={[c.capital, c.assets, c.strategy]}
            intro={
              <SectionIntro
                id={`${ID}-title`}
                label={connectedCapabilities.label}
                title={connectedCapabilities.title}
                description={connectedCapabilities.description}
                layout="stack"
              />
            }
          />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
