import Image from "next/image";

import { Container } from "@/components/ui/Container";
import type { ManagedImage } from "@/data/images";

import { PageHeroFx } from "../page/PageHeroFx";

/**
 * SD-01 — Concise sector hero. A full-bleed photograph under a left-weighted
 * obsidian/navy gradient (the subject stays clear on the right), with
 * bottom-aligned typography: label, one-line sector title (final word in
 * gold italic) and a short introduction. About 27rem tall on desktop,
 * deliberately lower and simpler than the main-page hero. Motion reuses
 * PageHeroFx (mask, headline rise, drift).
 */
export function SectorHero({
  id,
  number,
  total,
  title,
  intro,
  image,
  label = "Investment sector",
}: {
  id: string;
  /** Eyebrow before the number, e.g. "Our services" on service pages. */
  label?: string;
  /** Optional index (sector / service pages); omitted on pages such as /team. */
  number?: string;
  total?: string;
  title: readonly [string, string];
  intro: string;
  image: ManagedImage;
}) {
  return (
    <section
      id={id}
      data-tone="dark"
      aria-labelledby={`${id}-title`}
      className="relative isolate flex min-h-[30rem] items-end overflow-hidden bg-obsidian pt-[calc(var(--header-h)+3.5rem)] pb-12 md:min-h-[27rem] lg:min-h-[clamp(26rem,58svh,29rem)] lg:pb-14"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-page-hero="image"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            data-page-hero="drift"
            className="absolute inset-x-0 -top-4 -bottom-16"
          >
            <div data-page-hero="zoom" className="absolute inset-0">
              <Image
                src={image.src}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover object-[70%_50%]"
              />
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.9)_0%,rgb(9_27_51/0.7)_36%,rgb(9_27_51/0.16)_70%,rgb(9_27_51/0.04)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-obsidian/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-obsidian/70 to-transparent" />
        {/* Small screens: the copy spans the full width, so the whole photograph is toned down. */}
        <div className="absolute inset-0 bg-obsidian/45 md:hidden" />
      </div>

      <Container className="w-full">
        <div className="flex items-end justify-between gap-10">
          <div className="max-w-[42rem]">
            <p
              data-page-hero="label"
              className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {number ? `${label} / ${number}` : label}
            </p>
            <h1
              id={`${id}-title`}
              className="mt-5 font-serif text-[clamp(2.375rem,1.6rem+3.2vw,4.25rem)] leading-[1.02] tracking-[-0.01em] text-white"
            >
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-page-hero="line" className="block">
                  {title[0]} <em className="text-gold">{title[1]}</em>
                </span>
              </span>
            </h1>
            <p
              data-page-hero="copy"
              className="mt-5 max-w-[36rem] text-body-lg text-text-on-dark"
            >
              {intro}
            </p>
          </div>

          {number && total ? (
            <p
              data-page-hero="index"
              aria-hidden="true"
              className="hidden shrink-0 items-baseline gap-2 font-serif text-gold italic md:flex"
            >
              <span className="text-[3.5rem] leading-none tabular-nums">
                {number}
              </span>
              <span className="text-[1.125rem] text-white/60 tabular-nums">
                / {total}
              </span>
            </p>
          ) : null}
        </div>
      </Container>
      <PageHeroFx scopeId={id} />
    </section>
  );
}
