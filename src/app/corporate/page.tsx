import type { Metadata } from "next";

import { CorporateDocuments } from "@/components/sections/corporate/CorporateDocuments";
import { CorporateProfile } from "@/components/sections/corporate/CorporateProfile";
import {
  CorporateEnquiriesClosing,
  CorporateGovernance,
} from "@/components/sections/corporate/CorporateSections";
import { SectorHero } from "@/components/sections/sector/SectorHero";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { legalName } from "@/config/company";
import { corporateHero, corporateSectionIds } from "@/data/corporate";
import { corporateImages } from "@/data/images";

/** Indexing rules are inherited from the root layout (noindex until launch). Organization structured data comes from the root layout. */
export const metadata: Metadata = {
  title: "Corporate information",
  description: `${legalName}: official company registration details and the principles that guide our business.`,
};

/**
 * /corporate (MB-14): CP-01 hero · CP-02 company profile · CP-03 document
 * centre (rendered only once approved documents exist) · CP-04 governance ·
 * CP-05 corporate enquiries.
 */
export default function CorporatePage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <SectorHero
        id={corporateSectionIds.hero}
        label={corporateHero.label}
        title={corporateHero.title}
        intro={corporateHero.description}
        image={corporateImages.hero}
      />
      <CorporateProfile />
      <CorporateDocuments />
      <CorporateGovernance />
      <CorporateEnquiriesClosing />
    </main>
  );
}
