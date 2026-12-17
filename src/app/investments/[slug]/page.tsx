import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectorFocus } from "@/components/sections/sector/SectorFocus";
import { SectorHero } from "@/components/sections/sector/SectorHero";
import { SectorOverview } from "@/components/sections/sector/SectorOverview";
import { SectorRelated } from "@/components/sections/sector/SectorRelated";
import { JsonLd } from "@/components/shared/JsonLd";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { routes } from "@/config/navigation";
import { sectorDetailImages, sectorImages } from "@/data/images";
import { investmentSectors } from "@/data/investment-sectors";
import {
  sectorDetails,
  sectorDetailSectionIds as ids,
} from "@/data/sector-details";
import { sectorDescriptions } from "@/data/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

/** Only the nine centralised sector slugs exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return investmentSectors.map((s) => ({ slug: s.slug }));
}

interface SectorPageProps {
  params: Promise<{ slug: string }>;
}

const find = (slug: string) => investmentSectors.find((s) => s.slug === slug);
const pad = (n: number) => String(n).padStart(2, "0");

/** Indexing rules are inherited from the root layout (noindex until launch). */
export async function generateMetadata({
  params,
}: SectorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = find(slug);
  if (!sector) return {};
  return {
    title: `${sector.name} · Investments`,
    description: sectorDescriptions[sector.slug],
  };
}

/** /investments/[slug] (MB-08): SD-01 → SD-04, one data-driven template. */
export default async function SectorPage({ params }: SectorPageProps) {
  const { slug } = await params;
  const sector = find(slug);
  if (!sector) notFound();

  const detail = sectorDetails[sector.slug];
  const images = sectorDetailImages[sector.slug];
  const number = pad(sector.order);

  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Investments", path: routes.investments },
          { name: sector.name, path: routes.investment(sector.slug) },
        ])}
      />
      <SectorHero
        id={ids.hero}
        number={number}
        total={pad(investmentSectors.length)}
        title={detail.heroTitle}
        intro={detail.intro}
        image={images.hero}
      />
      <SectorOverview
        detail={detail}
        image={sectorImages[sector.slug]}
        number={number}
        name={sector.name}
      />
      <SectorFocus name={sector.name} detail={detail} images={images.focus} />
      <SectorRelated name={sector.name} related={detail.related} />
    </main>
  );
}
