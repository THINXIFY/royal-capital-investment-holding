import type { Metadata } from "next";

import { InternationalPerspective } from "@/components/sections/investments/InternationalPerspective";
import { InvestmentConnections } from "@/components/sections/investments/InvestmentConnections";
import { InvestmentConsiderations } from "@/components/sections/investments/InvestmentConsiderations";
import { InvestmentPerspective } from "@/components/sections/investments/InvestmentPerspective";
import { InvestmentsClosing } from "@/components/sections/investments/InvestmentsClosing";
import { InvestmentUniverse } from "@/components/sections/investments/InvestmentUniverse";
import { PageHero } from "@/components/sections/page/PageHero";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";
import { investmentsImages } from "@/data/images";
import { investmentsHero, investmentsSectionIds } from "@/data/investments";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Investments",
  description: `${company.displayName}: nine investment sectors, from international real estate and corporate participation to infrastructure, technology and healthcare.`,
};

/** /investments (MB-07): IS-01 → IS-07. Header and footer come from the root layout. */
export default function InvestmentsPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <PageHero
        id={investmentsSectionIds.hero}
        label={investmentsHero.label}
        title={investmentsHero.title}
        description={investmentsHero.description}
        image={investmentsImages.hero}
        index={investmentsHero.index}
        morphTarget
      />
      <InvestmentPerspective />
      <InvestmentUniverse />
      <InvestmentConnections />
      <InvestmentConsiderations />
      <InternationalPerspective />
      <InvestmentsClosing />
    </main>
  );
}
