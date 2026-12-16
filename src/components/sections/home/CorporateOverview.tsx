import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { companyDescription } from "@/config/company";
import { anchors } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import {
  corporateOverviewImage as image,
  overviewDetailImage,
  overviewInteriorImage,
  type ManagedImage,
} from "@/data/images";
import { cn } from "@/lib/cn";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.overview;

/** One masked, zooming photograph (SectionFx `image`), optionally with scrubbed parallax. */
function MosaicImage({
  image,
  sizes,
  className,
  dir,
  delay,
  speed,
}: {
  image: ManagedImage;
  sizes: string;
  className: string;
  dir?: "up" | "left" | "right" | "down";
  delay?: number;
  speed?: number;
}) {
  return (
    <div
      data-fx="image"
      data-fx-dir={dir}
      data-fx-delay={delay}
      className={cn("overflow-hidden bg-silver", className)}
    >
      <div
        data-fx="parallax"
        data-fx-speed={speed ?? 0}
        className="absolute -inset-y-[6%] inset-x-0"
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
  );
}

/**
 * HP-02: an editorial photo mosaic (one dominant portrait, a slender facade
 * detail and a landscape inset cut into the porcelain ground) beside the
 * introduction. Photographs reveal in sequence on scroll.
 */
export function CorporateOverview() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid items-center gap-14 md:gap-16 lg:grid-cols-12 lg:gap-(--grid-gap)">
          {/* Mosaic */}
          <figure className="relative lg:col-span-7">
            <div className="relative pb-[18%]">
              <MosaicImage
                image={image}
                sizes="(min-width: 1024px) 40vw, 68vw"
                className="relative aspect-[4/5] w-[66%]"
                speed={14}
              />
              <MosaicImage
                image={overviewDetailImage}
                sizes="(min-width: 1024px) 18vw, 30vw"
                className="absolute top-[8%] right-0 aspect-[7/10] w-[29%]"
                dir="down"
                delay={0.25}
                speed={22}
              />
              {/* Landscape inset: a porcelain border reads as a cut-out where it overlaps the portrait. */}
              <div className="absolute right-[5%] bottom-0 w-[50%] border-[0.5rem] border-porcelain bg-porcelain sm:border-[0.75rem]">
                <MosaicImage
                  image={overviewInteriorImage}
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="relative aspect-[4/3]"
                  dir="left"
                  delay={0.45}
                />
              </div>
              {/* Fine gold detailing: an architectural corner line to the left of the inset. */}
              <span
                aria-hidden="true"
                data-fx="frame"
                className="absolute bottom-[6%] left-[8%] h-[22%] w-[30%] border-b border-l border-gold/70"
              />
            </div>
            <figcaption
              data-fx="reveal"
              className="mt-6 flex items-center gap-3 text-[0.6875rem] tracking-[0.18em] text-fg-muted uppercase"
            >
              <span className="shrink-0 text-accent">Fig. 01–03</span>
              <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
              Architecture &amp; interiors
            </figcaption>
          </figure>

          {/* Introduction */}
          <div className="max-w-[34rem] lg:col-span-5 lg:pl-[clamp(0rem,2vw,2rem)]">
            <SectionIntro
              id={`${ID}-title`}
              label="Corporate overview"
              title={["A broader perspective.", "A lasting purpose."]}
              layout="stack"
            />
            <div
              data-fx="stagger"
              className="mt-8 space-y-5 text-body-lg text-fg-muted"
            >
              <p>{companyDescription}</p>
              <p>
                Meaningful growth begins with informed decisions, disciplined
                evaluation and a clear understanding of each business and its
                market.
              </p>
            </div>
            <div
              data-fx="reveal"
              data-fx-delay="0.2"
              className="mt-9 flex items-center gap-6"
            >
              <Button href={anchors.purpose} variant="text" arrow>
                Discover our company
              </Button>
              <span
                aria-hidden="true"
                data-fx="rule"
                className="h-px flex-1 bg-gold/40"
              />
            </div>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
