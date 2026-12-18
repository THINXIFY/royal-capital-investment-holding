import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { ManagedImage } from "@/data/images";
import {
  serviceDetailSectionIds,
  type ServiceDetail,
} from "@/data/service-details";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = serviceDetailSectionIds.overview;

/**
 * SP-02 — Service overview. 45 : 55 text / photograph with a stepped
 * cutout, a gold corner frame and an inset caption. The photograph swaps
 * sides between services (`imageSide`).
 */
export function ServiceOverview({
  detail,
  image,
  number,
  name,
}: {
  detail: ServiceDetail;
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
        <div
          className={cn(
            "grid gap-12 lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)]",
            left ? "lg:grid-cols-[55fr_45fr]" : "lg:grid-cols-[45fr_55fr]",
          )}
        >
          <div className={cn(left && "lg:order-last")}>
            <SectionIntro
              id={`${ID}-title`}
              label="Service overview"
              title={detail.overview.title}
              layout="stack"
            />
            <span
              aria-hidden="true"
              data-fx="rule"
              className="mt-7 block h-px w-16 bg-gold"
            />
            <div
              data-fx="stagger"
              className="mt-6 space-y-4 text-body-lg text-fg-muted"
            >
              {detail.overview.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[34rem]">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <figure className="relative">
            <span
              aria-hidden="true"
              data-fx="frame"
              className={cn(
                "absolute -bottom-4 hidden h-24 w-24 border-b border-gold/60 sm:block",
                left ? "-left-4 border-l" : "-right-4 border-r",
              )}
            />
            <div
              className="relative aspect-[4/3] lg:aspect-[7/5]"
              style={{
                clipPath: left
                  ? "polygon(0 0, 86% 0, 86% 10%, 100% 10%, 100% 100%, 0 100%)"
                  : "polygon(14% 0, 100% 0, 100% 100%, 0 100%, 0 10%, 14% 10%)",
              }}
            >
              <div
                data-fx="image"
                data-fx-dir={left ? "right" : "left"}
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
                      style={{ objectPosition: image.position }}
                      sizes="(min-width: 1024px) 42vw, 92vw"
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
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
