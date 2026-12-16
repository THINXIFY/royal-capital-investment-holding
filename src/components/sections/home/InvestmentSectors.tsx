import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { isRouteAvailable, routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { sectorImages } from "@/data/images";
import { investmentSectors } from "@/data/investment-sectors";

import { SectorGallery } from "./SectorGallery";
import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.investments;
const TOTAL = String(investmentSectors.length).padStart(2, "0");
type Sector = (typeof investmentSectors)[number];

/**
 * Card shell: a link (with the hover effect mirrored on :focus-visible) once
 * the sector page exists; until then a plain, non-focusable article. Its
 * content stays in the accessibility tree either way.
 */
function CardShell({
  sector,
  children,
}: {
  sector: Sector;
  children: ReactNode;
}) {
  const href = routes.investment(sector.slug);
  const classes =
    "group/card relative block h-full outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold";
  if (isRouteAvailable(href)) {
    return (
      <Link href={href} className={classes} draggable={false}>
        {children}
      </Link>
    );
  }
  return <article className={classes}>{children}</article>;
}

/**
 * Portrait photograph with a caption panel cut into its lower edge: the panel
 * shares the section's obsidian ground, so it reads as an architectural
 * notch rather than a floating label. A gold rule draws across it on hover.
 */
function SectorCard({ sector }: { sector: Sector }) {
  const image = sectorImages[sector.slug];
  return (
    <CardShell sector={sector}>
      <div className="relative aspect-[4/5] overflow-hidden bg-navy">
        <Image
          src={image.src}
          alt=""
          fill
          draggable={false}
          sizes="(min-width: 1280px) 24rem, (min-width: 1024px) 28vw, (min-width: 640px) 44vw, 80vw"
          quality={88}
          className="object-cover transition-transform duration-[1200ms] ease-(--ease-editorial) group-hover/card:scale-[1.05]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-obsidian/55 via-transparent to-obsidian/10"
        />
        <span className="absolute top-0 left-0 bg-obsidian py-2.5 pr-4 font-serif text-[0.9375rem] text-gold italic tabular-nums">
          {String(sector.order).padStart(2, "0")}
          <span className="text-white/55"> / {TOTAL}</span>
        </span>
      </div>
      {/* Caption notch: overlaps the photograph from below-left. */}
      <div className="relative z-10 -mt-[4.5rem] mr-[14%] bg-obsidian pt-6 pr-6">
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full"
        />
        <h3 className="font-serif text-[1.3125rem] leading-[1.2] text-white md:text-[1.5rem]">
          {sector.name}
        </h3>
        <p className="mt-3 text-[0.8125rem] leading-relaxed text-text-on-dark md:text-[0.875rem]">
          {sector.summary}
        </p>
      </div>
    </CardShell>
  );
}

/**
 * HP-03: horizontal photographic gallery of all nine sectors (about three
 * cards plus a partial fourth on desktop, bleeding to the viewport edge).
 */
export function InvestmentSectors() {
  return (
    <Section
      id={ID}
      tone="dark"
      aria-labelledby={`${ID}-title`}
      className="overflow-x-clip"
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Our investment universe"
          title={["Capital across industries.", "Perspective across markets."]}
          description="A diversified investment focus across established industries, new technologies and strategic opportunities in global markets."
        />

        <div data-fx="reveal" className="mt-12 md:mt-16">
          <SectorGallery
            count={investmentSectors.length}
            label="Investment sectors, horizontally scrollable"
          >
            {investmentSectors.map((sector) => (
              <li
                key={sector.slug}
                className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[min(27vw,23.5rem)]"
              >
                <SectorCard sector={sector} />
              </li>
            ))}
          </SectorGallery>
        </div>

        <div data-fx="reveal" className="mt-8 flex justify-end">
          <Button href={routes.investments} variant="text" arrow>
            Explore all investment sectors
          </Button>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
