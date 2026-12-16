import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { investmentsImages, type ManagedImage } from "@/data/images";
import {
  investmentPerspective,
  investmentsSectionIds,
} from "@/data/investments";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = investmentsSectionIds.perspective;

/**
 * Captioned mosaic frame. The GSAP mask runs on the inner frame (it owns its
 * clip-path); an optional static cutout sits on a middle wrapper; the
 * caption tab is cut into the lower-left corner in the section's pearl.
 */
function Frame({
  image,
  caption,
  index,
  sizes,
  dir,
  delay,
  cutout,
  speed,
  className,
}: {
  image: ManagedImage;
  caption: string;
  index: string;
  sizes: string;
  dir: "up" | "down" | "left" | "right";
  delay: string;
  cutout?: string;
  speed?: string;
  className?: string;
}) {
  return (
    <figure className={cn("relative", className)}>
      <div
        className="absolute inset-0"
        style={cutout ? { clipPath: cutout } : undefined}
      >
        <div
          data-fx="image"
          data-fx-dir={dir}
          data-fx-delay={delay}
          className="absolute inset-0 overflow-hidden bg-silver"
        >
          <div
            data-fx="parallax"
            data-fx-speed={speed ?? "14"}
            className="absolute inset-x-0 -inset-y-6"
          >
            <div data-fx-zoom="" className="absolute inset-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                quality={88}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      <figcaption className="absolute bottom-0 left-0 flex items-center gap-2.5 bg-pearl pt-2.5 pr-4 text-micro tracking-micro font-medium text-fg uppercase">
        <span className="font-serif text-[0.875rem] tracking-normal text-accent normal-case italic">
          {index}
        </span>
        {caption}
      </figcaption>
    </figure>
  );
}

/**
 * IS-02 — Investment perspective. 45 : 55 editorial composition: the
 * introduction on the left, a three-photograph mosaic on the right (a
 * dominant architectural vertical with a notched corner, an industrial
 * and an infrastructure frame stacked and offset). The three focus areas
 * run beneath as one ruled editorial strip.
 */
export function InvestmentPerspective() {
  const c = investmentPerspective.captions;
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[45fr_55fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)]">
          <div>
            <SectionIntro
              id={`${ID}-title`}
              label={investmentPerspective.label}
              title={investmentPerspective.title}
              layout="stack"
            />
            <div
              data-fx="stagger"
              className="mt-7 space-y-4 text-body text-fg-muted"
            >
              {investmentPerspective.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[34rem]">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="relative grid min-w-0 grid-cols-[1fr_1.25fr] gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              data-fx="frame"
              className="absolute -right-4 -bottom-4 hidden h-28 w-28 border-r border-b border-gold/60 sm:block"
            />
            <div className="grid content-start gap-3 pt-10 sm:gap-4 sm:pt-20">
              <Frame
                image={investmentsImages.mosaicIndustry}
                caption={c.industry}
                index="02"
                sizes="(min-width: 1024px) 22vw, 42vw"
                dir="right"
                delay="0.15"
                className="aspect-[4/3]"
              />
              <Frame
                image={investmentsImages.mosaicInfrastructure}
                caption={c.infrastructure}
                index="03"
                sizes="(min-width: 1024px) 22vw, 42vw"
                dir="down"
                delay="0.3"
                className="aspect-[4/5]"
              />
            </div>
            <Frame
              image={investmentsImages.mosaicArchitecture}
              caption={c.architecture}
              index="01"
              sizes="(min-width: 1024px) 28vw, 55vw"
              dir="up"
              delay="0"
              speed="22"
              cutout="polygon(16% 0, 100% 0, 100% 100%, 0 100%, 0 9%, 16% 9%)"
              className="min-h-[24rem]"
            />
          </div>
        </div>

        <ol
          data-fx="stagger"
          className="mt-14 grid border-y border-line md:mt-20 md:grid-cols-3 md:divide-x md:divide-line"
        >
          {investmentPerspective.focus.map((f) => (
            <li
              key={f.number}
              className="grid grid-cols-[2.75rem_1fr] gap-x-3 border-t border-line py-6 first:border-t-0 md:border-t-0 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <span className="pt-0.5 font-serif text-[0.9375rem] text-accent italic tabular-nums">
                {f.number}
              </span>
              <div>
                <h3 className="font-serif text-[1.1875rem] leading-snug text-fg">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-small text-fg-muted">{f.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
