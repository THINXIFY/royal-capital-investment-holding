import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeNewExplore as explore, homeNewIds } from "@/data/home-new";

/**
 * HP-07 — Discover What We Do (white). Three full-width landscape bands,
 * each one link. Desktop: the bands share a fixed height; the band under
 * the pointer (or keyboard focus) expands while the others give way, its
 * photograph slowly zooms, an inner gold border draws in and the arrow
 * lifts. The first band is open while none is hovered. Smaller screens:
 * stacked landscape panels.
 */
export function Explore() {
  const ID = homeNewIds.explore;
  return (
    <section
      id={ID}
      data-tone="light"
      aria-labelledby={`${ID}-title`}
      className="relative bg-white py-(--section-y)"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)">
          <div className="lg:col-span-7">
            <div data-fx="reveal">
              <SectionLabel>{explore.label}</SectionLabel>
            </div>
            <h2
              id={`${ID}-title`}
              data-fx="heading"
              className="mt-8 font-serif text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-[1.02] tracking-[-0.022em] text-fg"
            >
              {explore.title[0]}{" "}
              <em className="text-accent-display">{explore.title[1]}</em>
            </h2>
          </div>
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="max-w-[24rem] text-body text-fg-muted lg:col-span-4 lg:col-start-9 lg:pb-2"
          >
            {explore.intro}
          </p>
        </div>

        <ul
          data-fx="stagger"
          className="mt-14 flex flex-col gap-3 md:mt-20 lg:h-[clamp(36rem,52vw,42rem)] lg:[&:not(:hover):not(:focus-within)>li:first-child]:flex-[2.4]"
        >
          {explore.panels.map((panel, i) => (
            <li
              key={panel.href}
              className="relative aspect-[16/10] min-h-0 sm:aspect-[16/7] lg:aspect-auto lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-(--ease-editorial) lg:hover:flex-[2.4] lg:focus-within:flex-[2.4]"
            >
              <Link
                href={panel.href}
                className="group/band relative flex h-full overflow-hidden bg-navy outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Image
                  src={panel.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 1240px, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-[1600ms] motion-safe:ease-(--ease-editorial) motion-safe:group-hover/band:scale-[1.05] motion-safe:group-focus-visible/band:scale-[1.05]"
                  style={{ objectPosition: panel.image.position }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/55 to-navy/10 motion-safe:transition-opacity motion-safe:duration-700 group-hover/band:opacity-90"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-3 border border-gold/0 motion-safe:transition-[border-color,inset] motion-safe:duration-700 group-hover/band:inset-4 group-hover/band:border-gold/60 group-focus-visible/band:border-gold/60"
                />

                <div className="relative flex w-full items-end justify-between gap-6 p-6 md:items-center md:p-10 lg:px-14">
                  <div className="flex min-w-0 flex-col gap-4 md:flex-row md:items-center md:gap-10">
                    <span className="font-serif text-[1rem] text-gold italic tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[clamp(1.875rem,1.3rem+2vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-white">
                        {panel.title}
                      </h3>
                      <p className="mt-3 max-w-[30rem] text-small text-pearl/80 md:text-body">
                        {panel.body}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-gold/60 text-gold motion-safe:transition-[background-color,color,transform] motion-safe:duration-500 group-hover/band:translate-x-1 group-hover/band:-translate-y-1 group-hover/band:bg-gold group-hover/band:text-navy md:size-16"
                  >
                    <ArrowUpRight className="size-5 md:size-6" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
