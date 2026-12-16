import Image from "next/image";

import type { ManagedImage } from "@/data/images";
import { investmentJourney } from "@/data/strategy";
import { cn } from "@/lib/cn";

type Chapter = (typeof investmentJourney.chapters)[number];

/*
 * Chapter compositions for the investment journey. Each chapter is one
 * viewport wide. In the desktop pin (`pin:` variant) chapters are full
 * height, photographs bleed to the chapter edges and content clears the
 * floating navigation bars; elsewhere each chapter stacks (photograph,
 * then text).
 *
 * Motion hooks (desktop pin only, driven by InvestmentJourney):
 *   data-j="num"    oversized numeral, fastest layer
 *   data-j="txt"    text block, drifts slower than the track (depth)
 *   data-j="par"    photograph counter-drift and settle inside its frame
 *   data-j="mask"   photograph mask opens as the chapter arrives
 *   data-j="reveal" text settles in (scrubbed, both directions)
 *   data-j="line"   gold line draws
 * Without the pin every element renders in its final state.
 */

/** Outlined numerals: explicit stroke colour (text-transparent would also blank currentColor). */
const outline =
  "text-transparent [-webkit-text-stroke:1px_rgb(161_138_80/0.6)]";

/** Content frame: stacked by default; a 12-column grid clear of the bars in the pin. */
const inner =
  "relative mx-auto flex w-full max-w-(--container-default) flex-col px-(--gutter) py-10 pin:grid pin:h-full pin:grid-cols-12 pin:items-center pin:gap-(--grid-gap) pin:pt-20 pin:pb-32";

function Head({ chapter, id }: { chapter: Chapter; id: string }) {
  return (
    <>
      <p
        data-j="reveal"
        className="flex items-center gap-3 text-micro tracking-micro font-medium text-accent uppercase"
      >
        <span className="font-serif text-[0.9375rem] tracking-normal normal-case italic tabular-nums">
          {chapter.number}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-current opacity-70" />
        {chapter.name}
      </p>
      <h3
        id={id}
        data-j="reveal"
        className="mt-4 font-serif text-[clamp(2rem,1.3rem+2.3vw,3.75rem)] leading-[1.04] text-fg"
      >
        {chapter.title[0]}
        <br />
        <em className="text-accent">{chapter.title[1]}</em>
      </h3>
      <p
        data-j="reveal"
        className="mt-5 max-w-[30rem] text-body text-fg-muted pin:text-body-lg"
      >
        {chapter.body}
      </p>
    </>
  );
}

