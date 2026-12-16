import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { homeSectionIds, principles } from "@/data/home";
import { cn } from "@/lib/cn";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.philosophy;

type Principle = (typeof principles)[number];

function PrincipleCard({
  p,
  variant,
}: {
  p: Principle;
  variant: "panel" | "ruled";
}) {
  return (
    <div
      className={cn(
        "group/principle relative flex h-full w-[18.5rem] flex-col px-6 pt-5 pb-6 transition-colors duration-500 ease-(--ease-editorial) sm:w-[22rem] sm:px-7",
        variant === "panel"
          ? "bg-white shadow-[0_18px_40px_-34px_rgb(9_27_51/0.35)]"
          : "border border-line hover:bg-white",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-editorial) group-hover/principle:scale-x-100"
      />
      <div className="flex items-center gap-4">
        <span className="min-w-[2.25rem] font-serif text-[1.25rem] leading-none text-accent italic">
          {p.numeral}.
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <h3 className="mt-4 font-serif text-[1.125rem] leading-snug text-fg md:text-[1.25rem]">
        {p.title}
      </h3>
      <p className="mt-2 text-small text-fg-muted">{p.body}</p>
    </div>
  );
}

/**
 * One marquee row. The track holds the set twice and slides by half its
 * width for a seamless loop (spacing is per-item padding, not flex gap, so
 * the halfway point lands exactly on the second set) (CSS, globals.css → .marquee). The second set is
 * aria-hidden, so assistive technology reads each principle once. Hover
 * pauses the row; with reduced motion the row is static and scrolls by hand.
 */
function MarqueeRow({
  items,
  start,
  variant,
  reverse,
  duration,
}: {
  items: readonly Principle[];
  start: number;
  variant: "panel" | "ruled";
  reverse?: boolean;
  duration: string;
}) {
  const cards = (hidden: boolean) =>
    items.map((p) => (
      <li
        key={`${p.numeral}-${hidden}`}
        aria-hidden={hidden || undefined}
        className={cn(
          "shrink-0 pr-4 sm:pr-5",
          hidden && "motion-reduce:hidden",
        )}
      >
        <PrincipleCard p={p} variant={variant} />
      </li>
    ));

  return (
    <div className="marquee overflow-hidden py-1 motion-reduce:overflow-x-auto">
      <ol
        start={start}
        data-reverse={reverse || undefined}
        style={{ ["--marquee-duration" as string]: duration }}
        className="marquee-track flex w-max list-none motion-reduce:px-(--gutter)"
      >
        {cards(false)}
        {cards(true)}
      </ol>
    </div>
  );
}

/**
 * HP-06: a compact header row, then the ten principles in two full-bleed
 * marquee rows moving in opposite directions: white panels (i–v) above
 * open ruled cards (vi–x). Roughly half the height of a stacked grid.
 */
export function InvestmentPhilosophy() {
  const first = principles.slice(0, 5);
  const second = principles.slice(5);

  return (
    <Section
      id={ID}
      tone="porcelain"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden pt-[calc(var(--section-y)*0.6)]"
    >
      <Container>
        <div className="border-t border-line pt-[calc(var(--section-y)*0.6)]">
          <SectionIntro
            id={`${ID}-title`}
            label="Investment philosophy"
            title={["Disciplined.", "Principled."]}
            description="Our investment philosophy is guided by a consistent set of principles that place informed decisions, responsibility and long-term value at the centre of our approach."
          />
        </div>
      </Container>

      <div
        data-fx="reveal"
        data-fx-delay="0.15"
        className="mt-12 flex flex-col gap-4 md:mt-14 sm:gap-5"
      >
        <MarqueeRow items={first} start={1} variant="panel" duration="70s" />
        <MarqueeRow
          items={second}
          start={6}
          variant="ruled"
          duration="80s"
          reverse
        />
      </div>

      <Container>
        <p className="mt-8 flex items-center gap-4 text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
          <span
            aria-hidden="true"
            className="font-serif text-[1.5rem] leading-none tracking-normal text-accent-display normal-case italic"
          >
            10
          </span>
          Ten principles behind every decision
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 bg-line sm:block"
          />
          <span className="hidden sm:inline">Hover to pause</span>
        </p>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
