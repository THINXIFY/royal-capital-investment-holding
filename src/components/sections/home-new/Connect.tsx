import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { homeNewConnect as connect, homeNewIds } from "@/data/home-new";

import { HomeNewFx } from "./HomeNewFx";

/**
 * HP-08 — Let's Connect (compact). A photograph of contemporary
 * architecture at dusk under a deep navy grade with a warm gold glow; a
 * framed glass panel on top. Desktop: crown, label and heading on the left,
 * a fine gold divider, then the copy and buttons on the right. Smaller
 * screens: one centred column. No form (the Contact page handles enquiries).
 *
 * Motion (HomeNewFx): the photograph settles from a slight zoom while the
 * section scrolls; on entry the frame draws side by side, the corner
 * ornaments appear, then crown → label → heading lines → divider → copy →
 * buttons, and a soft light passes across the panel once. Without
 * JavaScript or with reduced motion everything is simply shown.
 */
export function Connect() {
  const ID = homeNewIds.connect;
  const corner =
    "absolute z-10 size-2.5 rotate-45 border border-gold bg-navy md:size-3";
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy py-[clamp(4rem,2.5rem+5vw,6.5rem)]"
    >
      {/* Background photograph and grade */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div data-hn="zoom" className="absolute inset-0">
          <Image
            src={connect.image.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: connect.image.position }}
          />
        </div>
        <div className="absolute inset-0 bg-navy/65" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,color-mix(in_oklab,var(--color-gold)_20%,transparent),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(6_7_11/0.65)_100%)]" />
      </div>

      <Container>
        <div data-hn="sequence" className="relative mx-auto max-w-[68rem]">
          {/* Corner ornaments overhang the frame. */}
          {[
            "-top-1.5 -left-1.5",
            "-top-1.5 -right-1.5",
            "-right-1.5 -bottom-1.5",
            "-bottom-1.5 -left-1.5",
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              data-hn-seq="corner"
              className={`${corner} ${pos}`}
            />
          ))}

          <div className="relative grid gap-8 overflow-hidden bg-navy/45 px-6 py-11 text-center shadow-[0_50px_100px_-50px_rgb(0_0_0/0.85)] backdrop-blur-[6px] sm:px-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,20rem)] lg:items-center lg:gap-10 xl:gap-14 lg:px-16 lg:py-14 lg:text-left">
            {/* Frame: four sides, drawn in sequence */}
            <span
              aria-hidden="true"
              data-hn-side="t"
              className="absolute inset-x-0 top-0 h-px bg-gold/60"
            />
            <span
              aria-hidden="true"
              data-hn-side="r"
              className="absolute inset-y-0 right-0 w-px bg-gold/60"
            />
            <span
              aria-hidden="true"
              data-hn-side="b"
              className="absolute inset-x-0 bottom-0 h-px bg-gold/60"
            />
            <span
              aria-hidden="true"
              data-hn-side="l"
              className="absolute inset-y-0 left-0 w-px bg-gold/60"
            />
            {/* Soft light that passes across once */}
            <span
              aria-hidden="true"
              data-hn-seq="sweep"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/[0.07] to-transparent opacity-0"
            />

            {/* Left: crown, label, heading */}
            <div className="relative">
              <div className="flex flex-col items-center gap-4 lg:flex-row lg:gap-5">
                <Image
                  data-hn-seq="crown"
                  src="/brand/crown.webp"
                  alt=""
                  width={720}
                  height={466}
                  sizes="64px"
                  className="h-8 w-auto"
                />
                <p
                  data-hn-seq="label"
                  className="text-micro tracking-micro font-medium text-gold uppercase"
                >
                  {connect.label}
                </p>
              </div>
              <h2
                id={`${ID}-title`}
                className="mt-6 font-serif text-[clamp(1.875rem,1.35rem+1.9vw,2.5rem)] leading-[1.1] lg:text-[clamp(2rem,2.6vw,2.625rem)] lg:whitespace-nowrap tracking-[-0.02em] text-white"
              >
                <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <span data-hn-seq="line" className="block">
                    {connect.title[0]}
                  </span>
                </span>
                <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                  <span data-hn-seq="line" className="block">
                    <em className="text-[#d4bf86]">{connect.title[1]}</em>
                  </span>
                </span>
              </h2>
            </div>

            {/* Divider: horizontal on small screens, vertical on desktop */}
            <span
              aria-hidden="true"
              data-hn-seq="rule"
              className="relative mx-auto flex w-32 items-center gap-3 lg:hidden"
            >
              <span className="h-px flex-1 bg-gold/70" />
              <span className="size-1.5 rotate-45 bg-gold" />
              <span className="h-px flex-1 bg-gold/70" />
            </span>
            <span
              aria-hidden="true"
              data-hn-seq="vrule"
              className="relative hidden h-36 w-px bg-gold/50 lg:block"
            >
              <span className="absolute top-1/2 left-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-gold" />
            </span>

            {/* Right: copy and actions */}
            <div className="relative">
              <p
                data-hn-seq="copy"
                className="mx-auto max-w-[30rem] text-body text-pearl/80 lg:mx-0"
              >
                {connect.description}
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-x-8 gap-y-4 sm:flex-row lg:flex-col lg:items-start lg:justify-start lg:gap-y-3">
                <div data-hn-seq="action" className="w-full sm:w-auto">
                  <Button
                    href={connect.primary.href}
                    arrow
                    className="w-full sm:w-auto"
                  >
                    {connect.primary.label}
                  </Button>
                </div>
                <div data-hn-seq="action">
                  <Button href={connect.secondary.href} variant="text" arrow>
                    {connect.secondary.label}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <HomeNewFx targetId={ID} />
    </section>
  );
}
