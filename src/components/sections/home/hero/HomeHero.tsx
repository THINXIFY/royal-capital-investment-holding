import { Container } from "@/components/ui/Container";
import { company } from "@/config/company";

import { HeroActions } from "./HeroActions";
import { HeroBackground } from "./HeroBackground";
import { HeroEntrance } from "./HeroEntrance";
import { HeroScroll } from "./HeroScroll";
import { HeroVideoToggle } from "./HeroVideo";

const HERO_ID = "home-hero";

const eyebrow = ["Perspective", "Purpose", "Performance"] as const;
const positioning = [
  "Diversified investments",
  "Strategic expertise",
  "Long-term perspective",
] as const;
const headline = [
  { text: "Investing beyond", className: "" },
  { text: "the horizon.", className: "text-gold italic" },
] as const;

/**
 * Homepage hero. Server Component; the entrance sequence, pointer depth,
 * film, spotlight, magnetic CTAs and scroll choreography run on the
 * client.
 *
 * A full-bleed film (client-supplied) plays right and dissolves into the
 * obsidian/navy field on the left, where the headline reads. Height: from lg
 * it fills the viewport between 640px and 784px (≈ 784 at 1440×900, the full
 * 768 on a 1366×768 laptop); on small screens the photograph shows above the
 * copy and the height follows the content.
 */
export function HomeHero() {
  return (
    <section
      id={HERO_ID}
      data-tone="dark"
      aria-labelledby="home-hero-title"
      className="relative isolate flex flex-col overflow-hidden bg-obsidian lg:min-h-[clamp(40rem,100svh,49rem)]"
    >
      <HeroBackground />

      <Container className="flex flex-1 flex-col pt-(--header-h)">
        {/* Mobile: the photograph occupies the first ~16rem; the copy follows on the solid field. */}
        <div className="flex flex-1 items-center pt-[clamp(11rem,52vw,17rem)] md:pt-28 lg:pt-6 lg:pb-[clamp(2.5rem,7vh,5rem)]">
          <div
            data-hero-scroll="content"
            className="relative w-full max-w-[50rem] lg:max-w-[min(46vw,41rem)]"
          >
            <p className="flex items-center gap-4 md:gap-5">
              <span
                aria-hidden="true"
                data-hero-anim="rule"
                className="h-px w-7 shrink-0 origin-left bg-gold md:w-12"
              />
              <span
                data-hero-anim="eyebrow"
                className="font-sans text-[0.625rem] font-medium tracking-[0.22em] text-pearl/85 uppercase md:text-[0.6875rem] md:tracking-[0.3em]"
              >
                {eyebrow.map((word, i) => (
                  <span key={word}>
                    {i > 0 ? " " : null}
                    {word}
                    <span className="text-gold">.</span>
                  </span>
                ))}
              </span>
            </p>

            {/* Each line rises inside its own mask (independent line reveals). */}
            <h1
              id="home-hero-title"
              className="mt-6 font-serif text-hero font-normal text-pearl md:mt-8 lg:text-[clamp(3.5rem,4.6vw,5.375rem)]"
            >
              {headline.map((line, i) => (
                <span
                  key={line.text}
                  data-hero-scroll="line"
                  className="-mb-[0.1em] block overflow-hidden pb-[0.1em]"
                >
                  <span
                    data-hero-anim="line"
                    className={`block ${line.className}`}
                  >
                    {line.text}{" "}
                  </span>
                  {i === 0 ? " " : null}
                </span>
              ))}
            </h1>

            <p
              data-hero-anim="copy"
              className="mt-6 max-w-[30rem] text-[clamp(0.9375rem,0.9rem+0.16vw,1.0625rem)] leading-[1.75] text-text-on-dark md:mt-8"
            >
              An officially registered Swiss investment holding company, focused
              on strategic investments, business participation and international
              development.
            </p>

            <HeroActions />
          </div>
        </div>

        {/* Compact editorial detail: positioning on the left, registered seat on the right. */}
        <div data-hero-scroll="strip" className="relative mt-12 lg:mt-0">
          <div
            data-hero-anim="strip"
            className="flex flex-col gap-4 border-t border-white/12 py-5 md:flex-row md:items-center md:justify-between md:py-6"
          >
            <ul
              aria-label="Positioning"
              className="flex flex-col gap-2.5 md:flex-row md:flex-wrap md:items-center md:gap-x-5"
            >
              {positioning.map((item, i) => (
                <li key={item} className="flex items-center gap-4 md:gap-5">
                  <span
                    aria-hidden="true"
                    className={`size-1 rotate-45 bg-gold/70 ${i === 0 ? "md:hidden" : ""}`}
                  />
                  <span className="font-sans text-[0.625rem] font-medium tracking-[0.22em] text-text-on-dark uppercase md:text-[0.6875rem] md:tracking-[0.26em]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-5">
              <p className="flex items-center gap-3 text-[0.5625rem] font-medium tracking-[0.24em] text-pearl/70 uppercase">
                <span aria-hidden="true" className="h-px w-6 bg-gold/70" />
                {company.legal.seat}, {company.legal.jurisdiction}
              </p>
              <HeroVideoToggle />
            </div>
          </div>
        </div>
      </Container>

      <HeroEntrance scopeId={HERO_ID} />
      <HeroScroll scopeId={HERO_ID} />
    </section>
  );
}
