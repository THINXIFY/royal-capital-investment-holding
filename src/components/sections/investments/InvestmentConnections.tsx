import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  investmentConnections,
  investmentsSectionIds,
} from "@/data/investments";

import { SectionIntro } from "../home/SectionIntro";
import { ConnectionsMap } from "./ConnectionsMap";

const ID = investmentsSectionIds.connections;

/**
 * IS-04 — Investment connections. Editorial introduction and theme detail on
 * the left; the conceptual relationship map on the right.
 */
export function InvestmentConnections() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div data-fx="reveal">
          <ConnectionsMap
            intro={
              <SectionIntro
                id={`${ID}-title`}
                label={investmentConnections.label}
                title={investmentConnections.title}
                description={investmentConnections.description}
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
