import type { Metadata } from "next";

import { CoreValues } from "@/components/sections/home/CoreValues";
import { CorporateEnquiries } from "@/components/sections/home/CorporateEnquiries";
import { CorporateInformation } from "@/components/sections/home/CorporateInformation";
import { CorporateOverview } from "@/components/sections/home/CorporateOverview";
import { GlobalPerspective } from "@/components/sections/home/GlobalPerspective";
import { HomeHero } from "@/components/sections/home/hero/HomeHero";
import { InvestmentPhilosophy } from "@/components/sections/home/InvestmentPhilosophy";
import { InvestmentSectors } from "@/components/sections/home/InvestmentSectors";
import { InvestmentStrategy } from "@/components/sections/home/InvestmentStrategy";
import { StrategicPartnerships } from "@/components/sections/home/StrategicPartnerships";
import { ServicesNavigator } from "@/components/sections/home/ServicesNavigator";
import { VisionMission } from "@/components/sections/home/VisionMission";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { homeSeo } from "@/data/seo";

export const metadata: Metadata = {
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
};

/** Homepage: hero + HP-02 → HP-12. The global footer is rendered by the root layout. */
export default function HomePage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <HomeHero />
      <CorporateOverview />
      <InvestmentSectors />
      <ServicesNavigator />
      <VisionMission />
      <InvestmentPhilosophy />
      <InvestmentStrategy />
      <GlobalPerspective />
      <CoreValues />
      <StrategicPartnerships />
      <CorporateInformation />
      <CorporateEnquiries />
    </main>
  );
}
