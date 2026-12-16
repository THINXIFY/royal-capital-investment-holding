/**
 * Homepage hero → /investments shared-element morph (React <ViewTransition>,
 * see components/animation/HeroMorphMedia.tsx). The transition type is set on
 * the hero CTA's <Link transitionTypes>, so no other navigation morphs.
 */
export const HERO_MORPH_TYPE = "hero-morph";

/**
 * Set when the hero CTA is clicked; the destination hero checks it so it
 * skips its own photo mask intro (the morph is already bringing the photo
 * in). Time-boxed rather than cleared on read, so Strict Mode's repeated
 * effects see the same answer.
 */
let morphAt = 0;

export function markHeroMorph() {
  morphAt = performance.now();
}

export function arrivedByHeroMorph(): boolean {
  return morphAt > 0 && performance.now() - morphAt < 2500;
}
