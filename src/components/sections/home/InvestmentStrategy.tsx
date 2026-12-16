import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { routes } from "@/config/navigation";
import { homeSectionIds, strategyStages } from "@/data/home";
import { approachImages } from "@/data/images";

import { SectionIntro } from "./SectionIntro";
import { StrategyNavigator } from "./StrategyNavigator";

const ID = homeSectionIds.strategy;

/** HP-07 — five-stage approach (strategy.pdf adapted to a horizontal navigator). */
export function InvestmentStrategy() {
  return (
    <Section
      id={ID}
      tone="navy"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      {/* Quiet atmosphere: a single soft light, echoing the hero. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_10%,rgb(104_113_126/0.16),transparent_70%)]"
      />
      <Container className="relative">
        <SectionIntro
          id={`${ID}-title`}
          label="Our investment approach"
          title={["From opportunity", "to lasting value."]}
          description="A structured approach to identifying opportunities, evaluating potential and making sound long-term investment decisions."
        />
        <div data-fx="reveal" className="mt-14 md:mt-16">
          <StrategyNavigator
            stages={strategyStages}
            images={approachImages.map((img) => ({ src: img.src }))}
          />
        </div>
        <div data-fx="reveal" className="mt-10 flex justify-end">
          <Button href={routes.strategy} variant="text" arrow>
            Explore our investment strategy
          </Button>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
