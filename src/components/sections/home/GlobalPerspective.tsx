import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { homeSectionIds, regions } from "@/data/home";
import { regionImages } from "@/data/images";

import { RegionExplorer } from "./globe/RegionExplorer";
import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.global;

/** Static, server-rendered globe: shown before the canvas draws or if it cannot. */
function GlobeFallback() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full">
      <defs>
        <radialGradient id="globe-fallback-fill" cx="32%" cy="29%" r="75%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F4F6FA" />
          <stop offset="1" stopColor="#D8DDE5" />
        </radialGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="43"
        fill="url(#globe-fallback-fill)"
        stroke="rgb(9 27 51 / 0.16)"
        strokeWidth="0.25"
      />
      <g fill="none" stroke="rgb(9 27 51 / 0.06)" strokeWidth="0.2">
        {[12, 24, 34, 41].map((rx) => (
          <ellipse key={rx} cx="50" cy="50" rx={rx} ry="43" />
        ))}
        {[-28, -14, 0, 14, 28].map((dy) => (
          <ellipse
            key={dy}
            cx="50"
            cy={50 + dy}
            rx={Math.sqrt(43 * 43 - dy * dy)}
            ry="3"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * HP-08 interactive global atlas: light theme (white field, porcelain globe,
 * navy land, antique-gold accents). A fine coordinate grid and a soft
 * porcelain field sit behind a large
 * globe on the right; the intro, region navigator and contextual panel run
 * down the left.
 */
export function GlobalPerspective() {
  return (
    <Section
      id={ID}
      tone="light"
      aria-labelledby={`${ID}-title`}
      className="isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* Soft porcelain field behind the globe, fading to white. */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_72%_48%,var(--color-porcelain)_0%,transparent_72%)]" />
        {/* Coordinate grid, strongest around the globe. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(9_27_51/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(9_27_51/0.05)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(55%_75%_at_72%_50%,black,transparent_80%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />
      </div>
      <Container className="relative">
        <RegionExplorer
          regions={regions}
          images={regionImages}
          fallback={<GlobeFallback />}
          intro={
            <SectionIntro
              id={`${ID}-title`}
              label="Global perspective"
              title={["Based in Switzerland.", "Open to the world."]}
              description="From Zug, we pursue business and investment opportunities across international markets with a disciplined, long-term approach."
              layout="stack"
            />
          }
        />
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
