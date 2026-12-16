import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { strategyImages } from "@/data/images";
import { investmentJourney, strategySectionIds } from "@/data/strategy";

import { SectionIntro } from "../home/SectionIntro";
import { InvestmentJourney } from "./InvestmentJourney";
import {
  ChapterAlign,
  ChapterDevelop,
  ChapterEvaluate,
  ChapterIdentify,
  ChapterUnderstand,
} from "./JourneyChapters";

const ID = strategySectionIds.journey;
const c = investmentJourney.chapters;
const img = strategyImages.chapters;

/** ST-03 — The investment journey (signature): introduction, then the pinned horizontal journey. */
export function JourneySection() {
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
          label={investmentJourney.label}
          title={investmentJourney.title}
          description="Five chapters describe how we move from a first observation to a long-term view. Scroll, swipe or use the chapter controls."
        />
      </Container>
      <InvestmentJourney>
        {[
          <ChapterIdentify
            key="01"
            chapter={c[0]}
            image={img.identify}
            id="journey-ch-01"
          />,
          <ChapterUnderstand
            key="02"
            chapter={c[1]}
            image={img.understand}
            inset={img.understandInset}
            id="journey-ch-02"
          />,
          <ChapterEvaluate
            key="03"
            chapter={c[2]}
            image={img.evaluate}
            id="journey-ch-03"
          />,
          <ChapterAlign
            key="04"
            chapter={c[3]}
            image={img.align}
            inset={img.alignInset}
            id="journey-ch-04"
          />,
          <ChapterDevelop
            key="05"
            chapter={c[4]}
            image={img.develop}
            id="journey-ch-05"
          />,
        ]}
      </InvestmentJourney>
      <SectionFx targetId={ID} />
    </section>
  );
}
