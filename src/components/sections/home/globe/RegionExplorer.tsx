"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import type { Region } from "@/data/home";
import type { ManagedImage } from "@/data/images";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

// Canvas + its dot dataset load only on the client, in their own chunk.
const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), { ssr: false });

const ease = [0.22, 1, 0.36, 1] as const;

/** Fine orbital rings around the sphere (decorative), turning very slowly. */
function Orbits() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="none"
        stroke="var(--color-navy)"
        strokeOpacity="0.08"
        strokeWidth="0.12"
      />
      <g
        className="origin-center motion-safe:animate-[orbit_180s_linear_infinite]"
        style={{ transformBox: "view-box" }}
      >
        <ellipse
          cx="50"
          cy="50"
          rx="53"
          ry="15"
          transform="rotate(-16 50 50)"
          fill="none"
          stroke="var(--color-gold)"
          strokeOpacity="0.5"
          strokeWidth="0.14"
        />
        <rect
          x="101.6"
          y="34.2"
          width="1.2"
          height="1.2"
          transform="rotate(45 102.2 34.8)"
          fill="var(--color-gold)"
        />
      </g>
      <g
        className="origin-center motion-safe:animate-[orbit_240s_linear_infinite_reverse]"
        style={{ transformBox: "view-box" }}
      >
        <ellipse
          cx="50"
          cy="50"
          rx="57"
          ry="23"
          transform="rotate(22 50 50)"
          fill="none"
          stroke="var(--color-navy)"
          strokeOpacity="0.16"
          strokeWidth="0.12"
          strokeDasharray="0.5 1.1"
        />
        <circle
          cx="5"
          cy="32"
          r="0.55"
          fill="var(--color-navy)"
          opacity="0.35"
        />
      </g>
    </svg>
  );
}

/**
 * HP-08 interactive atlas. The globe and the region navigator stay in sync:
 * selecting a region turns the globe toward it, highlights its land in gold
 * and crossfades the contextual photograph. Region controls are WAI-ARIA tabs
 * (arrow keys, Home/End); the canvas is decorative (aria-hidden), so every
 * piece of information is reachable through the controls. A static SVG
 * (server-rendered `fallback`) shows until the canvas has drawn, and remains
 * if canvas rendering is unavailable.
 *
 * Layout: intro upper left, navigator and panel beneath it, the globe large
 * on the right. Small screens: intro → globe → navigator → panel.
 */
export function RegionExplorer({
  regions,
  images,
  intro,
  fallback,
}: {
  regions: readonly Region[];
  images: Record<Region["code"], ManagedImage>;
  intro: ReactNode;
  fallback: ReactNode;
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const region = regions[active] ?? regions[0];
  const onReady = useCallback(() => setReady(true), []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = regions.length - 1;
    const next = {
      ArrowRight: i === last ? 0 : i + 1,
      ArrowDown: i === last ? 0 : i + 1,
      ArrowLeft: i === 0 ? last : i - 1,
      ArrowUp: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  if (!region) return null;
  const image = images[region.code];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-(--grid-gap) lg:gap-y-0">
      <div className="min-w-0 lg:col-span-5 lg:row-start-1">{intro}</div>

      {/* Globe: dominant, right on desktop; directly after the heading on small screens. */}
      <div
        data-fx="reveal"
        className="relative mx-auto w-full max-w-[24rem] sm:max-w-[30rem] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:max-w-[42rem] lg:self-center lg:pl-6"
      >
        <div className="relative aspect-square">
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              ready ? "opacity-0" : "opacity-100",
            )}
          >
            {fallback}
          </div>
          <div
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              ready ? "opacity-100" : "opacity-0",
            )}
          >
            <GlobeCanvas
              activeRegion={region.code}
              focus={region.center}
              reducedMotion={reduced}
              onReady={onReady}
            />
          </div>
          <Orbits />
        </div>
        <p className="mt-3 flex items-center justify-center gap-3 text-[0.625rem] tracking-[0.2em] text-fg-muted uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
          {reduced
            ? "Select a region to explore"
            : "Drag to rotate · select a region"}
        </p>
      </div>

      {/* Navigator + editorial panel (min-w-0: the scrollable tablist must not widen the track). */}
      <div
        data-fx="reveal"
        className="min-w-0 lg:col-span-5 lg:row-start-2 lg:mt-10"
      >
        <div
          role="tablist"
          aria-label="Regional perspectives"
          className="-mx-(--gutter) flex overflow-x-auto border-b border-line px-(--gutter) [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:border-b-0 lg:px-0"
        >
          {regions.map((r, i) => {
            const selected = i === active;
            return (
              <button
                key={r.code}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group relative flex shrink-0 items-center gap-3 py-3.5 pr-5 text-left transition-colors duration-300 lg:gap-5 lg:border-t lg:border-line lg:py-3 lg:pr-0",
                  selected ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                <span className="font-serif text-[0.8125rem] text-accent italic tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.6875rem] font-medium tracking-[0.16em] whitespace-nowrap uppercase lg:text-xs">
                  {r.name}
                </span>
                {/* Selected: a gold rule extends toward the globe (desktop); underline on small screens. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold transition-transform duration-500 ease-(--ease-editorial) lg:static lg:ml-auto lg:block lg:h-px lg:w-24",
                    selected
                      ? "scale-x-100"
                      : "scale-x-0 lg:group-hover:scale-x-25",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="grid grid-cols-[minmax(0,8.5rem)_1fr] gap-5 border-t border-line pt-6 sm:grid-cols-[11rem_1fr] sm:gap-6"
        >
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              {/* Contextual photograph: crossfades (both layers overlap briefly). */}
              <figure className="relative aspect-[10/7] self-start overflow-hidden bg-obsidian">
                <AnimatePresence initial={false}>
                  <m.div
                    key={region.code}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: { duration: 0.9, ease },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.6 } }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 640px) 11rem, 8.5rem"
                      className="object-cover"
                    />
                  </m.div>
                </AnimatePresence>
              </figure>

              <div className="min-h-[7.5rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={region.code}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.45, ease },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  >
                    <h3 className="font-serif text-h4 text-fg">
                      {region.name}
                    </h3>
                    <p className="mt-2.5 text-body text-fg-muted">
                      {region.body}
                    </p>
                  </m.div>
                </AnimatePresence>
              </div>
            </MotionConfig>
          </LazyMotion>
        </div>
      </div>
    </div>
  );
}
