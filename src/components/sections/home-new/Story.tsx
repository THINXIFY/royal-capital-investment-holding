import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeNewIds, homeNewStory as story } from "@/data/home-new";

import { HomeNewFx } from "./HomeNewFx";

/**
 * HP-02 — Our Story (white). Photography ≈ 55%: a tall architectural
 * photograph bleeding to the left edge of the viewport opens from a smaller
 * window as it scrolls in (scrubbed); a close-up in a fine gold frame
 * overlaps its edge and drifts against it. Text ≈ 45% on the right, with
 * the seat's coordinates set as a quiet editorial detail.
 */
export function Story() {
  const ID = homeNewIds.story;
  return (
    <section
      id={ID}
      data-tone="light"
      aria-labelledby={`${ID}-title`}
      className="relative overflow-hidden bg-white py-(--section-y) lg:py-[clamp(7rem,10vw,10rem)]"
    >
      <Container>
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)">
          {/* Photography */}
          <div className="relative lg:col-span-6 lg:-ml-[calc((100vw-min(100vw,var(--container-default)))/2+var(--gutter))] mb-[30%] sm:mb-[22%] lg:mb-[14%]">
            <div
              data-hn="expand"
              data-hn-from="inset(10% 18% 10% 0%)"
              className="relative aspect-[4/3] overflow-hidden bg-silver sm:aspect-[3/2] lg:aspect-auto lg:h-[clamp(32rem,42vw,42rem)]"
            >
              <div data-hn-inner className="absolute inset-0">
                <Image
                  src={story.image.src}
                  alt={story.image.alt}
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: story.image.position }}
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-navy/25 to-transparent"
              />
            </div>

            {/* Close-up in a gold frame, hanging below the photograph's lower right corner. */}
            <div
              data-hn="lift"
              data-hn-y="50"
              className="absolute right-4 -bottom-[30%] w-[38%] sm:-bottom-[24%] sm:w-[30%] lg:-right-[8%] lg:-bottom-[24%] lg:w-[30%]"
            >
              <div className="relative p-2.5">
                <span
                  aria-hidden="true"
                  data-fx="frame"
                  className="absolute inset-0 border border-gold/70"
                />
                <div
                  data-fx="image"
                  data-fx-dir="up"
                  data-fx-delay="0.2"
                  className="relative aspect-[4/5] overflow-hidden bg-silver shadow-[0_30px_60px_-30px_rgb(9_27_51/0.55)]"
                >
                  <div data-fx-zoom className="absolute inset-0">
                    <Image
                      src={story.detail.src}
                      alt={story.detail.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, 42vw"
                      className="object-cover"
                      style={{ objectPosition: story.detail.position }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical coordinates along the photograph's edge. */}
            <p
              aria-hidden="true"
              className="absolute top-6 left-[calc(100%+1.25rem)] hidden origin-top-left translate-x-4 rotate-90 text-[0.625rem] font-medium tracking-[0.4em] whitespace-nowrap text-slate uppercase xl:block"
            >
              {story.coordinates}
            </p>
          </div>

          {/* Text */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div data-fx="reveal">
              <SectionLabel>{story.label}</SectionLabel>
            </div>
            <h2
              id={`${ID}-title`}
              data-fx="heading"
              className="mt-8 font-serif text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-[1.02] tracking-[-0.022em] text-fg"
            >
              {story.title[0]}
              <br />
              <em className="text-accent-display">{story.title[1]}</em>
            </h2>
            <span
              aria-hidden="true"
              data-fx="rule"
              className="mt-10 block h-px w-24 bg-gold"
            />
            <p
              data-fx="reveal"
              className="mt-9 font-serif text-[clamp(1.1875rem,1.05rem+0.5vw,1.4375rem)] leading-[1.55] text-fg"
            >
              {story.body[0]}
            </p>
            <p
              data-fx="reveal"
              data-fx-delay="0.1"
              className="mt-6 text-body text-fg-muted"
            >
              {story.body[1]}
            </p>
            <div
              data-fx="reveal"
              data-fx-delay="0.2"
              className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-7"
            >
              <Button href={story.cta.href} variant="text" arrow>
                {story.cta.label}
              </Button>
              <p className="text-[0.625rem] font-medium tracking-[0.3em] text-slate uppercase">
                {story.place}
              </p>
            </div>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
      <HomeNewFx targetId={ID} />
    </section>
  );
}