function Points({
  chapter,
  vertical = false,
}: {
  chapter: Chapter;
  vertical?: boolean;
}) {
  return (
    <ul
      data-j="reveal"
      className={cn(
        "mt-7",
        vertical
          ? "border-b border-gold/40"
          : "grid border-b border-line sm:grid-cols-3",
      )}
    >
      {chapter.points.map((p, i) => (
        <li
          key={p}
          className={cn(
            "flex items-baseline gap-3 border-t font-serif text-fg",
            vertical
              ? "border-gold/40 py-3 text-[1.1875rem]"
              : "border-line py-3 text-[1.0625rem] sm:pr-3",
          )}
        >
          <span className="text-[0.75rem] text-accent italic tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

/** Photograph frame: mask (opens on arrival) → parallax layer → image. */
function Photo({
  image,
  sizes,
  className,
  cutout,
}: {
  image: ManagedImage;
  sizes: string;
  className?: string;
  cutout?: string;
}) {
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={cutout ? { clipPath: cutout } : undefined}
    >
      <div data-j="mask" className="absolute inset-0 overflow-hidden bg-silver">
        <div data-j="par" className="absolute -inset-x-[9%] inset-y-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}

/** 01 Identify (navy): text left; the district photograph bleeds full height on the right with a stepped cutout. */
export function ChapterIdentify({
  chapter,
  image,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  id: string;
}) {
  return (
    <>
      <Photo
        image={image}
        sizes="(min-width: 1024px) 46vw, 100vw"
        cutout="polygon(0 0, 100% 0, 100% 100%, 16% 100%, 16% 84%, 0 84%)"
        className="aspect-[16/10] w-full pin:absolute pin:inset-y-0 pin:right-0 pin:aspect-auto pin:w-[46%]"
      />
      <div className={inner}>
        <div data-j="txt" className="relative pin:col-span-6">
          <span
            aria-hidden="true"
            data-j="num"
            className={cn(
              "pointer-events-none absolute -top-24 -left-3 font-serif text-[11rem] leading-none select-none pin:-top-40 pin:text-[17rem]",
              outline,
            )}
          >
            01
          </span>
          <div className="relative">
            <Head chapter={chapter} id={id} />
            <Points chapter={chapter} />
          </div>
        </div>
      </div>
      {/* Gold line running from the text towards the next chapter. */}
      <span
        aria-hidden="true"
        data-j="line"
        className="absolute right-0 bottom-[24%] hidden h-px w-[62%] origin-left bg-gold pin:block"
      />
    </>
  );
}

/** 02 Understand (pearl): mirrored — the interior bleeds full height on the left, a detail inset steps over its edge; text right. */
export function ChapterUnderstand({
  chapter,
  image,
  inset,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  inset: ManagedImage;
  id: string;
}) {
  return (
    <>
      <Photo
        image={image}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="aspect-[16/10] w-full pin:absolute pin:inset-y-0 pin:left-0 pin:aspect-auto pin:w-[50%]"
      />
      <div className="absolute top-[52%] left-[41%] z-10 hidden w-[15%] outline-8 outline-pearl pin:block">
        <Photo image={inset} sizes="16vw" className="aspect-square" />
      </div>
      <span
        aria-hidden="true"
        data-j="line"
        className="absolute top-[30%] left-0 hidden h-px w-[56%] origin-left bg-gold pin:block"
      />
      <div className={inner}>
        <div data-j="txt" className="relative pin:col-span-5 pin:col-start-8">
          <span
            aria-hidden="true"
            data-j="num"
            className="pointer-events-none absolute -top-28 -right-2 font-serif text-[12rem] leading-none text-navy/[0.07] select-none pin:-top-44 pin:text-[18rem]"
          >
            02
          </span>
          <div className="relative">
            <Head chapter={chapter} id={id} />
            <Points chapter={chapter} vertical />
          </div>
        </div>
      </div>
    </>
  );
}

/** 03 Evaluate (obsidian): full-bleed night photograph; a dark editorial panel with points on gold rules. */
export function ChapterEvaluate({
  chapter,
  image,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  id: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden pin:absolute pin:inset-0 pin:aspect-auto"
      >
        <div data-j="par" className="absolute -inset-x-[9%] inset-y-0">
          <Image
            src={image.src}
            alt=""
            fill
            sizes="120vw"
            className="object-cover object-[30%_50%]"
          />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(6_7_11/0.1)_0%,rgb(6_7_11/0.45)_45%,rgb(6_7_11/0.92)_100%)] pin:block" />
      </div>
      <div className={inner}>
        <div
          data-j="txt"
          className="relative pin:col-span-5 pin:col-start-8 pin:bg-obsidian/90 pin:p-10 pin:[clip-path:polygon(3rem_0,100%_0,100%_100%,0_100%,0_3rem)]"
        >
          <span
            aria-hidden="true"
            data-j="num"
            className={cn(
              "pointer-events-none absolute -top-20 right-2 font-serif text-[9rem] leading-none select-none pin:-top-4 pin:right-6 pin:text-[10rem]",
              outline,
            )}
          >
            03
          </span>
          <div className="relative">
            <Head chapter={chapter} id={id} />
            <Points chapter={chapter} vertical />
          </div>
        </div>
      </div>
    </>
  );
}

/** 04 Align (porcelain): dominant architecture bleeds on the left, text between, offset inset on the right over a gold rule. */
export function ChapterAlign({
  chapter,
  image,
  inset,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  inset: ManagedImage;
  id: string;
}) {
  return (
    <>
      <Photo
        image={image}
        sizes="(min-width: 1024px) 32vw, 100vw"
        cutout="polygon(0 0, 100% 0, 100% 82%, 78% 82%, 78% 100%, 0 100%)"
        className="aspect-[16/10] w-full pin:absolute pin:inset-y-0 pin:left-0 pin:aspect-auto pin:w-[32%]"
      />
      <div className={inner}>
        <div data-j="txt" className="relative pin:col-span-4 pin:col-start-5">
          <span
            aria-hidden="true"
            data-j="num"
            className="pointer-events-none absolute -top-28 -left-2 font-serif text-[12rem] leading-none text-navy/[0.07] select-none pin:-top-44 pin:text-[18rem]"
          >
            04
          </span>
          <div className="relative">
            <Head chapter={chapter} id={id} />
            <Points chapter={chapter} vertical />
          </div>
        </div>
        <div className="mt-8 hidden w-full sm:block pin:col-span-3 pin:col-start-10 pin:mt-0">
          <Photo
            image={inset}
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="aspect-[3/4] pin:aspect-[4/5]"
          />
          <span
            aria-hidden="true"
            data-j="line"
            className="mt-4 block h-px w-full origin-left bg-gold"
          />
        </div>
      </div>
    </>
  );
}

/** 05 Develop (navy): full-bleed panorama under a left-weighted gradient; gold horizon line across the composition. */
export function ChapterDevelop({
  chapter,
  image,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  id: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className="relative aspect-[16/10] w-full overflow-hidden pin:absolute pin:inset-0 pin:aspect-auto"
      >
        <div data-j="par" className="absolute -inset-x-[9%] inset-y-0">
          <Image
            src={image.src}
            alt=""
            fill
            sizes="120vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
        <div className="absolute inset-0 bg-linear-to-b from-navy/10 via-transparent to-navy pin:bg-[linear-gradient(90deg,rgb(9_27_51/0.96)_0%,rgb(9_27_51/0.82)_38%,rgb(9_27_51/0.2)_72%,rgb(9_27_51/0.1)_100%)]" />
      </div>
      <span
        aria-hidden="true"
        data-j="line"
        className="absolute inset-x-0 bottom-[25%] hidden h-px origin-left bg-gold pin:block"
      />
      <div className={inner}>
        <div data-j="txt" className="relative pin:col-span-7">
          <span
            aria-hidden="true"
            data-j="num"
            className={cn(
              "pointer-events-none absolute -top-28 -left-3 hidden font-serif leading-none select-none pin:-top-40 pin:block pin:text-[17rem]",
              outline,
            )}
          >
            05
          </span>
          <div className="relative">
            <Head chapter={chapter} id={id} />
            <Points chapter={chapter} />
          </div>
        </div>
      </div>
    </>
  );
}
