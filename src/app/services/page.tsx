import type { Metadata } from "next";

import { PageHero } from "@/components/sections/page/PageHero";
import { ConnectedCapabilities } from "@/components/sections/services/ConnectedCapabilities";
import { EngagementPrinciples } from "@/components/sections/services/EngagementPrinciples";
import { ServiceApproach } from "@/components/sections/services/ServiceApproach";
import { ServiceDirectory } from "@/components/sections/services/ServiceDirectory";
import { ServicesClosing } from "@/components/sections/services/ServicesClosing";
import { ServicesExpertise } from "@/components/sections/services/ServicesExpertise";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";
import { servicesPageImages } from "@/data/images";
import { servicesHero, servicesSectionIds } from "@/data/services-page";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Professional services",
  description: `${company.displayName}: areas of expertise in real estate, business acquisition, financial structuring and strategic development.`,
};

/** /services (MB-09): SV-01 → SV-07. Header and footer come from the root layout. */
export default function ServicesPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <PageHero
        id={servicesSectionIds.hero}
        label={servicesHero.label}
        title={servicesHero.title}
        description={servicesHero.description}
        image={servicesPageImages.hero}
        index={servicesHero.index}
        titleSize="long"
      />
      <ServicesExpertise />
      <ServiceDirectory />
      <ConnectedCapabilities />
      <ServiceApproach />
      <EngagementPrinciples />
      <ServicesClosing />
    </main>
  );
}
