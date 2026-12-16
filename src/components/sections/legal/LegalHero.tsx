import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

import { PageHeroFx } from "../page/PageHeroFx";

/**
 * Compact dark hero for legal and supporting pages (MB-16). No photography:
 * obsidian field with navy depth, a fine column grid, one gold diagonal and
 * a gold base hairline. About 300–360px tall including the overlaid header.
 * Motion reuses PageHeroFx (label, masked title, copy, meta).
 */
export function LegalHero({
  id,
  label,
  title,
  intro,
  meta,
  action,
}: {
  id: string;
  label: string;
  /** Rendered on one line: first part white, second gold italic. */
  title: readonly [string, string];
  intro: string;
  /** Status / date, shown beside the label. */
  meta?: ReactNode;
  /** Optional button below the introduction. */
  action?: ReactNode;
}) {
  return (
    <section
      id={id}
      data-tone="dark"
      aria-labelledby={`${id}-title`}
      className="relative isolate flex min-h-[19rem] items-end overflow-hidden bg-obsidian pt-[calc(var(--header-h)+3.5rem)] pb-10 md:min-h-[20rem] lg:min-h-[22.5rem] lg:pt-[calc(var(--header-h)+4rem)] lg:pb-11"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_120%_at_85%_0%,rgb(9_27_51/0.95)_0%,transparent_70%),radial-gradient(50%_90%_at_0%_100%,rgb(9_27_51/0.7)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,transparent,black_40%,black)]" />
        <svg
          className="absolute inset-0 hidden size-full md:block"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M1000 360 L1440 60"
            stroke="#a18a50"
            strokeOpacity="0.3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-gold/0 via-gold/45 to-gold/0" />
      </div>

      <Container className="w-full">
        <div className="max-w-[44rem]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p
              data-page-hero="label"
              className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {label}
            </p>
            {meta ? <div data-page-hero="index">{meta}</div> : null}
          </div>
          <h1
            id={`${id}-title`}
            className="mt-5 overflow-hidden pb-[0.1em] font-serif text-[clamp(2.25rem,1.7rem+2.2vw,3.5rem)] leading-[1.05] font-normal tracking-[-0.01em] text-white"
          >
            <span data-page-hero="line" className="block">
              {title[0]} <span className="text-gold italic">{title[1]}</span>
            </span>
          </h1>
          <p
            data-page-hero="copy"
            className="mt-4 max-w-[36rem] text-body-lg text-text-on-dark"
          >
            {intro}
          </p>
          {action ? (
            <div data-page-hero="copy" className="mt-7">
              {action}
            </div>
          ) : null}
        </div>
      </Container>

      <PageHeroFx scopeId={id} />
    </section>
  );
}
