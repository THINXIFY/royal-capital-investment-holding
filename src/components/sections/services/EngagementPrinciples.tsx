import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { servicesPageImages } from "@/data/images";
import { relationships, servicesSectionIds } from "@/data/services-page";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = servicesSectionIds.relationships;

/*
 * Asymmetric principles grid (lg, 12 columns × 2 rows):
 *   01 navy feature — tall, left
 *   02, 03 — side by side, top right
 *   04 — wide strip beneath 02 and 03
 */
const SLOTS = [
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-8",
] as const;

/**
 * SV-06 — Principles of engagement. A panoramic interior with a porcelain
 * editorial cutout carrying the introduction (Nilsson-style), then four
 * principles in an asymmetric architectural grid with shared thin rules
 * and one navy feature surface.
 */
export function EngagementPrinciples() {
  const img = servicesPageImages.relationships;
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="relative">
          <div className="relative aspect-[16/10] sm:aspect-[2/1] lg:aspect-[2.3/1]">
            <div
              data-fx="image"
              data-fx-dir="left"
              className="absolute inset-0 overflow-hidden rounded-tr-[3rem] bg-silver"
            >
              <div
                data-fx="parallax"
                data-fx-speed="28"
                className="absolute inset-x-0 -inset-y-10"
              >
                <div data-fx-zoom="" className="absolute inset-0">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1280px) 78rem, 100vw"
                    className="object-cover object-[50%_45%]"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* Editorial cutout: steps up into the photograph's lower-left corner. */}
          <div
            data-fx="reveal"
            className="relative -mt-12 mr-6 bg-porcelain pt-8 pr-6 sm:mr-[30%] md:-mt-24 md:pt-10 md:pr-10 lg:mr-[48%]"
          >
            <SectionIntro
              id={`${ID}-title`}
              label={relationships.label}
              title={relationships.title}
              description={relationships.description}
              layout="stack"
            />
          </div>
        </div>

        <ul
          data-fx="stagger"
          className="mt-12 grid border-t border-line md:mt-14 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[auto_auto]"
        >
          {relationships.principles.map((p, i) => {
            const feature = i === 0;
            return (
              <li
                key={p.number}
                data-tone={feature ? "navy" : undefined}
                className={cn(
                  "border-b border-line px-0 py-7 md:px-7",
                  SLOTS[i],
                  feature
                    ? "flex flex-col justify-between bg-navy px-7 md:row-span-2 lg:py-9"
                    : "md:border-l md:border-line",
                )}
              >
                <span
                  className={cn(
                    "font-serif italic tabular-nums",
                    feature
                      ? "text-[3.5rem] leading-none text-gold"
                      : "text-[1.5rem] leading-none text-accent",
                  )}
                >
                  {p.number}
                </span>
                <div className={cn(feature ? "mt-10" : "mt-4")}>
                  <h3
                    className={cn(
                      "font-serif leading-tight text-fg",
                      feature ? "text-[2rem]" : "text-[1.5rem]",
                    )}
                  >
                    {p.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 text-fg-muted",
                      feature
                        ? "max-w-[20rem] text-body"
                        : "max-w-[26rem] text-small",
                    )}
                  >
                    {p.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
