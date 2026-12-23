import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/config/company";
import { routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { corporateOverviewImage as image } from "@/data/images";

const ID = homeSectionIds.overview;

export function CorporateOverview() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid items-center gap-9 md:gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div
            data-fx="image"
            className="relative aspect-[4/5] w-full max-w-[36rem] overflow-hidden bg-silver lg:col-span-7"
          >
            <div data-fx-zoom="" className="absolute inset-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 576px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="min-w-0 max-w-[36rem] lg:col-span-5">
            <div data-fx="reveal">
              <SectionLabel>About us</SectionLabel>
            </div>
            <EditorialHeading
              id={`${ID}-title`}
              data-fx="heading"
              className="mt-5 text-balance"
            >
              Strategic investment. <em>Long-term perspective.</em>
            </EditorialHeading>
            <div
              data-fx="stagger"
              className="mt-6 space-y-4 border-t border-gold/35 pt-6 md:mt-8 md:pt-8"
            >
              <p className="text-body-lg text-fg">
                {company.displayName} is a Swiss investment holding company
                based in Zug.
              </p>
              <p className="text-body text-fg-muted">
                We focus on strategic investments, business participation,
                financial structuring and international development
                opportunities. We evaluate each opportunity by looking closely
                at the business, its market and the conditions that support
                long-term growth.
              </p>
            </div>
            <div data-fx="reveal" data-fx-delay="0.2" className="mt-7 md:mt-8">
              <Button href={routes.about} arrow>
                Discover our company
              </Button>
            </div>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
