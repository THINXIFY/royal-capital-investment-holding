import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutPurpose, aboutSectionIds } from "@/data/about";
import { aboutImages, type ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";

const ID = aboutSectionIds.purpose;

type Panel = (typeof aboutPurpose)["vision"] | (typeof aboutPurpose)["mission"];

/**
 * One horizontal band: a content surface and a photograph side by side.
 * Vision: navy content left, photo right. Mission: photo left, pearl content
 * right. The photograph carries a subtle inset corner (a porcelain square in
 * its outer corner) and reveals from the band's seam outward.
 */
function Band({
  panel,
  image,
  reverse,
  tone,
}: {
  panel: Panel;
  image: ManagedImage;
  reverse?: boolean;
  tone: "navy" | "pearl";
}) {
  return (
    <article
      data-tone={tone}
      className={cn(
        "grid lg:grid-cols-12",
        // The two bands step in opposite directions so they read as one connected form.
        reverse ? "lg:ml-[6%]" : "lg:mr-[6%]",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden px-7 py-10 sm:px-10 md:py-12 lg:col-span-7 lg:px-12 lg:py-14",
          tone === "navy" ? "bg-navy" : "bg-pearl",
          reverse && "lg:order-last",
        )}
      >
        <span
          aria-hidden="true"
          data-fx="parallax"
          data-fx-speed="16"
          data-numeral={panel.numeral}
          className={cn(
            "pointer-events-none absolute -bottom-14 font-serif text-[11rem] leading-none italic select-none before:content-[attr(data-numeral)] md:text-[15rem]",
            reverse ? "left-6" : "right-6",
            tone === "navy" ? "text-white/[0.06]" : "text-navy/[0.06]",
          )}
        />
        <div data-fx="reveal" className="relative max-w-[34rem]">
          <p className="flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase">
            <span className="font-serif text-[1.125rem] tracking-normal normal-case italic">
              {panel.numeral}
            </span>
            <span
              aria-hidden="true"
              data-fx="rule"
              className={cn(
                "h-px w-14",
                tone === "navy" ? "bg-gold/70" : "bg-gold-deep/60",
              )}
            />
            {panel.label}
          </p>
          <h3 className="mt-6 font-serif text-[clamp(1.75rem,1.35rem+1.4vw,2.625rem)] leading-[1.1] text-fg">
            {panel.heading}
          </h3>
          <p className="mt-5 text-body-lg text-fg-muted">{panel.body}</p>
        </div>
      </div>

      <figure className="relative min-h-[15rem] sm:min-h-[19rem] lg:col-span-5">
        <div
          data-fx="image"
          data-fx-dir={reverse ? "right" : "left"}
          className="absolute inset-0 overflow-hidden bg-silver"
        >
          <div
            data-fx="parallax"
            data-fx-speed="20"
            className="absolute inset-x-0 -inset-y-8"
          >
            <div data-fx-zoom="" className="absolute inset-0">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        {/* Inset corner on the outer edge. */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute size-10 bg-porcelain md:size-12",
            reverse ? "bottom-0 left-0" : "top-0 right-0",
          )}
        />
      </figure>
    </article>
  );
}

/** AB-03 — Vision & mission as two connected, offset horizontal bands. */
export function PurposeBands() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={aboutPurpose.label}
          title={aboutPurpose.title}
        />
        <div className="mt-12 md:mt-14">
          <Band
            panel={aboutPurpose.vision}
            image={aboutImages.vision}
            tone="navy"
          />
          <Band
            panel={aboutPurpose.mission}
            image={aboutImages.mission}
            tone="pearl"
            reverse
          />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
