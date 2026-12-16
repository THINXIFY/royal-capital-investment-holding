import type { Metadata } from "next";

import { JourneySection } from "@/components/sections/strategy/JourneySection";
import { StrategicPerspective } from "@/components/sections/strategy/StrategicPerspective";
import { StrategyClosing } from "@/components/sections/strategy/StrategyClosing";
import { StrategyHero } from "@/components/sections/strategy/StrategyHero";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Investment strategy",
  description: `${company.displayName}: a disciplined approach to identifying opportunities, understanding markets and building long-term value.`,
};

/** /strategy (MB-11): ST-01 → ST-04. */
export default function StrategyPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <StrategyHero />
      <StrategicPerspective />
      <JourneySection />
      <StrategyClosing />
    </main>
  );
}
