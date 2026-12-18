import { HeroBackground } from "@/components/sections/home/hero/HeroBackground";
import { HeroEntrance } from "@/components/sections/home/hero/HeroEntrance";
import { HeroScroll } from "@/components/sections/home/hero/HeroScroll";
import { HeroVideoToggle } from "@/components/sections/home/hero/HeroVideo";
import { Magnetic } from "@/components/sections/home/hero/Magnetic";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { homeNewHero as hero, homeNewIds } from "@/data/home-new";

/**
 * HP-01 — Hero. Keeps the live homepage's cinematic plate (film, particles,
 * grade, spotlight), entrance timeline and scroll choreography; the
 * composition on top is new:
 *   · eyebrow with a gold lozenge and drawn rule;
 *   · a two-line display heading, sized from the available width so the
 *     second line never wraps (≈ 10.6em wide);
 *   · the introduction set against a fine gold hairline;
 *   · a refined bottom strip: three short facts, a scroll cue and the film
 *     toggle.
 */
export function NewHero() {
  const ID = homeNewIds.hero;
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate flex flex-col overflow-hidden bg-obsidian lg:min-h-[clamp(42rem,100svh,52rem)]"
    >
      <HeroBackground />

      <Container className="flex flex-1 flex-col pt-(--header-h)">
        <div className="flex flex-1 items-center pt-[clamp(11rem,52vw,17rem)] md:pt-28 lg:pt-8 lg:pb-[clamp(2.5rem,6vh,4.5rem)]">
          <div
            data-hero-scroll="content"
            className="relative w-full max-w-[44rem] lg:max-w-[min(48vw,44rem)]"
          >
            <p className="flex items-center gap-4">
              <span
                aria-hidden="true"
                data-hero-anim="rule"
                className="flex shrink-0 origin-left items-center gap-3"
              >
                <span className="size-1.5 rotate-45 bg-gold" />
                <span className="h-px w-8 bg-gold/80 md:w-14" />
              </span>
              <span
                data-hero-anim="eyebrow"
                className="font-sans text-[0.5625rem] font-medium tracking-[0.2em] whitespace-nowrap text-pearl/85 uppercase sm:text-[0.625rem] sm:tracking-[0.3em] md:text-[0.6875rem] md:tracking-[0.36em]"
              >
                {hero.label}
              </span>
            </p>

            {/* Two lines, each rising inside its own mask. */}
            <h1
              id={`${ID}-title`}
              className="mt-8 font-serif text-[min(calc((100vw-2*var(--gutter))/11),4rem)] leading-[1.08] font-normal tracking-[-0.02em] text-pearl md:mt-10 lg:text-[min(4.2vw,4rem)]"
            >
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span data-hero-anim="line" className="block whitespace-nowrap">
                  {hero.title[0]}{" "}
                </span>
              </span>
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <span data-hero-anim="line" className="block whitespace-nowrap">
                  A{" "}
                  <em className="bg-linear-to-r from-gold via-[#d4bf86] to-gold bg-clip-text pr-[0.06em] text-transparent italic">
                    Long-Term Perspective
                  </em>
                  <span className="text-gold">.</span>
                </span>
              </span>
            </h1>

            <div
              data-hero-anim="copy"
              className="mt-9 border-l border-gold/45 pl-6 md:mt-11 md:pl-8"
            >
              <p className="max-w-[32rem] text-[clamp(0.9375rem,0.9rem+0.2vw,1.0625rem)] leading-[1.8] text-text-on-dark">
                {hero.description}
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-12">
              <div data-hero-anim="cta">
                <Magnetic>
                  <Button
                    href={hero.primary.href}
                    arrow
                    className="w-full sm:w-auto"
                  >
                    {hero.primary.label}
                  </Button>
                </Magnetic>
              </div>
              <div data-hero-anim="cta">
                <Magnetic>
                  <Button
                    href={hero.secondary.href}
                    variant="outline"
                    className="w-full sm:w-auto"
                  >
                    {hero.secondary.label}
                  </Button>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom strip: facts · scroll cue · film toggle. */}
        <div data-hero-scroll="strip" className="relative mt-14 lg:mt-0">
          <div
            data-hero-anim="strip"
            className="grid gap-6 border-t border-white/12 py-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10"
          >
            <dl className="grid grid-cols-3 gap-4 md:max-w-[40rem] md:gap-8">
              {hero.facts.map((f) => (
                <div key={f.label} className="min-w-0">
                  <dt className="text-[0.5625rem] font-medium tracking-[0.26em] text-gold uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-[0.9375rem] leading-snug text-pearl md:text-[1.0625rem]">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="hidden items-center gap-6 md:flex">
              <a
                href={`#${homeNewIds.story}`}
                className="flex items-center gap-3 text-[0.5625rem] font-medium tracking-[0.3em] text-pearl/70 uppercase transition-colors hover:text-gold focus-visible:text-gold"
              >
                Scroll
                <span
                  aria-hidden="true"
                  className="relative block h-9 w-px overflow-hidden bg-white/20"
                >
                  <span className="hn-scroll-cue absolute inset-x-0 top-0 h-3 bg-gold" />
                </span>
              </a>
              <HeroVideoToggle />
            </div>
          </div>
        </div>
      </Container>

      <HeroEntrance scopeId={ID} />
      <HeroScroll scopeId={ID} />
    </section>
  );
}
