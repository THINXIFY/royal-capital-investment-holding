import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { enquiryHref, routes } from "@/config/navigation";
import { sectorImages } from "@/data/images";
import {
  investmentSectors,
  type InvestmentSectorSlug,
} from "@/data/investment-sectors";
import { sectorDetailSectionIds } from "@/data/sector-details";

import { SectionIntro } from "../home/SectionIntro";

const ID = sectorDetailSectionIds.related;
const contactHref = enquiryHref("investment");
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * SD-04 — Related sectors and closing (midnight navy). Two large related-
 * sector cards with caption cutouts beside a compact enquiry invitation.
 */
export function SectorRelated({
  name,
  related,
}: {
  name: string;
  related: readonly InvestmentSectorSlug[];
}) {
  const sectors = related
    .map((slug) => investmentSectors.find((s) => s.slug === slug))
    .filter((s): s is (typeof investmentSectors)[number] => Boolean(s));

  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative bg-navy py-(--section-y)"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div className="lg:col-span-4 lg:self-end">
            <SectionIntro
              id={`${ID}-title`}
              label="Continue exploring"
              title={["Connected", "opportunities."]}
              layout="stack"
            />
            <p
              data-fx="reveal"
              className="mt-6 max-w-[24rem] text-body text-fg-muted"
            >
              {`${name} is one part of our wider investment focus. Contact us to discuss an opportunity or introduce a business.`}
            </p>
            <div
              data-fx="reveal"
              data-fx-delay="0.15"
              className="mt-8 flex flex-col items-start gap-3"
            >
              <Button href={routes.investments} arrow>
                View all sectors
              </Button>
              <Button href={contactHref} variant="outline" arrow>
                Discuss an opportunity
              </Button>
            </div>
          </div>

          <ul
            data-fx="stagger"
            className="grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:col-span-8"
          >
            {sectors.map((s) => {
              const image = sectorImages[s.slug];
              return (
                <li key={s.slug}>
                  <Link
                    href={routes.investment(s.slug)}
                    className="group/card block outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-obsidian sm:aspect-[4/5]">
                      <Image
                        src={image.src}
                        alt=""
                        fill
                        quality={88}
                        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 46vw, 92vw"
                        className="object-cover transition-transform duration-[1400ms] ease-(--ease-editorial) group-hover/card:scale-[1.06] group-focus-visible/card:scale-[1.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-linear-to-t from-navy/50 via-transparent to-transparent"
                      />
                      <span className="absolute top-0 left-0 bg-navy py-2 pr-3.5 font-serif text-[0.9375rem] text-gold italic tabular-nums">
                        {pad(s.order)}
                      </span>
                    </div>
                    <div className="relative -mt-14 mr-[16%] bg-navy pt-5 pr-5">
                      <span
                        aria-hidden="true"
                        className="absolute top-0 left-0 h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full group-focus-visible/card:w-full"
                      />
                      <h3 className="flex items-start justify-between gap-3 font-serif text-[1.375rem] leading-[1.2] text-white md:text-[1.5rem]">
                        {s.name}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-1 size-4 shrink-0 text-gold transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                        />
                      </h3>
                      <p className="mt-2.5 text-[0.875rem] leading-relaxed text-text-on-dark">
                        {s.description}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
