import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { homeNewIds, homeNewPurpose as purpose } from "@/data/home-new";

import { HomeNewFx } from "./HomeNewFx";

/** Left inset that lines content up with the page container while its band bleeds full width. */
const alignLeft =
  "px-(--gutter) lg:pr-16 lg:pl-[max(var(--gutter),calc((100vw-var(--container-default))/2+var(--gutter)))]";

/**
 * HP-04 — Vision & Mission. Two contrasting compositions:
 *  · Vision (pearl): an arched portrait photograph that opens as it scrolls
 *    in, beside a large statement under an oversized gold quotation mark.
 *  · Mission (navy): a full-width split. The statement and three guiding
 *    words sit on the left, aligned to the page grid; a full-height
 *    photograph bleeds to the right edge, opening from its seam as it
 *    scrolls in, with a gold hairline along the join.
 */
export function Purpose() {
  const ID = homeNewIds.purpose;
  const { vision, mission } = purpose;
  return (
    <section id={ID} aria-labelledby={`${ID}-title`} className="relative">
      {/* Vision — pearl */}
      <div data-tone="pearl" className="relative bg-pearl py-(--section-y)">
        <Container>
          <div className="text-center">
            <p
              data-fx="reveal"
              className="inline-flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase"
            >
              <span
                aria-hidden="true"
                className="h-px w-10 bg-current opacity-70"
              />
              {purpose.label}
              <span
                aria-hidden="true"
                className="h-px w-10 bg-current opacity-70"
              />
            </p>
            <h2
              id={`${ID}-title`}
              data-fx="heading"
              className="mx-auto mt-8 max-w-[52rem] font-serif text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)] leading-[1.02] tracking-[-0.022em] text-fg"
            >
              {purpose.title[0]}{" "}
              <em className="text-accent-display">{purpose.title[1]}</em>
            </h2>
          </div>

          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:items-center md:gap-(--grid-gap)">
            <div className="md:col-span-5">
              <div
                data-hn="expand"
                data-hn-from="inset(16% 10% 0% 10% round 999px 999px 0px 0px)"
                data-hn-to="inset(0% 0% 0% 0% round 999px 999px 0px 0px)"
                className="relative mx-auto aspect-[3/4] max-w-[28rem] overflow-hidden rounded-t-full bg-silver"
              >
                <div data-hn-inner className="absolute inset-0">
                  <Image
                    src={vision.image.src}
                    alt={vision.image.alt}
                    fill
                    sizes="(min-width: 768px) 36vw, 80vw"
                    className="object-cover"
                    style={{ objectPosition: vision.image.position }}
                  />
                </div>
              </div>
            </div>
            <div className="relative md:col-span-6 md:col-start-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -left-1 font-serif text-[8rem] leading-none text-gold/25 select-none md:-top-20 md:text-[11rem]"
              >
                &ldquo;
              </span>
              <p
                data-fx="reveal"
                className="relative flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase"
              >
                <span className="font-serif text-[1rem] tracking-normal normal-case italic">
                  I
                </span>
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                {vision.label}
              </p>
              <p
                data-fx="heading"
                data-fx-delay="0.1"
                className="relative mt-7 font-serif text-[clamp(1.75rem,1.25rem+1.7vw,2.875rem)] leading-[1.22] tracking-[-0.012em] text-fg"
              >
                {vision.body}
              </p>
            </div>
          </div>
        </Container>
      </div>

      {/* Mission — navy, full-width split */}
      <div
        data-tone="navy"
        className="relative isolate overflow-hidden bg-navy lg:grid lg:min-h-[clamp(36rem,52vw,46rem)] lg:grid-cols-2"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_70%_at_0%_100%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent)]"
        />
        <div
          className={`relative flex flex-col justify-center py-(--section-y) ${alignLeft}`}
        >
          <p
            data-fx="reveal"
            className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
          >
            <span className="font-serif text-[1rem] tracking-normal normal-case italic">
              II
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {mission.label}
          </p>
          <p
            data-fx="heading"
            data-fx-delay="0.1"
            className="mt-8 max-w-[34rem] font-serif text-[clamp(1.75rem,1.25rem+1.7vw,2.875rem)] leading-[1.22] tracking-[-0.012em] text-white"
          >
            {mission.body}
          </p>
          <ul
            data-fx="stagger"
            aria-label="Guiding principles"
            className="mt-12 grid max-w-[34rem] grid-cols-3 border-t border-gold/35"
          >
            {mission.principles.map((p, i) => (
              <li
                key={p}
                className="border-gold/20 pt-5 pr-3 not-first:border-l not-first:pl-4 md:pr-4 md:not-first:pl-6"
              >
                <span className="block font-serif text-[0.9375rem] text-gold italic tabular-nums">
                  0{i + 1}
                </span>
                <span className="mt-2 block font-serif text-[1.125rem] text-white md:text-[1.375rem]">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto">
          <div
            data-hn="expand"
            data-hn-from="inset(0% 0% 0% 35%)"
            className="absolute inset-0 overflow-hidden bg-obsidian"
          >
            <div data-hn-inner className="absolute inset-0">
              <Image
                src={mission.image.src}
                alt={mission.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                style={{ objectPosition: mission.image.position }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-r from-navy/45 via-transparent to-transparent"
            />
          </div>
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 hidden h-full w-px bg-gold/70 lg:block"
          />
        </div>
      </div>
      <SectionFx targetId={ID} />
      <HomeNewFx targetId={ID} />
    </section>
  );
}
