import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { anchors, isRouteAvailable, routes } from "@/config/navigation";
import { aboutSectionIds, businessPerspective } from "@/data/about";
import { aboutImages } from "@/data/images";

import { SectorGallery } from "../home/SectorGallery";
import { SectionIntro } from "../home/SectionIntro";

const ID = aboutSectionIds.perspective;

/** Investments link: the dedicated page once built, the homepage anchor until then. */
const investmentsHref = isRouteAvailable(routes.investments)
  ? routes.investments
  : anchors.investments;

/**
 * AB-06 — Our business perspective. Intro column (~28%) beside a gallery of
 * large portrait cards (~72%, bleeding to the viewport's right edge): two
 * complete cards and part of the next. Each card has a selectively rounded
 * corner and an integrated porcelain caption cutout. Desktop (fine pointer,
 * motion allowed): the section pins and vertical scrolling moves through
 * every card before the page continues. Touch / reduced motion: drag, swipe
 * and arrows. No auto-advance.
 */
export function BusinessPerspective() {
  const cards = businessPerspective.cards;
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-x-clip"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[28fr_72fr] lg:gap-[clamp(2rem,4vw,4rem)]">
          <div className="lg:pt-6">
            <SectionIntro
              id={`${ID}-title`}
              label={businessPerspective.label}
              title={businessPerspective.title}
              description={businessPerspective.description}
              layout="stack"
            />
            <div data-fx="reveal" data-fx-delay="0.2" className="mt-9">
              <Button href={investmentsHref} variant="text" arrow>
                Explore our sectors
              </Button>
            </div>
          </div>

          <div data-fx="reveal" className="min-w-0">
            <SectorGallery
              count={cards.length}
              label="Business perspectives, horizontally scrollable"
              itemLabel="perspectives"
              pinAlign="gallery"
              pinBleed={false}
              tone="light"
              bleedClassName="mr-[calc(-1*max((100vw-var(--container-default))/2,var(--gutter)))]"
            >
              {cards.map((card, i) => {
                const image = aboutImages.perspective[i];
                return (
                  <li
                    key={card.number}
                    className="w-[78vw] shrink-0 snap-start sm:w-[42vw] lg:w-[min(27vw,23rem,calc((100svh-var(--header-h)-14rem)*0.77))]"
                  >
                    <article className="group/card relative">
                      <div className="relative aspect-[10/13] overflow-hidden rounded-tr-[2.5rem] bg-navy">
                        {image ? (
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            draggable={false}
                            sizes="(min-width: 1024px) 23rem, (min-width: 640px) 42vw, 78vw"
                            className="object-cover transition-transform duration-[1200ms] ease-(--ease-editorial) group-hover/card:scale-[1.04]"
                          />
                        ) : null}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 bg-linear-to-t from-obsidian/35 via-transparent to-transparent"
                        />
                      </div>
                      {/* Caption cutout: a porcelain panel cut into the image's lower edge. */}
                      <div className="relative z-10 -mt-16 mr-[16%] bg-porcelain pt-5 pr-6">
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-0 h-px w-10 bg-gold transition-[width] duration-500 ease-(--ease-editorial) group-hover/card:w-20"
                        />
                        <p className="font-serif text-[0.875rem] text-accent italic tabular-nums">
                          {card.number}
                        </p>
                        <h3 className="mt-2 font-serif text-[1.3125rem] leading-[1.2] text-fg md:text-[1.5rem]">
                          {card.title}
                        </h3>
                        <p className="mt-2.5 text-small text-fg-muted">
                          {card.body}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </SectorGallery>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
