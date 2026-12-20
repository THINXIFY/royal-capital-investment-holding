import type { Metadata } from "next";

import { PartnersPageHero } from "@/components/sections/partners/PartnersPageHero";
import {
  EntrepreneurSpotlight,
  HowWeCollaborate,
  PartnerNetwork,
  PartnershipOpportunities,
  PartnersClosing,
} from "@/components/sections/partners/PartnersPageSections";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Strategic partnerships",
  description: `${company.displayName}: how we collaborate with organisations and entrepreneurs, and the opportunities to work together.`,
};

/**
 * /partners: hero → network → entrepreneur spotlight → how we collaborate →
 * opportunities → closing. The full proposed roster is development-only.
 */
export default function PartnersPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <PartnersPageHero />
      <PartnerNetwork />
      <EntrepreneurSpotlight />
      <HowWeCollaborate />
      <PartnershipOpportunities />
      <PartnersClosing />
    </main>
  );
}
