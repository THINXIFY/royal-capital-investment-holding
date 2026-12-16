import type { Metadata } from "next";

import { BusinessPerspective } from "@/components/sections/about/BusinessPerspective";
import { ClosingInvitation } from "@/components/sections/about/ClosingInvitation";
import { GovernanceResponsibility } from "@/components/sections/about/GovernanceResponsibility";
import { PurposeBands } from "@/components/sections/about/PurposeBands";
import { WhatDefinesUs } from "@/components/sections/about/WhatDefinesUs";
import { WhoWeAre } from "@/components/sections/about/WhoWeAre";
import { PageHero } from "@/components/sections/page/PageHero";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { legalName } from "@/config/company";
import { aboutHero, aboutSectionIds } from "@/data/about";
import { aboutImages } from "@/data/images";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "About us",
  description: `${legalName}: an officially registered Swiss investment holding company in Zug, focused on strategic investments, business participation and international development.`,
};

/** /about (MB-06): AB-01 → AB-07. Header and footer come from the root layout. */
export default function AboutPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <PageHero
        id={aboutSectionIds.hero}
        label={aboutHero.label}
        title={aboutHero.title}
        description={aboutHero.description}
        image={aboutImages.hero}
        index={aboutHero.index}
      />
      <WhoWeAre />
      <PurposeBands />
      <WhatDefinesUs />
      <GovernanceResponsibility />
      <BusinessPerspective />
      <ClosingInvitation />
    </main>
  );
}
