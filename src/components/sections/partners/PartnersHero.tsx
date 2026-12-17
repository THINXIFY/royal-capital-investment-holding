import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { enquiryHref } from "@/config/navigation";
import { partnersImages } from "@/data/images";
import { partnersHero, partnersSectionIds } from "@/data/partners";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { PageHeroFx } from "../page/PageHeroFx";

const ID = partnersSectionIds.hero;

/**
 * PT-01 — Cinematic hero. Full-bleed district panorama under a
 * left-weighted gradient at a compact height. Fine gold
 * architectural lines draw once on load (CSS, static under reduced
 * motion); PageHeroFx handles the mask, headline lines, copy and drift.
 */
export function PartnersHero() {
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate flex min-h-[28rem] items-end overflow-hidden bg-obsidian pt-[calc(var(--header-h)+3.5rem)] pb-12 md:min-h-[27rem] lg:min-h-[clamp(28rem,62svh,31rem)] lg:pb-14"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-page-hero="image"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            data-page-hero="drift"
            className="absolute inset-x-0 -top-6 -bottom-20"
          >
            <div data-page-hero="zoom" className="absolute inset-0">
              <Image
                src={partnersImages.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[62%_45%]"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.94)_0%,rgb(9_27_51/0.78)_38%,rgb(9_27_51/0.55)_62%,rgb(9_27_51/0.66)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/85 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-obsidian/75 to-transparent" />
        <div className="absolute inset-0 bg-obsidian/40 md:hidden" />
        {/* Fine architectural lines. */}
        <svg
          className="arch-lines absolute inset-0 hidden size-full md:block"
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            pathLength={1}
            d="M760 640 L760 120"
            stroke="#a18a50"
            strokeOpacity="0.45"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            pathLength={1}
            d="M760 120 L1440 120"
            stroke="#a18a50"
            strokeOpacity="0.35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            pathLength={1}
            d="M1180 640 L1180 300 L1440 300"
            stroke="#ffffff"
            strokeOpacity="0.14"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <Container className="w-full">
        <div className="grid gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-x-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:gap-x-24">
          <div>
            <p
              data-page-hero="label"
              className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {partnersHero.label}
            </p>
            <h1
              id={`${ID}-title`}
              className="mt-6 font-serif text-[clamp(2.5rem,1.5rem+3.6vw,5rem)] leading-[1.03] tracking-[-0.01em] text-white"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-page-hero="line" className="block">
                  {partnersHero.title[0]}{" "}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <em data-page-hero="line" className="block text-gold">
                  {partnersHero.title[1]}
                </em>
              </span>
            </h1>
          </div>

          {/* Supporting column: gold rule, description, actions. */}
          <div className="lg:pb-2">
            <span
              aria-hidden="true"
              data-page-hero="frame"
              className="block h-px w-24 bg-gold"
            />
            <p
              data-page-hero="copy"
              className="mt-6 max-w-[34rem] text-body-lg text-text-on-dark"
            >
              {partnersHero.description}
            </p>
            <div
              data-page-hero="copy"
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
            >
              <Button
                href={enquiryHref("partnerships")}
                arrow
                {...{ [ENQUIRY_ATTR]: "partnerships" }}
              >
                {partnersHero.primaryCta}
              </Button>
              <Button
                href={`#${partnersSectionIds.journey}`}
                variant="text"
                className="self-start text-white sm:self-auto"
              >
                {partnersHero.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
      </Container>
      <PageHeroFx scopeId={ID} />
    </section>
  );
}
