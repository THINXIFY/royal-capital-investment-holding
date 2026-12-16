"use client";

import { getImageProps } from "next/image";
import { useRouter } from "next/navigation";
import { useRef, type MouseEvent } from "react";

import { Button } from "@/components/ui/Button";
import { routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { investmentsImages } from "@/data/images";
import { HERO_MORPH_TYPE, markHeroMorph } from "@/lib/hero-morph";

import { Magnetic } from "./Magnetic";

/** Must match PageHero's <Image fill sizes> so the browser picks the same file. */
const DESTINATION_SIZES = "(min-width: 1024px) 62vw, 100vw";
/** Longest wait for the destination photo before navigating anyway. */
const MAX_WAIT_MS = 700;

/**
 * Hero calls to action. "Explore investments" opens /investments with the
 * shared-element morph: the hero photograph flies into the investments
 * hero. The destination photo is warmed on hover/focus and awaited briefly
 * on click, so the morph lands on a loaded image rather than an empty frame.
 * Modified clicks (new tab etc.) keep the plain link behaviour. Both buttons
 * are magnetic on fine pointers.
 */
export function HeroActions() {
  const router = useRouter();
  const warm = useRef<Promise<void> | null>(null);

  const preload = () => {
    if (!warm.current) {
      const { props } = getImageProps({
        src: investmentsImages.hero.src,
        alt: "",
        fill: true,
        sizes: DESTINATION_SIZES,
      });
      const img = new Image();
      img.sizes = props.sizes ?? DESTINATION_SIZES;
      if (props.srcSet) img.srcset = props.srcSet;
      img.src = props.src;
      warm.current = img.decode().catch(() => undefined);
    }
    return warm.current;
  };

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
      return;
    e.preventDefault();
    markHeroMorph();
    const timeout = new Promise<void>((r) => setTimeout(r, MAX_WAIT_MS));
    void Promise.race([preload(), timeout]).then(() => {
      markHeroMorph();
      router.push(routes.investments, { transitionTypes: [HERO_MORPH_TYPE] });
    });
  };

  return (
    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-11">
      <div data-hero-anim="cta">
        <Magnetic>
          <Button
            href={routes.investments}
            arrow
            transitionTypes={[HERO_MORPH_TYPE]}
            onClick={onClick}
            onPointerEnter={preload}
            onFocus={preload}
            className="w-full sm:w-auto"
          >
            Explore investments
          </Button>
        </Magnetic>
      </div>
      <div data-hero-anim="cta">
        <Magnetic>
          <Button
            href={`#${homeSectionIds.overview}`}
            variant="outline"
            className="w-full sm:w-auto"
          >
            Our company
          </Button>
        </Magnetic>
      </div>
    </div>
  );
}
