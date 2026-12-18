import Image from "next/image";

import { HorizontalJourney } from "@/components/animation/HorizontalJourney";
import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeNewDifference as diff, homeNewIds } from "@/data/home-new";
import { cn } from "@/lib/cn";

type Chapter = (typeof diff.chapters)[number];

/*
 * HP-05 — Our Difference (signature). Four cinematic chapters in the shared
 * HorizontalJourney: pinned and scroll-driven on desktop, native swipe on
 * touch, stacked for reduced motion / no JavaScript.
 *
 * Every chapter is a full-bleed photograph under its own grade; the copy
 * sits in a different place each time (lower left, lower centre, a glass
 * panel on the right, upper right) beside an oversized outlined numeral.
 * Motion hooks (desktop pin): data-j="par" photograph counter-drift,
 * "num" numeral (fastest layer), "txt" copy depth, "reveal" copy settle,
 * "line" gold rule, "mask" photograph opens on arrival.
 */

const ID = homeNewIds.difference;
const chId = (c: Chapter) => `${ID}-ch-${c.number}`;

const frame =
  "relative mx-auto flex h-full min-h-[34rem] w-full max-w-(--container-default) px-(--gutter) pt-16 pb-12 pin:min-h-0 pin:pt-24 pin:pb-36";

function Backdrop({ c, grade }: { c: Chapter; grade: string }) {
  return (
    <>
      <div data-j="mask" className="absolute inset-0 overflow-hidden bg-navy">
        <div data-j="par" className="absolute -inset-x-[8%] inset-y-0">
          <Image
            src={c.image.src}
            alt={c.image.alt}
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: c.image.position }}
          />
        </div>
      </div>
      <div aria-hidden="true" className={cn("absolute inset-0", grade)} />
    </>
  );
}

function Numeral({ n, className }: { n: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-j="num"
      className={cn(
        "pointer-events-none absolute hidden font-serif leading-none text-transparent select-none [-webkit-text-stroke:1px_rgb(212_191_134/0.45)] pin:block",
        className,
      )}
    >
      {n}
    </span>
  );
}

function Copy({
  c,
  align = "left",
  className,
}: {
  c: Chapter;
  align?: "left" | "center" | "right";
  className?: string;
}) {
  const [first, ...rest] = c.name.split(" ");
  return (
    <div
      data-j="txt"
      className={cn(
        "relative max-w-[34rem]",
        align === "center" && "mx-auto text-center",
        align === "right" && "ml-auto",
        className,
      )}
    >
      <p
        data-j="reveal"
        className={cn(
          "flex items-center gap-3 text-micro tracking-micro font-medium text-gold uppercase",
          align === "center" && "justify-center",
        )}
      >
        <span className="font-serif text-[1rem] tracking-normal normal-case italic tabular-nums">
          {c.number}
        </span>
        <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
        {c.kicker}
      </p>
      <h3
        id={chId(c)}
        data-j="reveal"
        className="mt-6 font-serif text-[clamp(2.5rem,1.4rem+3.6vw,5.25rem)] leading-[0.98] tracking-[-0.025em] text-white"
      >
        {first}
        <br />
        <em className="text-[#d4bf86]">{rest.join(" ")}</em>
      </h3>
      <span
        aria-hidden="true"
        data-j="line"
        className={cn(
          "mt-8 block h-px w-24 bg-gold",
          align === "center" ? "mx-auto origin-center" : "origin-left",
        )}
      />
      <p
        data-j="reveal"
        className={cn(
          "mt-6 max-w-[26rem] text-body-lg text-pearl/85",
          align === "center" && "mx-auto",
        )}
      >
        {c.body}
      </p>
    </div>
  );
}

export function Difference() {
  const [c1, c2, c3, c4] = diff.chapters;
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative bg-obsidian"
    >
      <Container className="pt-(--section-y) pb-10 md:pb-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)">
          <div className="lg:col-span-8">
            <div data-fx="reveal">
              <SectionLabel>{diff.label}</SectionLabel>
            </div>
            <h2
              id={`${ID}-title`}
              data-fx="heading"
              className="mt-8 font-serif text-[clamp(2.5rem,1.6rem+3vw,4.25rem)] leading-[1.02] tracking-[-0.022em] text-white"
            >
              {diff.title[0]}
              <br />
              <em className="text-gold">{diff.title[1]}</em>
            </h2>
          </div>
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="max-w-[22rem] text-body text-text-on-dark lg:col-span-4 lg:pb-2"
          >
            {diff.intro}
          </p>
        </div>
      </Container>

      <HorizontalJourney
        items={diff.chapters.map((c) => ({
          number: c.number,
          name: c.name,
          theme: c.theme,
        }))}
        navLabel={diff.label}
        regionLabel="Our difference chapters"
        idPrefix={`${ID}-ch`}
        variant="full"
      >
        {[
          // 01 — lower left; numeral far right.
          <div key="01" className="relative h-full">
            <Backdrop
              c={c1}
              grade="bg-linear-to-tr from-obsidian/95 via-navy/60 to-navy/5"
            />
            <div className={cn(frame, "items-end")}>
              <Copy c={c1} />
              <Numeral
                n={c1.number}
                className="right-(--gutter) bottom-28 text-[clamp(12rem,22vw,20rem)]"
              />
            </div>
          </div>,

          // 02 — lower centre; numeral upper left.
          <div key="02" className="relative h-full">
            <Backdrop
              c={c2}
              grade="bg-linear-to-t from-obsidian via-navy/55 to-navy/10"
            />
            <div className={cn(frame, "items-end justify-center")}>
              <Copy c={c2} align="center" />
              <Numeral
                n={c2.number}
                className="top-20 left-(--gutter) text-[clamp(10rem,18vw,16rem)]"
              />
            </div>
          </div>,

          // 03 — glass panel on the right; numeral lower left.
          <div key="03" className="relative h-full">
            <Backdrop c={c3} grade="bg-navy/30" />
            <div className={cn(frame, "items-center")}>
              <div className="relative ml-auto w-full max-w-[34rem] border border-white/15 bg-navy/75 p-8 backdrop-blur-md md:p-12">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-px w-16 bg-gold"
                />
                <Copy c={c3} />
              </div>
              <Numeral
                n={c3.number}
                className="bottom-28 left-(--gutter) text-[clamp(12rem,22vw,20rem)]"
              />
            </div>
          </div>,

          // 04 — upper right; numeral lower left.
          <div key="04" className="relative h-full">
            <Backdrop
              c={c4}
              grade="bg-linear-to-bl from-obsidian/90 via-navy/50 to-transparent"
            />
            <div className={cn(frame, "items-start")}>
              <Copy c={c4} align="right" className="pin:mt-6 pin:mr-28" />
              <Numeral
                n={c4.number}
                className="bottom-28 left-(--gutter) text-[clamp(12rem,22vw,20rem)]"
              />
            </div>
          </div>,
        ]}
      </HorizontalJourney>
      <SectionFx targetId={ID} />
    </section>
  );
}
