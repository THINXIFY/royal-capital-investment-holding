import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { strategyImages } from "@/data/images";
import { strategicPerspective, strategySectionIds } from "@/data/strategy";

const ID = strategySectionIds.perspective;

/**
 * ST-02 — Strategic perspective. Large editorial typography across ~55%
 * with an oversized quotation mark; an architectural photograph on the
 * right (mask reveal, parallax) with a geometric inset set into its lower
 * corner; three principles in a ruled strip.
 */
export function StrategicPerspective() {
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[55fr_45fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)]">
          <div className="relative">
            <span
              aria-hidden="true"
              data-fx="parallax"
              data-fx-speed="30"
              className="pointer-events-none absolute -top-16 -left-4 font-serif text-[14rem] leading-none text-gold/15 select-none md:text-[18rem]"
            >
              &ldquo;
            </span>
            <div className="relative">
              <div data-fx="reveal">
                <SectionLabel>{strategicPerspective.label}</SectionLabel>
              </div>
              <EditorialHeading
                id={`${ID}-title`}
                size="h2"
                data-fx="heading"
                className="mt-6 text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)]"
              >
                {strategicPerspective.title[0]}
                <br />
                <em>{strategicPerspective.title[1]}</em>
              </EditorialHeading>
              <span
                aria-hidden="true"
                data-fx="rule"
                className="mt-8 block h-px w-24 bg-gold"
              />
              <div
                data-fx="stagger"
                className="mt-7 max-w-[36rem] space-y-4 text-body-lg text-fg-muted"
              >
                {strategicPerspective.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div
              className="relative aspect-[10/13] lg:mr-10"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% 100%, 30% 100%, 30% 86%, 0 86%)",
              }}
            >
              <div
                data-fx="image"
                data-fx-dir="up"
                className="absolute inset-0 overflow-hidden bg-silver"
              >
                <div
                  data-fx="parallax"
                  data-fx-speed="24"
                  className="absolute inset-x-0 -inset-y-10"
                >
                  <div data-fx-zoom="" className="absolute inset-0">
                    <Image
                      src={strategyImages.perspective.src}
                      alt={strategyImages.perspective.alt}
                      fill
                      style={{
                        objectPosition: strategyImages.perspective.position,
                      }}
                      sizes="(min-width: 1024px) 34vw, 80vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
            {/* Geometric inset, framed in pearl, stepping out of the lower-right edge. */}
            <div className="absolute right-0 -bottom-6 w-[42%] outline-8 outline-pearl">
              <div className="relative aspect-square">
                <div
                  data-fx="image"
                  data-fx-dir="left"
                  data-fx-delay="0.25"
                  className="absolute inset-0 overflow-hidden bg-silver"
                >
                  <Image
                    src={strategyImages.perspectiveInset.src}
                    alt={strategyImages.perspectiveInset.alt}
                    fill
                    sizes="(min-width: 1024px) 14vw, 36vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <span
              aria-hidden="true"
              data-fx="frame"
              className="absolute -top-4 -left-4 hidden h-24 w-24 border-t border-l border-gold/60 sm:block"
            />
          </figure>
        </div>

        <ol
          data-fx="stagger"
          className="mt-16 grid border-y border-line md:mt-20 md:grid-cols-3 md:divide-x md:divide-line"
        >
          {strategicPerspective.principles.map((p) => (
            <li
              key={p.number}
              className="flex items-baseline gap-4 border-t border-line py-6 first:border-t-0 md:border-t-0 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-serif text-[1.5rem] leading-none text-accent italic tabular-nums">
                {p.number}
              </span>
              <h3 className="font-serif text-[1.375rem] leading-snug text-fg">
                {p.title}
              </h3>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
