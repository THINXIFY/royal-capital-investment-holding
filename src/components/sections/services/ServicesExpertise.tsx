import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { servicesPageImages as img, type ManagedImage } from "@/data/images";
import { expertise, servicesSectionIds } from "@/data/services-page";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = servicesSectionIds.expertise;

function Masked({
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
      className={cn("absolute", className)}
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
 * SV-02 — Our expertise. Two-image composition on the left: a dominant
 * portrait (professional reviewing a document) with a stepped cutout,
 * overlapped by a pearl-framed landscape inset (meeting table), plus a
 * vertical gold annotation. Introduction on the right; the three
 * expertise pillars run beneath as a ruled three-column strip.
 */
export function ServicesExpertise() {
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-[55fr_45fr] lg:items-center lg:gap-[clamp(2.5rem,5vw,5rem)]">
          {/* Mosaic (absolute composition inside a fixed-ratio frame). */}
          <div className="relative aspect-[6/5] min-w-0 sm:aspect-[7/5] lg:aspect-[6/5]">
            <Masked
              image={img.expertiseMain}
              sizes="(min-width: 1024px) 26vw, 50vw"
              dir="up"
              delay="0"
              cutout="polygon(0 0, 100% 0, 100% 88%, 84% 88%, 84% 100%, 0 100%)"
              className="inset-y-0 left-[8%] w-[48%]"
            />
            <Masked
              image={img.expertiseInset}
              sizes="(min-width: 1024px) 24vw, 50vw"
              dir="left"
              delay="0.2"
              className="right-0 bottom-[12%] aspect-[9/7] w-[54%] outline-8 outline-pearl"
            />
            <span
              aria-hidden="true"
              data-fx="frame"
              className="absolute -bottom-3 left-[4%] h-24 w-24 border-b border-l border-gold/60"
            />
            {/* Gold editorial annotation. */}
            {/* Rotation on the outer element; the GSAP reveal owns the inner one. */}
            <p
              aria-hidden="true"
              className="absolute bottom-[14%] left-3 origin-bottom-left -rotate-90 text-micro tracking-micro whitespace-nowrap text-accent uppercase"
            >
              <span data-fx="reveal" className="flex items-center gap-3">
                <span className="h-px w-8 bg-gold" />
                {expertise.annotation}
              </span>
            </p>
          </div>

          <div>
            <SectionIntro
              id={`${ID}-title`}
              label={expertise.label}
              title={expertise.title}
              layout="stack"
            />
            <div
              data-fx="stagger"
              className="mt-7 space-y-4 text-body-lg text-fg-muted"
            >
              {expertise.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="max-w-[32rem]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <ol
          data-fx="stagger"
          className="mt-14 grid border-y border-line md:mt-20 md:grid-cols-3 md:divide-x md:divide-line"
        >
          {expertise.pillars.map((p) => (
            <li
              key={p.number}
              className="flex items-baseline gap-4 border-t border-line py-6 first:border-t-0 md:border-t-0 md:px-7 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-serif text-[1.75rem] leading-none text-accent italic tabular-nums">
                {p.number}
              </span>
              <div>
                <h3 className="font-serif text-[1.375rem] leading-snug text-fg">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-small text-fg-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
