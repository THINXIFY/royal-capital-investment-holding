import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ManagedImage } from "@/data/images";
import {
  sectorDetailSectionIds,
  type SectorDetail,
} from "@/data/sector-details";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = sectorDetailSectionIds.overview;

/**
 * SD-02 — Sector perspective. A three-part editorial spread: a narrow
 * portrait photograph (stepped cutout, inset caption) set lower than the
 * text, the heading and two paragraphs at the centre, and an "In this
 * sector" index of the four areas of interest (in-page links). The
 * photograph swaps sides between sectors (`imageSide`).
 */
export function SectorOverview({
  detail,
  image,
  number,
  name,
}: {
  detail: SectorDetail;
  image: ManagedImage;
  number: string;
  name: string;
}) {
  const left = detail.imageSide === "left";
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-(--grid-gap)">
          {/* Photograph. */}
          <figure
            className={cn(
              "relative md:col-span-5 md:row-span-2 lg:col-span-4 lg:row-span-1 lg:mt-24",
              left ? "md:col-start-1" : "md:col-start-8 lg:col-start-9",
            )}
          >
            <span
              aria-hidden="true"
              data-fx="frame"
              className={cn(
                "absolute -top-4 hidden h-24 w-24 border-t border-gold/60 sm:block",
                left ? "-left-4 border-l" : "-right-4 border-r",
              )}
            />
            <div
              className="relative aspect-[4/5] md:aspect-[3/4]"
              style={{
                clipPath: left
                  ? "polygon(0 0, 100% 0, 100% 100%, 16% 100%, 16% 92%, 0 92%)"
                  : "polygon(0 0, 100% 0, 100% 92%, 84% 92%, 84% 100%, 0 100%)",
              }}
            >
              <div
                data-fx="image"
                data-fx-dir="up"
                className="absolute inset-0 overflow-hidden bg-silver"
              >
                <div
                  data-fx="parallax"
                  data-fx-speed="18"
                  className="absolute inset-x-0 -inset-y-8"
                >
                  <div data-fx-zoom="" className="absolute inset-0">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      quality={88}
                      sizes="(min-width: 1024px) 26rem, (min-width: 768px) 40vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            <figcaption
              className={cn(
                "absolute bottom-0 flex items-center gap-2.5 bg-pearl pt-2.5 text-micro tracking-micro font-medium text-fg uppercase",
                left ? "right-0 pl-4" : "left-0 pr-4",
              )}
            >
              <span className="font-serif text-[0.875rem] tracking-normal text-accent normal-case italic tabular-nums">
                {number}
              </span>
              {name}
            </figcaption>
          </figure>

          {/* Text. */}
          <div
            className={cn(
              "md:col-span-7 md:row-start-1 lg:col-span-5",
              left
                ? "md:col-start-6 lg:col-start-5"
                : "md:col-start-1 lg:col-start-4",
            )}
          >
            <SectionIntro
              id={`${ID}-title`}
              label="Sector perspective"
              title={detail.overview.title}
              layout="stack"
            />
            <div
              data-fx="stagger"
              className="mt-7 space-y-4 text-body-lg text-fg-muted"
            >
              {detail.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          {/* In this sector: index of the areas of interest. */}
          <nav
            aria-label={`${name}: areas of focus`}
            className={cn(
              "md:col-span-7 md:row-start-2 lg:col-span-3 lg:row-start-1 lg:mt-24",
              left
                ? "md:col-start-6 lg:col-start-10"
                : "md:col-start-1 lg:col-start-1",
            )}
          >
            <p className="text-micro tracking-micro font-medium text-accent uppercase">
              In this sector
            </p>
            <ol data-fx="stagger" className="mt-4 border-b border-line">
              {detail.focus.map((f, i) => (
                <li key={f.title} className="border-t border-line">
                  <a
                    href={`#${sectorDetailSectionIds.focus}`}
                    className="group/idx flex min-h-12 items-baseline gap-3 py-3 font-serif text-[1.0625rem] leading-snug text-fg transition-colors hover:text-accent"
                  >
                    <span className="text-[0.8125rem] text-accent italic tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
