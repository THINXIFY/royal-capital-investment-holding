import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { investmentsImages } from "@/data/images";
import {
  internationalPerspective,
  investmentsSectionIds,
} from "@/data/investments";

import { SectionIntro } from "../home/SectionIntro";

const ID = investmentsSectionIds.international;

/**
 * IS-06 — Beyond individual markets. A panoramic photograph across ~68% of
 * the composition; a navy editorial panel overlaps its right edge with a
 * stepped architectural cutout in its upper-left corner. Three supporting
 * perspectives follow as one ruled editorial strip. The photograph is
 * illustrative and implies no offices, investments or operations.
 */
export function InternationalPerspective() {
  const p = internationalPerspective;
  const img = investmentsImages.international;
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid lg:grid-cols-12">
          <figure className="relative lg:col-span-8 lg:col-start-1 lg:row-start-1">
            <div className="relative aspect-[16/10] sm:aspect-[2/1] lg:aspect-auto lg:h-[clamp(24rem,36vw,30rem)]">
              <div
                data-fx="image"
                data-fx-dir="right"
                className="absolute inset-0 overflow-hidden rounded-tl-[3rem] bg-silver"
              >
                <div
                  data-fx="parallax"
                  data-fx-speed="30"
                  className="absolute inset-x-0 -inset-y-12"
                >
                  <div data-fx-zoom="" className="absolute inset-0">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 66vw, 100vw"
                      quality={88}
                      className="object-cover object-[40%_50%]"
                    />
                  </div>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 hidden items-center gap-3 lg:flex text-[0.75rem] text-fg-muted">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {p.caption}
            </figcaption>
          </figure>

          {/* Navy panel: overlaps the photograph; stepped cutout top-left. */}
          <div
            data-tone="navy"
            data-fx="reveal"
            data-fx-delay="0.2"
            className="relative z-10 -mt-14 ml-6 bg-navy px-7 pt-12 pb-10 [clip-path:polygon(2.5rem_0,100%_0,100%_100%,0_100%,0_2.5rem,2.5rem_2.5rem)] sm:ml-[18%] sm:px-10 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-16 lg:mb-10 lg:ml-0 lg:self-start lg:px-11 lg:pt-14 lg:pb-12"
          >
            <span
              aria-hidden="true"
              className="absolute top-[2.5rem] left-[2.5rem] h-10 w-10 border-t border-l border-gold/60"
            />
            <SectionIntro
              id={`${ID}-title`}
              label={p.label}
              title={p.title}
              layout="stack"
            />
            <div className="mt-6 space-y-4 text-body text-fg-muted">
              {p.paragraphs.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
          </div>
          {/* Below lg the panel overlaps the photograph's lower edge, so the caption follows it. */}
          <p className="mt-4 ml-6 flex items-center gap-3 text-[0.75rem] text-fg-muted sm:ml-[18%] lg:hidden">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            {p.caption}
          </p>
        </div>

        <ol
          data-fx="stagger"
          className="mt-12 grid border-y border-line md:mt-14 md:grid-cols-3 md:divide-x md:divide-line"
        >
          {p.points.map((pt) => (
            <li
              key={pt.number}
              className="border-t border-line py-6 first:border-t-0 md:border-t-0 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <p className="flex items-baseline gap-3">
                <span className="font-serif text-[0.9375rem] text-accent italic tabular-nums">
                  {pt.number}
                </span>
                <span className="font-serif text-[1.25rem] leading-snug text-fg">
                  {pt.title}
                </span>
              </p>
              <p className="mt-2 text-small text-fg-muted">{pt.body}</p>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
