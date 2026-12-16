import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { anchors, routes } from "@/config/navigation";
import { homeSectionIds, partnershipPrinciples } from "@/data/home";
import { strategicPartnershipsImage as image } from "@/data/images";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.partnerships;

/**
 * HP-10: an enlarged panoramic photograph with a stepped notch, a navy panel
 * flush with its right edge that steps below it, and the four principles as
 * one compact ruled strip. No partner names or logos.
 */
export function StrategicPartnerships() {
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Strategic partnerships"
          title={["Shared ambitions.", "Stronger possibilities."]}
        />

        <div className="relative mt-12 lg:mt-16">
          {/* Panoramic photograph with a stepped notch cut from its lower-left corner. */}
          <figure className="relative">
            {/* The stepped clip lives on this wrapper; the scroll mask animates the inner layer. */}
            <div
              className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% 100%, 26% 100%, 26% 84%, 0 84%)",
              }}
            >
              <div
                data-fx="image"
                data-fx-dir="right"
                className="absolute inset-0 overflow-hidden bg-silver"
              >
                <div
                  data-fx="parallax"
                  data-fx-speed="24"
                  className="absolute -inset-y-[8%] inset-x-0"
                >
                  <div data-fx-zoom="" className="absolute inset-0">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1280px) 1240px, 100vw"
                      className="object-cover object-[50%_60%]"
                    />
                  </div>
                </div>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="absolute -top-3 -left-3 h-16 w-16 border-t border-l border-gold/70"
            />
          </figure>

          {/* Navy panel: flush with the photograph's right edge, stepping below it. */}
          <div
            data-tone="navy"
            data-fx="reveal"
            data-fx-delay="0.3"
            className="relative z-10 -mt-14 ml-6 bg-navy px-7 py-9 sm:-mt-24 sm:ml-auto sm:w-[70%] sm:px-10 sm:py-11 lg:absolute lg:right-0 lg:-bottom-16 lg:mt-0 lg:w-[42%] lg:px-12 lg:py-12"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-0.5 w-20 bg-gold"
            />
            <h3 className="font-serif text-h3 text-fg">
              Building value through alignment.
            </h3>
            <p className="mt-5 text-body text-fg-muted">
              We welcome collaboration with businesses and professionals whose
              expertise, perspectives and ambitions complement our investment
              interests.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Button
                href={anchors.contact}
                variant="text"
                arrow
                {...{ [ENQUIRY_ATTR]: "partnerships" }}
              >
                Explore collaboration
              </Button>
              <Button href={routes.partners} variant="text" arrow>
                Our partnerships
              </Button>
            </div>
          </div>
        </div>

        {/* Principles: one compact architectural strip. */}
        <ol
          data-fx="stagger"
          className="mt-14 grid grid-cols-2 border-y border-line sm:mt-16 lg:mt-28 lg:grid-cols-4"
        >
          {partnershipPrinciples.map((p, i) => (
            <li
              key={p.title}
              className="relative border-line px-4 py-6 odd:border-r sm:px-6 lg:border-r lg:py-7 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
            >
              <span className="font-serif text-[0.8125rem] text-accent italic tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[1.0625rem] leading-snug text-fg sm:text-[1.1875rem]">
                {p.title}
              </h3>
              <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-fg-muted sm:text-[0.875rem]">
                {p.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
