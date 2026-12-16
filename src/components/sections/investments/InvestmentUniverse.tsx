import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { isRouteAvailable, routes } from "@/config/navigation";
import { sectorImages } from "@/data/images";
import { investmentSectors, sectorGroups } from "@/data/investment-sectors";
import { investmentsSectionIds, investmentUniverse } from "@/data/investments";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";
import { GroupSwipe } from "./GroupSwipe";

const ID = investmentsSectionIds.universe;
const pad = (n: number) => String(n).padStart(2, "0");
const TOTAL = pad(investmentSectors.length);

type Sector = (typeof investmentSectors)[number];

/**
 * Groups in display order, each with its sectors (from the sector data) and
 * a running number so the directory reads 01 → 09 from top to bottom.
 */
const groups = (() => {
  let n = 0;
  return sectorGroups.map((g, gi) => ({
    ...g,
    number: pad(gi + 1),
    note: investmentUniverse.groupNotes[g.slug],
    sectors: investmentSectors
      .filter((s) => s.group === g.slug)
      .map((s) => ({ sector: s, index: ++n })),
  }));
})();

/** Link once the sector page exists (MB-08); until then a plain article. */
function CardShell({
  sector,
  children,
}: {
  sector: Sector;
  children: ReactNode;
}) {
  const href = routes.investment(sector.slug);
  const cls =
    "group/card block h-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold";
  return isRouteAvailable(href) ? (
    <Link href={href} className={cls}>
      {children}
    </Link>
  ) : (
    <article className={cls}>{children}</article>
  );
}

function SectorCard({
  sector,
  index,
  wide,
}: {
  sector: Sector;
  index: number;
  wide: boolean;
}) {
  const image = sectorImages[sector.slug];
  const linked = isRouteAvailable(routes.investment(sector.slug));
  return (
    <CardShell sector={sector}>
      <div
        className={cn(
          "relative overflow-hidden bg-navy",
          wide
            ? "aspect-[4/3] md:aspect-[5/4]"
            : "aspect-[4/3] md:aspect-[4/5]",
        )}
      >
        <Image
          src={image.src}
          alt=""
          fill
          quality={88}
          sizes={
            wide
              ? "(min-width: 1024px) 28rem, (min-width: 768px) 46vw, 92vw"
              : "(min-width: 1024px) 19rem, (min-width: 768px) 46vw, 92vw"
          }
          className="object-cover transition-transform duration-[1400ms] ease-(--ease-editorial) group-hover/card:scale-[1.06] group-focus-visible/card:scale-[1.06]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-obsidian/45 via-transparent to-transparent"
        />
        {/* Number cut into the top-left corner. */}
        <span className="absolute top-0 left-0 bg-obsidian py-2 pr-3.5 font-serif text-[0.9375rem] text-gold italic tabular-nums">
          {pad(index)}
          <span className="text-white/75"> / {TOTAL}</span>
        </span>
      </div>
      {/* Caption below the photograph; a short notch steps into its lower edge. */}
      <div className="relative -mt-6 mr-[18%] bg-obsidian pt-5 pr-5">
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full group-focus-visible/card:w-full"
        />
        <h4 className="flex items-start justify-between gap-3 font-serif text-[1.3125rem] leading-[1.2] text-white md:text-[1.4375rem]">
          {sector.name}
          {linked ? (
            <ArrowUpRight
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-gold transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
            />
          ) : null}
        </h4>
      </div>
      <p className="mt-3 max-w-[30rem] text-[0.875rem] leading-relaxed text-text-on-dark">
        {sector.description}
      </p>
    </CardShell>
  );
}

/**
 * IS-03 — Investment universe, the page's signature section. An obsidian
 * photographic directory organised by group: each row pairs a group
 * heading (number, name, sector count, short note) with its sector cards,
 * so the structure reads at a glance without tabs or filters. Captions sit
 * below the photographs for legibility. Sector copy, groups and counts come
 * from src/data/investment-sectors.ts; photographs from sectorImages.
 */
export function InvestmentUniverse() {
  return (
    <Section id={ID} tone="dark" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={investmentUniverse.label}
          title={investmentUniverse.title}
          description={investmentUniverse.description}
        />

        {/* Overview strip: the four groups and their counts. */}
        <ul
          data-fx="stagger"
          className="mt-12 grid grid-cols-2 border-y border-white/12 md:mt-14 lg:grid-cols-4"
        >
          {groups.map((g) => (
            <li
              key={g.slug}
              className="flex items-baseline gap-3 border-white/12 py-5 pr-4 odd:border-r lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0 [&:nth-child(even)]:pl-4 lg:[&:nth-child(even)]:pl-6"
            >
              <span className="font-serif text-[1.75rem] leading-none text-gold italic tabular-nums">
                {pad(g.sectors.length)}
              </span>
              <a
                href={`#${ID}-${g.slug}`}
                className="text-[0.6875rem] font-medium tracking-[0.16em] text-white uppercase transition-colors hover:text-gold"
              >
                {g.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          {groups.map((g) => {
            const wide = g.sectors.length < 3;
            return (
              <section
                key={g.slug}
                id={`${ID}-${g.slug}`}
                aria-labelledby={`${ID}-${g.slug}-title`}
                className="grid scroll-mt-[calc(var(--header-h)+1.5rem)] gap-6 border-b border-white/12 py-10 last:border-b-0 md:gap-8 md:py-14 lg:grid-cols-12 lg:gap-(--grid-gap)"
              >
                <header data-fx="reveal" className="lg:col-span-3">
                  <p className="font-serif text-[2.25rem] leading-none text-gold italic tabular-nums md:text-[2.75rem]">
                    {g.number}
                  </p>
                  <h3
                    id={`${ID}-${g.slug}-title`}
                    className="mt-4 font-serif md:mt-5 text-[1.75rem] leading-[1.15] text-white"
                  >
                    {g.label}
                  </h3>
                  <p className="mt-3 text-micro tracking-micro font-medium text-gold uppercase">
                    {g.sectors.length}{" "}
                    {g.sectors.length === 1 ? "sector" : "sectors"}
                  </p>
                  <p className="mt-4 max-w-[19rem] text-small text-text-on-dark">
                    {g.note}
                  </p>
                </header>

                <div data-fx="reveal" className="min-w-0 lg:col-span-9">
                  <GroupSwipe
                    label={`${g.label} sectors`}
                    count={g.sectors.length}
                    gridClassName={cn(
                      "md:grid-cols-2 md:gap-x-4 md:gap-y-10",
                      !wide && "lg:grid-cols-3",
                    )}
                  >
                    {g.sectors.map(({ sector, index }) => (
                      <li key={sector.slug}>
                        <SectorCard sector={sector} index={index} wide={wide} />
                      </li>
                    ))}
                  </GroupSwipe>
                </div>
              </section>
            );
          })}
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
