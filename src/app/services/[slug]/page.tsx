import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectorHero } from "@/components/sections/sector/SectorHero";
import { ServiceExpertise } from "@/components/sections/service-detail/ServiceExpertise";
import { ServiceOverview } from "@/components/sections/service-detail/ServiceOverview";
import { ServiceRelated } from "@/components/sections/service-detail/ServiceRelated";
import { JsonLd } from "@/components/shared/JsonLd";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { routes } from "@/config/navigation";
import { serviceDetailImages, serviceImages } from "@/data/images";
import {
  serviceDetails,
  serviceDetailSectionIds as ids,
} from "@/data/service-details";
import { serviceDescriptions } from "@/data/seo";
import { services } from "@/data/services";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";

/** Only the six centralised service slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const find = (slug: string) => services.find((s) => s.slug === slug);
const pad = (n: number) => String(n).padStart(2, "0");

/** Indexing rules are inherited from the root layout (noindex until launch). */
export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = find(slug);
  if (!service) return {};
  return {
    title: `${service.name} · Services`,
    description: serviceDescriptions[service.slug],
  };
}

/** /services/[slug] (MB-10): SP-01 → SP-04, one data-driven template. */
export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = find(slug);
  if (!service) notFound();

  const detail = serviceDetails[service.slug];
  const images = serviceDetailImages[service.slug];
  const number = pad(service.order);

  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Services", path: routes.services },
          { name: service.name, path: routes.service(service.slug) },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: service.name,
          description: serviceDescriptions[service.slug],
          path: routes.service(service.slug),
        })}
      />
      <SectorHero
        id={ids.hero}
        label="Our services"
        number={number}
        total={pad(services.length)}
        title={detail.heroTitle}
        intro={detail.intro}
        image={images.hero}
      />
      <ServiceOverview
        detail={detail}
        image={images.overview ?? serviceImages[service.slug]}
        number={number}
        name={service.name}
      />
      <ServiceExpertise
        name={service.name}
        detail={detail}
        images={images.areas}
      />
      <ServiceRelated related={detail.related} />
    </main>
  );
}
