import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { routes } from "@/config/navigation";
import { teamClosing, teamSectionIds } from "@/data/team";

import { TeamDirectory } from "./TeamDirectory";

/** TM-02 — Team directory (pearl): confirmed people grouped by department. */
export function TeamDirectorySection() {
  const ID = teamSectionIds.directory;
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <EditorialHeading id={`${ID}-title`} size="h2" data-fx="heading">
          Team <em>directory.</em>
        </EditorialHeading>
        <TeamDirectory />
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}

/**
 * TM-03 — Compact closing CTA (midnight navy, no photograph, ≈ 18rem
 * desktop).
 */
export function TeamClosing() {
  const ID = teamSectionIds.closing;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative bg-navy py-14 md:py-16"
    >
      <Container>
        <div
          data-fx="reveal"
          className="grid gap-8 border-t border-gold/40 pt-10 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)"
        >
          <div className="lg:col-span-7">
            <h2
              id={`${ID}-title`}
              className="font-serif text-[clamp(2.25rem,1.6rem+2.2vw,3.5rem)] leading-[1.05] text-white"
            >
              {teamClosing.title[0]}{" "}
              <em className="text-gold">{teamClosing.title[1]}</em>
            </h2>
            <p className="mt-4 max-w-[30rem] text-body-lg text-fg-muted">
              {teamClosing.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button href={routes.contact} arrow>
              {teamClosing.cta}
            </Button>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
