import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutSectionIds, character } from "@/data/about";
import { aboutImages } from "@/data/images";

import { SectionIntro } from "../home/SectionIntro";
import { CharacterPrinciples } from "./CharacterPrinciples";

const ID = aboutSectionIds.character;

/**
 * AB-04 — What defines us. Immersive midnight-navy band: the selected
 * principle's architectural photograph fills the section beneath a deep
 * overlay; heading and introduction above four principle selectors.
 */
export function WhatDefinesUs() {
  return (
    <Section
      id={ID}
      tone="navy"
      aria-labelledby={`${ID}-title`}
      className="isolate overflow-hidden"
    >
      {/* Container is not positioned: the photographic background spans the whole section. */}
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={character.label}
          title={character.title}
          description={character.description}
        />
        <CharacterPrinciples images={aboutImages.principles} />
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
