import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { enquiryHref, routes } from "@/config/navigation";
import { strategyImages } from "@/data/images";
import { strategyClosing, strategySectionIds } from "@/data/strategy";

const ID = strategySectionIds.closing;
const contactHref = enquiryHref("investment");

/**
 * ST-04 — Cinematic closing. Compact evening panorama (≈ 23rem desktop),
 * mask reveal, gold rule drawing across; the footer panel continues it.
 */
export function StrategyClosing() {
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-obsidian pt-16 pb-28 md:pt-20 lg:flex lg:min-h-[23rem] lg:items-center lg:pt-16 lg:pb-32"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-fx="image"
          data-fx-dir="left"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            data-fx="parallax"
            data-fx-speed="26"
            className="absolute inset-x-0 -inset-y-10"
          >
            <Image
              src={strategyImages.closing.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[60%_45%]"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.95)_0%,rgb(9_27_51/0.78)_45%,rgb(9_27_51/0.3)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-obsidian" />
      </div>

      <Container className="w-full">
        <div className="max-w-[40rem]">
          <div data-fx="reveal">
            <SectionLabel>{strategyClosing.label}</SectionLabel>
          </div>
          <EditorialHeading
            id={`${ID}-title`}
            size="h2"
            data-fx="heading"
            className="mt-5"
          >
            {strategyClosing.title[0]}
            <br />
            <em>{strategyClosing.title[1]}</em>
          </EditorialHeading>
          <span
            aria-hidden="true"
            data-fx="rule"
            className="mt-6 block h-px w-40 bg-gold"
          />
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="mt-5 max-w-[32rem] text-body text-fg-muted"
          >
            {strategyClosing.description}
          </p>
          <div
            data-fx="reveal"
            data-fx-delay="0.25"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <Button href={routes.investments} arrow>
              Explore our sectors
            </Button>
            <Button href={contactHref} variant="outline" arrow>
              Connect with us
            </Button>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
