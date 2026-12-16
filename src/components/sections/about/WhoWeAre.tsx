import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutSectionIds, identity } from "@/data/about";
import { aboutImages, type ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = aboutSectionIds.identity;

/**
 * Masked photograph. A static architectural cutout (clip-path polygon) sits
 * on the outer wrapper; the GSAP mask wipe runs on the inner frame, since it
 * owns that element's inline clip-path.
 */
function MosaicImage({
  image,
  sizes,
  dir,
  delay,
  cutout,
  className,
}: {
  image: ManagedImage;
  sizes: string;
  dir: "up" | "down" | "left" | "right";
  delay: string;
  cutout?: string;
  className?: string;
}) {
  return (
    <figure
      className={cn("relative", className)}
      style={cutout ? { clipPath: cutout } : undefined}
    >
      <div
        data-fx="image"
        data-fx-dir={dir}
        data-fx-delay={delay}
        className="absolute inset-0 overflow-hidden bg-silver"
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
    </figure>
  );
}

/**
 * AB-02 — Who we are. Asymmetric 45:55 composition: introduction and three
 * focus areas on the left; on the right a three-image mosaic (one dominant
 * vertical with a stepped corner cutout, two smaller offset frames). Images
 * reveal in sequence from different directions.
 */
export function WhoWeAre() {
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
              label={identity.label}
              title={identity.title}
              layout="stack"
            />
            <div
              data-fx="stagger"
              className="mt-7 space-y-4 text-body text-fg-muted"
            >
              {identity.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[34rem]">
                  {p}
                </p>
              ))}
            </div>

            <ol data-fx="stagger" className="mt-10 border-b border-line">
              {identity.focus.map((f) => (
                <li
                  key={f.number}
                  className="grid grid-cols-[2.75rem_1fr] gap-x-3 border-t border-line py-5"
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
          </div>

          {/* Mosaic: dominant vertical left; two complementary frames right, offset. */}
          {/* The tower takes its height from the two right-hand frames, so no aspect ratio widens its track. */}
          <div className="relative grid min-w-0 grid-cols-[1.15fr_1fr] gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              data-fx="frame"
              className="absolute -top-4 -left-4 hidden h-28 w-28 border-t border-l border-gold/60 sm:block"
            />
            <MosaicImage
              image={aboutImages.identityTower}
              sizes="(min-width: 1024px) 30vw, 55vw"
              dir="up"
              delay="0"
              cutout="polygon(0 0, 100% 0, 100% 100%, 18% 100%, 18% 92%, 0 92%)"
              className="row-span-2 min-h-[22rem]"
            />
            <MosaicImage
              image={aboutImages.identityGlass}
              sizes="(min-width: 1024px) 24vw, 45vw"
              dir="left"
              delay="0.15"
              className="mt-10 aspect-[4/3] sm:mt-16"
            />
            <MosaicImage
              image={aboutImages.identityInterior}
              sizes="(min-width: 1024px) 24vw, 45vw"
              dir="down"
              delay="0.3"
              cutout="polygon(0 0, 78% 0, 78% 10%, 100% 10%, 100% 100%, 0 100%)"
              className="aspect-[4/5]"
            />
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
