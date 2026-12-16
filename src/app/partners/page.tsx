import type { Metadata } from "next";

import { PartnerLogos } from "@/components/sections/partners/PartnerLogos";
import { PartnersHero } from "@/components/sections/partners/PartnersHero";
import { PartnersJourney } from "@/components/sections/partners/PartnersJourney";
import {
  PartnershipApproach,
  PartnershipInvitation,
} from "@/components/sections/partners/PartnersSections";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Strategic partnerships",
  description: `${company.displayName}: ways to work together across investment, corporate, international and strategic partnerships, starting with a conversation.`,
};

/** /partners (MB-13): PT-01 → PT-04, with the partner network (logos) after the gallery. */
export default function PartnersPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <PartnersHero />
      <PartnersJourney />
      <PartnerLogos />
      <PartnershipApproach />
      <PartnershipInvitation />
    </main>
  );
}
