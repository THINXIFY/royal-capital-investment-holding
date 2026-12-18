import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { homeNewDefines as defines, homeNewIds } from "@/data/home-new";
import { cn } from "@/lib/cn";

import { HomeNewFx } from "./HomeNewFx";

/**
 * HP-03 — What Defines Us (navy). The heading is set across three
 * full-width rows: each row pairs one oversized word with its pillar
 * (number, title, line). Rows are divided by gold hairlines that draw in;
 * the words drift gently in alternating directions as the section scrolls.
 * A large, faint crown sits behind.
 */
export function Defines() {
  const ID = homeNewIds.defines;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy py-(--section-y)"
    >
      <Image
        aria-hidden="true"
        src="/brand/crown.webp"
        alt=""
        width={720}
        height={466}
        sizes="(min-width: 1024px) 56rem, 90vw"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[clamp(22rem,70vw,56rem)] -translate-x-1/2 -translate-y-1/2 opacity-[0.035] brightness-0 invert select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent)]"
      />

      <Container>
        <div
          className="flex items-center justify-between gap-6"
          data-fx="reveal"
        >
          <p className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
            {defines.label}
          </p>
          <p className="hidden font-serif text-[1rem] text-pearl/60 italic md:block">
            {defines.aside}
          </p>
        </div>

        <h2 id={`${ID}-title`} className="sr-only">
          {defines.title.join(" ")}
        </h2>

        <ol className="mt-12 md:mt-16">
          {defines.pillars.map((p, i) => (
            <li key={p.number} className="relative">
              <span
                aria-hidden="true"
                data-fx="rule"
                data-fx-delay={String(i * 0.1)}
                className="absolute inset-x-0 top-0 h-px bg-gold/45"
              />
              <div className="grid gap-6 py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)">
                <div
                  aria-hidden="true"
                  className={cn(
                    "overflow-hidden pr-[0.12em] lg:col-span-7",
                    i === 1 && "lg:order-2 lg:col-start-6 lg:text-right",
                  )}
                >
                  <div data-hn="drift" data-hn-x={i === 1 ? "-28" : "28"}>
                    <span
                      data-fx="heading"
                      className={cn(
                        "block font-serif text-[clamp(3rem,14vw,5.75rem)] lg:text-[min(7vw,7.25rem)] leading-[0.95] tracking-[-0.035em] whitespace-nowrap",
                        i === 1 ? "text-gold italic" : "text-white",
                      )}
                    >
                      {defines.title[i]}
                    </span>
                  </div>
                </div>
                <div
                  className={cn(
                    "lg:col-span-4",
                    i === 1 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9",
                  )}
                >
                  <div data-fx="reveal" data-fx-delay="0.15">
                    <p className="flex items-center gap-3 font-serif text-[1rem] text-gold italic tabular-nums">
                      {p.number}
                      <span
                        aria-hidden="true"
                        className="h-px w-8 bg-gold/60"
                      />
                    </p>
                    <h3 className="mt-4 font-serif text-[clamp(1.5rem,1.25rem+0.8vw,2rem)] leading-[1.15] text-white">
                      {p.title}
                    </h3>
                    <p className="mt-3 max-w-[24rem] text-body text-text-on-dark">
                      {p.body}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <span
          aria-hidden="true"
          data-fx="rule"
          data-fx-delay="0.3"
          className="block h-px bg-gold/45"
        />
      </Container>
      <SectionFx targetId={ID} />
      <HomeNewFx targetId={ID} />
    </section>
  );
}
