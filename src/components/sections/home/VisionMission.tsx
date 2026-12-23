import { Compass, Target, type LucideIcon } from "lucide-react";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { homeSectionIds, purposePanels } from "@/data/home";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.purpose;

const panels: ReadonlyArray<
  (typeof purposePanels)[number] & {
    icon: LucideIcon;
    word: string;
    tone: "navy" | "light";
    surface: string;
  }
> = [
  {
    ...purposePanels[0],
    icon: Compass,
    word: "Vision",
    tone: "navy",
    surface: "bg-navy",
  },
  {
    ...purposePanels[1],
    icon: Target,
    word: "Mission",
    tone: "light",
    surface: "bg-white",
  },
];

/** Gold border sides, drawn one after another on hover / keyboard focus. */
const edges = [
  "inset-x-0 top-0 h-px origin-left scale-x-0 group-hover:scale-x-100",
  "inset-y-0 right-0 w-px origin-top scale-y-0 delay-100 group-hover:scale-y-100",
  "inset-x-0 bottom-0 h-px origin-right scale-x-0 delay-200 group-hover:scale-x-100",
  "inset-y-0 left-0 w-px origin-bottom scale-y-0 delay-300 group-hover:scale-y-100",
] as const;

/** Small diamond ornaments on the four corners. */
const corners = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -right-1",
  "-bottom-1 -left-1",
] as const;

/**
 * HP-05 Our purpose: vision and mission as two editorial cards (no
 * photography). Navy and white surfaces, a gold icon and numeral, an
 * outlined watermark word, the statement, and a keyword row drawn from the
 * statement itself. On hover the gold border draws around the card.
 */
export function VisionMission() {
  return (
    <Section
      id={ID}
      tone="porcelain"
      spacing="compact"
      aria-labelledby={`${ID}-title`}
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Our purpose"
          title={["Purpose with", "perspective."]}
          layout="center"
        />

        <div className="mt-9 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {panels.map(
            (
              {
                id,
                label,
                heading,
                body,
                keywords,
                icon: Icon,
                word,
                tone,
                surface,
              },
              i,
            ) => (
              <article
                key={id}
                data-tone={tone}
                data-fx="reveal"
                data-fx-delay={i ? "0.12" : undefined}
                aria-labelledby={`${ID}-${id}`}
                className={`group relative isolate flex flex-col ${surface} px-7 pt-9 pb-8 shadow-[0_30px_60px_-40px_rgb(9_27_51/0.5)] ring-1 ring-gold/25 md:px-10 md:pt-12 md:pb-10 lg:min-h-[26rem] lg:px-12`}
              >
                {/* Watermark word, outlined, drifting slightly on hover. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -bottom-4 -z-10 font-serif text-[clamp(4.5rem,11vw,8.5rem)] leading-none text-transparent italic opacity-60 [-webkit-text-stroke:1px_color-mix(in_oklab,var(--color-gold)_35%,transparent)] select-none motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-(--ease-editorial) motion-safe:group-hover:-translate-x-3"
                >
                  {word}
                </span>

                {edges.map((edge) => (
                  <span
                    key={edge}
                    aria-hidden="true"
                    className={`absolute bg-gold motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--ease-editorial) ${edge}`}
                  />
                ))}
                {corners.map((c) => (
                  <span
                    key={c}
                    aria-hidden="true"
                    className={`absolute size-2 rotate-45 border border-gold bg-porcelain ${c}`}
                  />
                ))}

                <div className="flex items-center justify-between gap-6">
                  <span className="grid size-12 place-items-center rounded-full border border-gold/50 text-accent motion-safe:transition-colors motion-safe:duration-500 group-hover:bg-gold group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.25}
                      className="size-5"
                    />
                  </span>
                  <span className="font-serif text-h4 text-accent-display italic">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-10 mb-8">
                  <SectionLabel>{label}</SectionLabel>
                  <h3
                    id={`${ID}-${id}`}
                    className="mt-5 max-w-[16ch] font-serif text-h2 text-fg"
                  >
                    {heading}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="mt-6 block h-px w-14 bg-gold motion-safe:transition-[width] motion-safe:duration-500 group-hover:w-24"
                  />
                  <p className="mt-6 max-w-[42ch] text-body-lg text-fg-muted">
                    {body}
                  </p>
                </div>

                <ul
                  aria-label={`${label}: key themes`}
                  className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-6 lg:pt-7"
                >
                  {keywords.map((k) => (
                    <li
                      key={k}
                      className="flex items-center gap-2.5 text-[0.6875rem] font-medium tracking-[0.18em] text-fg uppercase"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1 rotate-45 bg-gold"
                      />
                      {k}
                    </li>
                  ))}
                </ul>
              </article>
            ),
          )}
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
