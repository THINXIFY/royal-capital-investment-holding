import Image from "next/image";

import { HeroMorphMedia } from "@/components/animation/HeroMorphMedia";
import { heroImage } from "@/data/images";

import { HeroAmbient, HeroFilmProgress } from "./HeroCardFx";
import { HeroParallax } from "./HeroParallax";
import { FRAME_GAP } from "./heroScrollConfig";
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
      {/* G — desktop card stage, beneath the film: ambient blur and the horizon. */}
      <div aria-hidden="true" className="hidden lg:block">
        <div
          data-hero-scroll="ambient"
          className="absolute inset-0 overflow-hidden opacity-0"
        >
          <HeroAmbient />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.9)_0%,rgb(6_7_11/0.72)_38%,rgb(6_7_11/0.35)_70%,rgb(6_7_11/0.5)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_50%,transparent_40%,rgb(6_7_11/0.7))]" />
        </div>
        {/* Placed by HeroScroll on the card's horizontal centre line. */}
        <div data-hero-scroll="horizon" className="absolute h-0">
          <span
            data-hero-scroll="horizon-glow"
            className="absolute top-0 left-[var(--hz-c)] h-[34rem] w-[64rem] -translate-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(212_191_134/0.16),rgb(161_138_80/0.06)_55%,transparent)] opacity-0"
          />
          <span
            data-hero-scroll="horizon-line"
            className="absolute inset-x-0 top-0 h-px origin-[var(--hz-c)_50%] scale-x-0 bg-[linear-gradient(90deg,transparent_0,rgb(212_191_134/0.9)_72px,rgb(212_191_134)_50%,rgb(212_191_134/0.5)_100%)] shadow-[0_0_12px_rgb(212_191_134/0.6)]"
          />
        </div>
      </div>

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
                  {/* Scroll counter-zoom (HeroScroll), separate from the entrance settle. */}
                  <div data-hero-scroll="film" className="absolute inset-0">
                    {/* md+: the film is wider than the hero so its centre (the
                        executives walking in) sits right of the headline;
                        HeroScroll pans it back to centre inside the card. */}
                    <div
                      data-hero-scroll="pan"
                      className="absolute inset-y-0 left-0 w-full md:w-[124%]"
                    >
                      <Image
                        src={heroImage.src}
                        alt={heroImage.alt}
                        fill
                        priority
                        sizes="(min-width: 768px) 124vw, 100vw"
                        className="object-cover object-[50%_45%]"
                      />
                      <HeroVideo />
                    </div>
                  </div>
                </div>
              </div>
              {/* Entrance: the film opens from the centre like double doors;
                  a gold light rides each edge and warm light blooms through. */}
              <div aria-hidden="true" className="absolute inset-0">
                <span
                  data-hero-door="light"
                  className="absolute inset-0 bg-[radial-gradient(42%_60%_at_50%_45%,rgb(255_232_184/0.42),rgb(212_191_134/0.12)_55%,transparent_80%)] opacity-0 md:bg-[radial-gradient(32%_60%_at_62%_45%,rgb(255_232_184/0.42),rgb(212_191_134/0.12)_55%,transparent_80%)]"
                />
                <span
                  data-hero-door="edge"
                  className="absolute inset-y-0 right-1/2 w-1/2 opacity-0 md:right-[38%] md:w-[62%]"
                >
                  <span className="absolute inset-y-0 right-0 w-px bg-[rgb(232_214_166)] shadow-[0_0_18px_3px_rgb(212_191_134/0.55)]" />
                </span>
                <span
                  data-hero-door="edge"
                  className="absolute inset-y-0 left-1/2 w-1/2 opacity-0 md:left-[62%] md:w-[38%]"
                >
                  <span className="absolute inset-y-0 left-0 w-px bg-[rgb(232_214_166)] shadow-[0_0_18px_3px_rgb(212_191_134/0.55)]" />
                </span>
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
          {/* Caption: film progress below the card. */}
          <div
            data-hero-scroll="caption"
            className="absolute top-full right-0 left-0 mt-3 flex items-center gap-4 opacity-0"
          >
            <span className="relative h-px flex-1 bg-white/12">
              <HeroFilmProgress />
            </span>
            <span className="font-serif text-[0.8125rem] text-gold italic">
              Beyond the horizon
            </span>
          </div>
          {/* A soft light passes across the finished card once. */}
          <div
            className="absolute overflow-hidden"
            style={{ inset: FRAME_GAP }}
          >
            <span
              data-hero-scroll="sheen"
              className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-[linear-gradient(90deg,transparent,rgb(255_244_214/0.22),transparent)] opacity-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
