import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeSectionIds, purposePanels } from "@/data/home";
import { missionImage, visionImage } from "@/data/images";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.purpose;
const panels = [
  { ...purposePanels[0], image: visionImage, tone: "navy", background: "bg-navy" },
  { ...purposePanels[1], image: missionImage, tone: "light", background: "bg-white" },
] as const;

export function VisionMission() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      spacing="compact"
      aria-labelledby={`${ID}-title`}
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Our purpose"
          title={["Purpose with", "perspective."]}
          layout="center"
        />

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-7">
          {panels.map(({ id, label, heading, body, image, tone, background }) => (
            <article
              key={id}
              data-tone={tone}
              aria-labelledby={`${ID}-${id}`}
              className={`group relative overflow-hidden border border-gold/25 ${background}`}
            >
              <div data-fx="image" className="relative aspect-[3/2] overflow-hidden bg-silver">
                <div data-fx-zoom="" className="absolute inset-0">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1440px) 608px, (min-width: 640px) 46vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-(--ease-editorial) motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="relative px-6 py-7 md:p-9 lg:p-10">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-25 bg-gold group-hover:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--ease-editorial)"
                />
                <div data-fx="reveal" data-fx-delay={id === "mission" ? "0.12" : undefined}>
                  <SectionLabel>{label}</SectionLabel>
                  <h3 id={`${ID}-${id}`} className="mt-4 max-w-[22ch] font-serif text-h3 text-fg">
                    {heading}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-body text-fg-muted">{body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
