import Image from "next/image";

import { homeNewFuture as future, homeNewIds } from "@/data/home-new";

import { HomeNewFx } from "./HomeNewFx";

/**
 * HP-06 — Built for the Long Term. A cinematic moment between chapters.
 * Desktop with motion: the section holds while the photograph opens from a
 * small centred window to full bleed, then the heading rises into place.
 * Elsewhere the photograph is full bleed from the start and the copy
 * reveals. Navy veil, centred serif, gold italic line; no cards or buttons.
 */
export function Future() {
  const ID = homeNewIds.future;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative bg-navy"
    >
      <div
        data-hn="window"
        className="relative isolate flex min-h-[clamp(32rem,85svh,48rem)] items-center overflow-hidden lg:h-svh lg:min-h-0"
      >
        <div
          aria-hidden="true"
          data-hn="window-media"
          className="absolute inset-0 -z-10 overflow-hidden"
        >
          <div data-hn-inner className="absolute inset-0">
            <Image
              src={future.image.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: future.image.position }}
            />
          </div>
          <div className="absolute inset-0 bg-navy/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_center,rgb(9_27_51/0.65),transparent)]" />
        </div>

        <div
          data-hn="window-copy"
          className="mx-auto w-full max-w-(--container-default) px-(--gutter) py-(--section-y) text-center"
        >
          <p className="flex items-center justify-center gap-4 text-micro tracking-micro font-medium text-gold uppercase">
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
            {future.label}
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
          </p>
          <h2
            id={`${ID}-title`}
            className="mx-auto mt-9 max-w-[60rem] font-serif text-[clamp(2.75rem,1.3rem+5vw,6.5rem)] leading-[1] tracking-[-0.03em] text-white"
          >
            {future.title[0]}
            <br />
            <em className="text-[#d4bf86]">{future.title[1]}</em>
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-10 block h-px w-20 bg-gold"
          />
          <p className="mx-auto mt-8 max-w-[34rem] text-body-lg text-pearl/85">
            {future.description}
          </p>
        </div>
      </div>
      <HomeNewFx targetId={ID} />
    </section>
  );
}
