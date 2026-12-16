import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { anchors, isRouteAvailable, routes } from "@/config/navigation";
import { investmentsImages } from "@/data/images";
import {
  investmentConsiderations,
  investmentsSectionIds,
} from "@/data/investments";

import { SectionIntro } from "../home/SectionIntro";
import { ConsiderationRows } from "./ConsiderationRows";

const ID = investmentsSectionIds.considerations;
const strategyHref = isRouteAvailable(routes.strategy)
  ? routes.strategy
  : anchors.strategy;

/** IS-05 — What we look for (Systema-style editorial process rows). */
export function InvestmentConsiderations() {
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <div data-fx="reveal">
          <ConsiderationRows
            images={investmentsImages.criteria}
            intro={
              <SectionIntro
                id={`${ID}-title`}
                label={investmentConsiderations.label}
                title={investmentConsiderations.title}
                description={investmentConsiderations.description}
                layout="stack"
              />
            }
            cta={
              <Button href={strategyHref} variant="text" arrow>
                Explore our strategy
              </Button>
            }
          />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
