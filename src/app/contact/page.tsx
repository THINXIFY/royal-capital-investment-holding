import type { Metadata } from "next";

import {
  ContactEnquiry,
  ContactFaq,
} from "@/components/sections/contact/ContactSections";
import { SectorHero } from "@/components/sections/sector/SectorHero";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";
import { contactHero, contactSectionIds } from "@/data/contact";
import { contactImages } from "@/data/images";

/** Indexing rules are inherited from the root layout (noindex until launch). No ContactPoint structured data. */
export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact ${company.displayName} about investment opportunities, professional services, partnerships or corporate information.`,
};

/** /contact (MB-15): CT-01 hero · CT-02 contact details and enquiry form · CT-03 FAQ. */
export default function ContactPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <SectorHero
        id={contactSectionIds.hero}
        label={contactHero.label}
        title={contactHero.title}
        intro={contactHero.description}
        image={contactImages.hero}
      />
      <ContactEnquiry />
      <ContactFaq />
    </main>
  );
}
