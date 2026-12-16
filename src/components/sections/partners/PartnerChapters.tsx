import Image from "next/image";

import type { ManagedImage } from "@/data/images";
import { partnershipJourney } from "@/data/partners";
import { cn } from "@/lib/cn";

type Chapter = (typeof partnershipJourney.chapters)[number];

/*
 * Partnership gallery chapters (≈ 88% of the viewport each in the desktop
 * pin, so the next chapter is always in view; stacked elsewhere). A
 * continuous gold rail (HorizontalJourney) runs across the whole gallery
 * at ~17% height; chapter content keeps clear of it and of the bars.
 * Pale watermark numerals are CSS content (decorative, not read as text).
 * Motion hooks: num · txt · par · pan · mask · reveal · line.
 */

const outline =
  "text-transparent [-webkit-text-stroke:1px_rgb(161_138_80/0.6)]";
const inner =
  "relative flex w-full flex-col px-(--gutter) py-10 pin:grid pin:h-full pin:grid-cols-12 pin:items-center pin:gap-8 pin:px-[4.5vw] pin:pt-[calc((100svh-var(--header-h))*0.17+1.75rem)] pin:pb-32";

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
        {chapter.category}
      </p>
      <h3
        id={id}
        data-j="reveal"
        className="mt-4 font-serif text-[clamp(2.25rem,1.4rem+2.6vw,4rem)] leading-[1.02] text-fg"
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
  className,
}: {
  chapter: Chapter;
  className?: string;
}) {
  return (
    <ul data-j="reveal" className={cn("mt-6 flex flex-wrap gap-2", className)}>
      {chapter.points.map((p) => (
        <li
          key={p}
          className="border border-gold/45 px-3 py-1.5 text-[0.8125rem] text-fg"
        >
          {p}
        </li>
      ))}
    </ul>
  );
}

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

/** 01 Investment (navy): text left, tall skybridge photograph right with a stepped cutout and a small detail inset. */
export function ChapterInvestment({
  chapter,
  image,
  detail,
  id,
}: {
  chapter: Chapter;
  image: ManagedImage;
  detail: ManagedImage;
  id: string;
}) {
  return (
    <div className={inner}>
      <div data-j="txt" className="relative pin:col-span-5">
        <span
          aria-hidden="true"
          data-j="num"
          className={cn(
            "pointer-events-none absolute -top-24 -left-3 font-serif text-[11rem] leading-none select-none pin:-top-36 pin:text-[16rem]",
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
      <div className="relative mt-8 pin:col-span-6 pin:col-start-7 pin:mt-0 pin:h-full">
        <Photo
          image={image}
          sizes="(min-width: 1024px) 40vw, 92vw"
          cutout="polygon(0 0, 100% 0, 100% 100%, 22% 100%, 22% 88%, 0 88%)"
          className="aspect-[16/10] pin:absolute pin:inset-y-0 pin:right-0 pin:aspect-auto pin:w-[82%]"
        />
        <div className="absolute bottom-[4%] left-0 hidden w-[30%] outline-8 outline-navy pin:block">
          <Photo image={detail} sizes="14vw" className="aspect-square" />
        </div>
      </div>
    </div>
  );
}

/** 02 Corporate (pearl): mirrored — large interior left with a portrait inset stepping over its edge; text right. */
export function ChapterCorporate({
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
    <div className={inner}>
      <div className="relative pin:col-span-7 pin:h-full">
        <Photo
          image={image}
          sizes="(min-width: 1024px) 50vw, 92vw"
          className="aspect-[16/10] pin:absolute pin:inset-y-0 pin:left-0 pin:aspect-auto pin:w-[86%]"
        />
        <div className="absolute right-0 bottom-[8%] hidden w-[30%] outline-8 outline-pearl pin:block">
          <Photo image={inset} sizes="16vw" className="aspect-[4/5]" />
        </div>
      </div>
      <div data-j="txt" className="relative mt-10 pin:col-span-5 pin:mt-0">
        <span
          aria-hidden="true"
          data-j="num"
          data-n="02"
          className="before:content-[attr(data-n)] pointer-events-none absolute -top-28 right-0 font-serif text-[12rem] leading-none text-navy/[0.07] select-none pin:-top-40 pin:text-[17rem]"
        />
        <div className="relative">
          <Head chapter={chapter} id={id} />
          <Points chapter={chapter} />
        </div>
      </div>
    </div>
  );
}

/** 03 International (obsidian): immersive panorama panning slowly, fine meridian lines, dark editorial panel. */
export function ChapterInternational({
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
        <div data-j="pan" className="absolute inset-y-0 left-0 w-[118%]">
          <Image
            src={image.src}
            alt=""
            fill
            sizes="110vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(6_7_11/0.2)_0%,rgb(6_7_11/0.45)_45%,rgb(6_7_11/0.9)_100%)] pin:block" />
        {/* Fine geographical lines. */}
        <svg
          className="absolute inset-0 hidden size-full pin:block"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          fill="none"
        >
          {[120, 260, 400].map((cx) => (
            <ellipse
              key={cx}
              cx={cx}
              cy="300"
              rx="190"
              ry="420"
              stroke="#a18a50"
              strokeOpacity="0.18"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path
            d="M0 330 Q500 290 1000 330"
            stroke="#a18a50"
            strokeOpacity="0.22"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className={inner}>
        <div
          data-j="txt"
          className="relative bg-obsidian p-0 pin:col-span-6 pin:col-start-7 pin:bg-obsidian/90 pin:px-10 pin:py-8 pin:[clip-path:polygon(3rem_0,100%_0,100%_100%,0_100%,0_3rem)]"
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
            <Points chapter={chapter} className="pin:mt-5" />
          </div>
        </div>
      </div>
    </>
  );
}

/** 04 Strategic (porcelain): asymmetric mosaic — dominant architecture, text between, inset; a gold line leads onward. */
export function ChapterStrategic({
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
    <div className={inner}>
      <Photo
        image={image}
        sizes="(min-width: 1024px) 28vw, 92vw"
        cutout="polygon(0 0, 100% 0, 100% 84%, 78% 84%, 78% 100%, 0 100%)"
        className="aspect-[16/10] pin:col-span-4 pin:aspect-auto pin:h-full"
      />
      <div data-j="txt" className="relative mt-10 pin:col-span-4 pin:mt-0">
        <span
          aria-hidden="true"
          data-j="num"
          data-n="04"
          className="before:content-[attr(data-n)] pointer-events-none absolute -top-28 -left-2 font-serif text-[12rem] leading-none text-navy/[0.07] select-none pin:-top-40 pin:text-[17rem]"
        />
        <div className="relative">
          <Head chapter={chapter} id={id} />
          <Points chapter={chapter} />
        </div>
      </div>
      <div className="mt-8 hidden w-full sm:block pin:col-span-4 pin:mt-0 pin:self-end pin:pb-6">
        <Photo
          image={inset}
          sizes="(min-width: 1024px) 26vw, 50vw"
          className="aspect-[9/7]"
        />
        <span
          aria-hidden="true"
          data-j="line"
          className="mt-4 block h-px w-full origin-left bg-gold"
        />
      </div>
    </div>
  );
}
