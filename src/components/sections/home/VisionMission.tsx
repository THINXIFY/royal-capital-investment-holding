import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { homeSectionIds, purposePanels } from "@/data/home";
import { type ManagedImage, missionImage, visionImage } from "@/data/images";
import { cn } from "@/lib/cn";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.purpose;

/**
 * Photograph with one squared cutout corner. The cutout is filled by a tab in
 * the adjoining panel's colour carrying its Roman numeral, so image and panel
 * read as one continuous column rather than two cards.
 * The mask wipe (data-fx="image") runs on the frame; parallax and the settle
 * zoom run on nested layers, so no two tweens share an element.
 */
function PurposeImage({
  image,
  numeral,
  corner,
  dir,
  sizes,
  className,
}: {
  image: ManagedImage;
  numeral: string;
  corner: "bottom-right" | "top-left";
  dir: "left" | "right";
  sizes: string;
  className?: string;
}) {
  const tab =
    corner === "bottom-right"
      ? "right-0 bottom-0 bg-navy text-gold"
      : "top-0 left-0 bg-pearl text-gold-deep";

  return (
    <figure className={cn("relative overflow-hidden", className)}>
      <div
        data-fx="image"
        data-fx-dir={dir}
        className="absolute inset-0 overflow-hidden bg-silver"
      >
        <div
          data-fx="parallax"
          data-fx-speed="22"
          className="absolute inset-x-0 -inset-y-8"
        >
          <div data-fx-zoom="" className="absolute inset-0">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={sizes}
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <span
        aria-hidden="true"
        data-numeral={numeral}
        className={cn(
          "absolute z-10 grid size-14 place-items-center font-serif text-[1.375rem] italic before:content-[attr(data-numeral)] md:size-16 md:text-2xl",
          tab,
        )}
      />
    </figure>
  );
}

/**
 * HP-05: two complementary columns that alternate image and text.
 * Left: architecture above the navy Vision panel. Right: the heading, then
 * the pearl Mission panel above an interior. The columns end at different
 * heights (the left runs longer), giving a quiet offset without empty gaps.
 * Reading order on small screens: heading → Vision image → Vision →
 * Mission → Mission image.
 */
export function VisionMission() {
  const [vision, mission] = purposePanels;

  return (
    <Section
      id={ID}
      tone="porcelain"
      spacing="compact"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-5 lg:gap-y-0">
          <SectionIntro
            id={`${ID}-title`}
            label="Our purpose"
            title={["Purpose with", "perspective."]}
            layout="stack"
            className="lg:col-start-2 lg:row-start-1 lg:pb-12 lg:pl-[clamp(1.5rem,4vw,4.5rem)]"
          />

          {/* Vision column: image above the navy panel; runs the full height. */}
          <div className="flex flex-col lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <PurposeImage
              image={visionImage}
              numeral={vision.numeral}
              corner="bottom-right"
              dir="right"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[19rem] lg:flex-1"
            />
            <article
              data-tone="navy"
              className="relative overflow-hidden bg-navy px-7 pt-9 pb-10 sm:px-10 md:pt-10 md:pb-12 lg:px-12"
            >
              <div data-fx="reveal" className="relative">
                <p className="flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase">
                  {vision.label}
                  <span
                    aria-hidden="true"
                    data-fx="rule"
                    className="h-px w-12 bg-gold/70"
                  />
                </p>
                <h3 className="mt-6 max-w-[20ch] font-serif text-[clamp(1.625rem,1.35rem+1vw,2.25rem)] leading-[1.15] text-fg">
                  {vision.heading}
                </h3>
                <p className="mt-5 max-w-[32rem] text-body text-fg-muted">
                  {vision.body}
                </p>
              </div>
            </article>
          </div>

          {/* Mission column: pearl panel above the interior; ends higher. */}
          <div className="flex flex-col lg:col-start-2 lg:row-start-2 lg:mb-16">
            <article
              data-tone="pearl"
              className="relative overflow-hidden bg-pearl px-7 pt-9 pb-10 sm:px-10 md:pt-10 md:pb-12 lg:px-12"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gold/60"
              />
              <div data-fx="reveal" data-fx-delay="0.15" className="relative">
                <p className="flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase">
                  {mission.label}
                  <span
                    aria-hidden="true"
                    data-fx="rule"
                    className="h-px w-12 bg-gold-deep/60"
                  />
                </p>
                <h3 className="mt-6 max-w-[22ch] font-serif text-[clamp(1.625rem,1.35rem+1vw,2.25rem)] leading-[1.15] text-fg">
                  {mission.heading}
                </h3>
                <p className="mt-5 max-w-[32rem] text-body text-fg-muted">
                  {mission.body}
                </p>
              </div>
            </article>
            <PurposeImage
              image={missionImage}
              numeral={mission.numeral}
              corner="top-left"
              dir="left"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[4/3] sm:aspect-[16/9]"
            />
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
