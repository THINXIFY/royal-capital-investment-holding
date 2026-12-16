import Image from "next/image";

import { HeroMorphMedia } from "@/components/animation/HeroMorphMedia";
import { heroImage } from "@/data/images";

import { HeroParallax } from "./HeroParallax";
import { HeroParticles } from "./HeroParticles";
import { HeroSpotlight } from "./HeroSpotlight";
import { HeroVideo } from "./HeroVideo";

/** Gold frame sides, drawn one after another as the photo settles into its card. */
const frameSides = [
  "top-0 left-0 h-px w-full origin-left",
  "top-0 right-0 h-full w-px origin-top",
  "right-0 bottom-0 h-px w-full origin-right",
  "bottom-0 left-0 h-full w-px origin-bottom",
] as const;

/**
 * Cinematic film plate for the homepage hero (decorative layers are
 * aria-hidden).
 *
 *  A obsidian base (section background)
 *  B full-bleed film over its first frame (HeroVideo); mask reveal + slow settle on load,
 *    pointer depth and scroll drift via HeroParallax (data-hero-scroll="depth").
 *    On desktop the plate shrinks into a framed card while the hero
 *    holds (HeroScroll), and it morphs into the /investments hero when the
 *    "Explore investments" CTA is followed (HeroMorphMedia).
 *  C directional grade: obsidian → midnight navy from the left (headline
 *    field), a navy veil over the photo, header and bottom fades
 *  D drifting gold/silver particles (HeroParticles), fading in after the plate
 *  E fine grain
 *  F cursor spotlight (fine pointers) and the card's gold frame (desktop)
 *
 * On small screens the photograph occupies a top band and the grade runs
 * bottom-up, so the subject stays visible above a solid field for the copy.
 */
export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <HeroMorphMedia>
        <div className="absolute inset-0 overflow-hidden">
          <HeroParallax>
            {/* B — oversized by a margin so pointer/scroll drift never shows an edge. */}
            <div
              data-parallax="-8"
              className="absolute -inset-x-4 -top-4 h-[31rem] md:h-auto md:-bottom-24"
            >
              <div
                data-hero-anim="photo"
                className="absolute inset-0 overflow-hidden"
              >
                <div data-hero-anim="photo-zoom" className="absolute inset-0">
                  <Image
                    src={heroImage.src}
                    alt={heroImage.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[70%_50%]"
                  />
                  <HeroVideo />
                </div>
              </div>
            </div>
          </HeroParallax>
        </div>
      </HeroMorphMedia>

      <div aria-hidden="true">
        {/* C — mobile: photograph above, solid field below for the copy. */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_7_11/0.4)_0%,rgb(6_7_11/0.1)_17%,rgb(6_7_11/0.62)_29%,rgb(6_7_11/0.94)_40%,rgb(6_7_11)_50%)] md:hidden" />
        {/* C — md+: left-to-right grade; the subject reads clearly from ~55%. */}
        <div
          data-hero-scroll="grade"
          className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(6_7_11/0.92)_0%,rgb(6_7_11/0.84)_24%,rgb(7_15_30/0.66)_40%,rgb(9_27_51/0.14)_58%,transparent_76%)] md:block"
        />
        <div
          data-hero-scroll="grade"
          className="absolute inset-0 hidden bg-[radial-gradient(70%_90%_at_12%_55%,rgb(9_27_51/0.55)_0%,transparent_70%)] md:block"
        />
        <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-obsidian/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/5 bg-linear-to-b from-transparent to-obsidian/90" />

        {/* D */}
        <div data-hero-anim="art" className="absolute inset-0">
          <HeroParticles />
        </div>

        {/* E */}
        <div className="hero-grain absolute inset-0" />

        {/* F */}
        <HeroSpotlight />
        {/* Card frame: placed by HeroScroll just outside the card's final rect. */}
        <div
          data-hero-scroll="frames"
          className="absolute hidden opacity-0 lg:block"
        >
          {frameSides.map((side) => (
            <span
              key={side}
              data-hero-scroll="frame"
              className={`absolute bg-gold/60 ${side}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
