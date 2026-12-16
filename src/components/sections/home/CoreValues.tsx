import Image from "next/image";
import { Fragment } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { coreValues, homeSectionIds } from "@/data/home";
import { valuesImage } from "@/data/images";
import { cn } from "@/lib/cn";

const ID = homeSectionIds.values;

/**
 * HP-09: a modular editorial composition with varied cell proportions on one
 * architectural grid, two navy feature cells and a narrow photographic panel.
 * Hover only draws a gold rule (no navigation is implied); all content is
 * always visible.
 */
export function CoreValues() {
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        {/* Asymmetric opening: heading left, description dropped and indented right. */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div className="lg:col-span-6">
            <div data-fx="reveal">
              <SectionLabel>Our core values</SectionLabel>
            </div>
            <EditorialHeading
              id={`${ID}-title`}
              size="h2"
              data-fx="heading"
              className="mt-7"
            >
              Defined by principles.
              <br />
              <em>Driven by purpose.</em>
            </EditorialHeading>
          </div>
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="max-w-[26rem] border-l border-gold/60 pl-6 text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:mt-[7.5rem]"
          >
            The values that guide our decisions, shape our relationships and
            define our approach to business.
          </p>
        </div>

        {/*
          Modular composition on a 4-column architectural grid (desktop):
          row 1  [01 ▇▇ navy, wide] [02] [photo ┃]
          row 2  [03] [04] [05]          [photo ┃]
          row 3  [06] [07 ▇▇ navy, wide] [08]
          row 4  [09] [10] [11] [12]
          Below lg (2 columns): the photograph follows value 06, and 12 spans
          the full row, so reading order always matches the numbering.
        */}
        <ol
          data-fx="stagger"
          className="mt-14 grid grid-cols-2 gap-px border border-line bg-line md:mt-16 lg:grid-cols-4"
        >
          {coreValues.map((v, i) => {
            const feature = i === 0 || i === 6;
            return (
              <Fragment key={v.title}>
                <li
                  data-tone={feature ? "navy" : undefined}
                  className={cn(
                    "group/value relative overflow-hidden px-5 pt-6 pb-7 transition-colors duration-500 ease-(--ease-editorial) sm:px-7 sm:pt-7 sm:pb-8",
                    feature
                      ? "col-span-2 bg-navy lg:min-h-[12.5rem]"
                      : "bg-porcelain hover:bg-white",
                    i === coreValues.length - 1 && "col-span-2 lg:col-span-1",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 left-0 h-0.5 bg-gold transition-[width] duration-500 ease-(--ease-editorial)",
                      feature
                        ? "w-16 group-hover/value:w-full"
                        : "w-0 group-hover/value:w-full",
                    )}
                  />
                  <span className="font-serif text-[0.8125rem] text-accent italic tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className={cn(
                      "mt-4 font-serif leading-snug text-fg",
                      feature
                        ? "text-[1.5rem] sm:text-[1.875rem]"
                        : "text-[1.125rem] sm:text-[1.25rem]",
                    )}
                  >
                    {v.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 leading-relaxed text-fg-muted",
                      feature
                        ? "max-w-[24rem] text-[0.9375rem]"
                        : "text-[0.8125rem] sm:text-[0.875rem]",
                    )}
                  >
                    {v.body}
                  </p>
                </li>
                {/* After value 06 in reading order; placed explicitly in column 4 on desktop. */}
                {/* Narrow photographic panel (decorative), spanning two rows on desktop. */}
                {i === 5 ? (
                  <li
                    aria-hidden="true"
                    className="relative min-h-[11rem] overflow-hidden bg-silver lg:col-start-4 lg:row-span-2 lg:row-start-1"
                  >
                    <Image
                      src={valuesImage.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 22vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-0 bg-linear-to-t from-navy/35 to-transparent" />
                  </li>
                ) : null}
              </Fragment>
            );
          })}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
