import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { strategyImages } from "@/data/images";
import { strategyHero, strategySectionIds } from "@/data/strategy";

import { PageHeroFx } from "../page/PageHeroFx";

const ID = strategySectionIds.hero;

/**
 * ST-01 — Cinematic strategy hero. Full-bleed upward architectural view
 * under a left-weighted gradient, compact height.
 * Motion (PageHeroFx): mask opening, slow settle, independent headline
 * lines, delayed description, gold rule, scroll drift.
 * Headline left, description right on desktop.
 */
export function StrategyHero() {
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate flex min-h-[28rem] items-end overflow-hidden bg-obsidian pt-[calc(var(--header-h)+3.5rem)] pb-12 md:min-h-[27rem] lg:min-h-[clamp(28rem,62svh,31rem)] lg:pb-14"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-page-hero="image"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            data-page-hero="drift"
            className="absolute inset-x-0 -top-6 -bottom-20"
          >
            <div data-page-hero="zoom" className="absolute inset-0">
              <Image
                src={strategyImages.hero.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[70%_40%]"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.92)_0%,rgb(9_27_51/0.74)_38%,rgb(9_27_51/0.5)_62%,rgb(9_27_51/0.62)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/80 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-obsidian/70 to-transparent" />
        <div className="absolute inset-0 bg-obsidian/40 md:hidden" />
      </div>

      <Container className="w-full">
        <div className="grid gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-x-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:gap-x-24">
          <div>
            <p
              data-page-hero="label"
              className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {strategyHero.label}
            </p>
            <h1
              id={`${ID}-title`}
              className="mt-6 font-serif text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)] leading-[1.03] tracking-[-0.01em] text-white"
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <span data-page-hero="line" className="block">
                  {strategyHero.title[0]}{" "}
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.1em]">
                <em data-page-hero="line" className="block text-gold">
                  {strategyHero.title[1]}
                </em>
              </span>
            </h1>
          </div>

          {/* Supporting column: gold rule, description. */}
          <div className="lg:pb-2">
            <span
              aria-hidden="true"
              data-page-hero="frame"
              className="block h-px w-24 bg-gold"
            />
            <p
              data-page-hero="copy"
              className="mt-6 max-w-[34rem] text-body-lg text-text-on-dark"
            >
              {strategyHero.description}
            </p>
          </div>
        </div>
      </Container>
      <PageHeroFx scopeId={ID} />
    </section>
  );
}
