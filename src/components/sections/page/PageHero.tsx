import Image from "next/image";

import { HeroMorphMedia } from "@/components/animation/HeroMorphMedia";
import { Container } from "@/components/ui/Container";
import type { ManagedImage } from "@/data/images";

import { PageHeroFx } from "./PageHeroFx";

interface PageHeroProps {
  id: string;
  label: string;
  /** Two lines: white serif, then antique-gold italic. */
  title: readonly [string, string];
  description: string;
  image: ManagedImage;
  /** Small editorial index of the page's sections (in-page anchors). */
  index?: ReadonlyArray<{ number: string; label: string; id: string }>;
  /** "long": smaller scale and wider measure so longer two-line titles keep to two lines. */
  titleSize?: "default" | "long";
  /** Receives the homepage hero photograph's morph (HeroMorphMedia). */
  morphTarget?: boolean;
}

/**
 * Compact internal-page hero (MB-06 foundation for every inner page).
 * Midnight navy / obsidian, ≈ 600px on desktop. Typography left; a cinematic
 * photograph occupies the right ~60%, dissolving into the field through a
 * mask gradient, framed by a fine gold hairline and corner mark. A small
 * editorial section index sits along the bottom. On small screens the
 * photograph forms a top band behind the header and the copy follows.
 */
export function PageHero({
  id,
  label,
  title,
  description,
  image,
  index,
  titleSize = "default",
  morphTarget = false,
}: PageHeroProps) {
  const long = titleSize === "long";
  const titleId = `${id}-title`;
  const plate = (
    <div
      data-page-hero="image"
      className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(180deg,#000_45%,transparent_100%)] lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_38%)]"
    >
      <div
        data-page-hero="drift"
        className="absolute inset-x-0 -top-4 -bottom-20"
      >
        <div data-page-hero="zoom" className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 62vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      {/* Navy grade so the plate sits in the palette. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_7_11/0.7)_0%,rgb(9_27_51/0.42)_35%,rgb(9_27_51/0.5)_100%)]"
      />
    </div>
  );
  return (
    <section
      id={id}
      data-tone="dark"
      aria-labelledby={titleId}
      className="relative isolate flex flex-col overflow-hidden bg-obsidian lg:min-h-[clamp(36rem,82svh,40rem)]"
    >
      {/* Photograph: top band on mobile, right ~60% from lg. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[24rem] sm:h-[28rem] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[62%]">
        {morphTarget ? <HeroMorphMedia>{plate}</HeroMorphMedia> : plate}
        {/* Framing: a gold hairline down the plate's inner edge with a corner mark. */}
        <div
          data-page-hero="frame"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
        >
          <span className="absolute top-[calc(var(--header-h)+2.5rem)] bottom-20 left-[30%] w-px bg-linear-to-b from-transparent via-gold/50 to-transparent" />
          <span className="absolute right-[var(--gutter)] bottom-20 size-10 border-r border-b border-gold/60" />
        </div>
      </div>
      {/* Left field depth (navy light upper left). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[radial-gradient(70%_90%_at_10%_30%,rgb(9_27_51/0.9)_0%,transparent_75%)]"
      />

      <Container className="flex flex-1 flex-col pt-(--header-h)">
        <div className="flex flex-1 items-center pt-[clamp(10rem,48vw,15rem)] pb-12 sm:pt-[17rem] lg:pt-14 lg:pb-12">
          <div
            className={
              long
                ? "max-w-[40rem] lg:max-w-[min(52vw,44rem)]"
                : "max-w-[36rem] lg:max-w-[min(44vw,38rem)]"
            }
          >
            <p
              data-page-hero="label"
              className="text-micro tracking-micro inline-flex items-center gap-4 font-medium text-gold uppercase"
            >
              <span
                aria-hidden="true"
                className="h-px w-10 bg-current opacity-70"
              />
              {label}
            </p>
            <h1
              id={titleId}
              className={`mt-6 font-serif ${long ? "text-[clamp(2.25rem,1.5rem+2.6vw,3.5rem)]" : "text-[clamp(2.5rem,1.6rem+3.4vw,4.5rem)]"} leading-[1.04] font-normal tracking-[-0.01em] text-white md:mt-8`}
            >
              {title.map((line, i) => (
                <span
                  key={line}
                  className="-mb-[0.1em] block overflow-hidden pb-[0.1em]"
                >
                  <span
                    data-page-hero="line"
                    className={i === 1 ? "block text-gold italic" : "block"}
                  >
                    {line}{" "}
                  </span>
                  {i === 0 ? " " : null}
                </span>
              ))}
            </h1>
            <p
              data-page-hero="copy"
              className="mt-6 max-w-[30rem] text-body-lg text-text-on-dark md:mt-8"
            >
              {description}
            </p>
          </div>
        </div>

        {index?.length ? (
          <nav
            data-page-hero="index"
            aria-label="On this page"
            className="border-t border-white/12 py-4 md:py-5"
          >
            <ol className="flex gap-x-7 gap-y-2 overflow-x-auto [scrollbar-width:none] md:flex-wrap">
              {index.map((item) => (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className="group/index inline-flex min-h-11 items-center gap-2.5 text-[0.625rem] font-medium tracking-[0.2em] text-text-on-dark uppercase transition-colors hover:text-white md:text-[0.6875rem]"
                  >
                    <span className="font-serif text-[0.8125rem] tracking-normal text-gold italic normal-case">
                      {item.number}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
      </Container>

      <PageHeroFx scopeId={id} />
    </section>
  );
}
