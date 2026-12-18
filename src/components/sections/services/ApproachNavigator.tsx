"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/components/animation/gsap";
import { scrollToY } from "@/components/animation/scroll";
import type { ManagedImage } from "@/data/images";
import { serviceApproach } from "@/data/services-page";
import { cn } from "@/lib/cn";

const stages = serviceApproach.stages;
const N = stages.length;
/** Same conditions as the homepage sector gallery pin. */
const PIN_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * SV-05 stage navigator.
 *
 * Desktop (fine pointer, motion allowed): the block pins below the header
 * and page scroll drives the five stage compositions horizontally (scrub);
 * the gold progress line and markers follow, and
 * the page continues after the fifth stage. Markers and previous / next
 * scroll the page to the matching stage.
 *
 * Elsewhere (touch, small screens, reduced motion): no pin; markers and
 * previous / next slide the track directly. Below md the markers stack
 * vertically. Inactive stages are inert and hidden from assistive tech.
 */
export function ApproachNavigator({
  images,
}: {
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [pinned, setPinned] = useState(false);
  const base = useId();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const st = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      const el = root.current;
      const tr = track.current;
      if (!el || !tr) return;
      const mm = gsap.matchMedia();
      mm.add(PIN_QUERY, () => {
        const headerH =
          document.querySelector<HTMLElement>("header.site-header")
            ?.offsetHeight ?? 68;
        // Slides include a 5rem gutter, so move by the measured slide width.
        const slide = () =>
          (tr.firstElementChild as HTMLElement | null)?.offsetWidth ??
          tr.offsetWidth;
        const tween = gsap.fromTo(
          tr,
          { x: 0 },
          { x: () => -slide() * (N - 1), ease: "none" },
        );
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: () => `top ${headerH + 28}`,
          end: () => `+=${window.innerHeight * 0.75 * (N - 1)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          animation: tween,
          onUpdate: (self) => {
            setProgress(self.progress);
            setActive(Math.round(self.progress * (N - 1)));
          },
        });
        st.current = trigger;
        setPinned(true);
        return () => {
          st.current = null;
          setPinned(false);
          trigger.kill();
          tween.kill();
          gsap.set(tr, { clearProps: "transform" });
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(N - 1, i));
    const trigger = st.current;
    if (trigger) {
      // Pinned: move the page; the scrub drives the stages.
      scrollToY(
        trigger.start + ((trigger.end - trigger.start) * next) / (N - 1) + 1,
      );
    } else {
      setActive(next);
      setProgress(next / (N - 1));
    }
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: N - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next, true);
  };

  return (
    <div ref={root} className="bg-pearl">
      {/* Navigator. */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute top-[1.125rem] right-[10%] left-[10%] hidden h-px bg-line md:block"
        />
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-[1.125rem] left-[10%] hidden h-px bg-gold md:block",
            !pinned &&
              "transition-[width] duration-700 ease-(--ease-editorial)",
          )}
          style={{ width: `${progress * 80}%` }}
        />
        <span
          aria-hidden="true"
          className="absolute top-[1.125rem] bottom-[1.125rem] left-[1.125rem] w-px bg-line md:hidden"
        />
        <span
          aria-hidden="true"
          className="absolute top-[1.125rem] left-[1.125rem] w-px bg-gold transition-[height] duration-700 ease-(--ease-editorial) md:hidden"
          style={{ height: `calc((100% - 2.25rem) * ${progress})` }}
        />

        <div
          role="tablist"
          aria-label="Service approach stages"
          className="relative grid gap-2 md:grid-cols-5 md:gap-0"
        >
          {stages.map((s, i) => {
            const on = i === active;
            const done = i < active;
            return (
              <button
                key={s.number}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${base}-panel-${i}`}
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group/s flex items-center gap-4 text-left md:flex-col md:gap-3 md:text-center"
              >
                <span
                  className={cn(
                    "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border font-serif text-[0.875rem] italic tabular-nums transition-colors duration-500",
                    on
                      ? "border-navy bg-navy text-gold"
                      : done
                        ? "border-gold bg-pearl text-accent"
                        : "border-line-strong bg-pearl text-fg-muted group-hover/s:border-gold",
                  )}
                >
                  {s.number}
                </span>
                <span
                  className={cn(
                    "font-serif text-[1.125rem] leading-tight transition-colors md:text-[1.1875rem]",
                    on ? "text-fg" : "text-fg/75 group-hover/s:text-fg",
                  )}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage track: one full composition per stage. */}
      <div className="mt-10 overflow-hidden md:mt-14">
        <div
          ref={track}
          className={cn(
            "flex",
            !pinned &&
              "transition-transform duration-700 ease-(--ease-editorial)",
          )}
          style={
            pinned
              ? undefined
              : { transform: `translateX(calc(-${active} * (100% + 5rem)))` }
          }
        >
          {stages.map((s, i) => {
            const on = i === active;
            const img = images[i];
            return (
              <div
                key={s.number}
                id={`${base}-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`${base}-tab-${i}`}
                aria-hidden={!on}
                inert={!on}
                className="grid w-[calc(100%+5rem)] shrink-0 gap-8 pr-20 lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)"
              >
                <div className="relative lg:col-span-5">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -left-2 font-serif text-[9rem] leading-none text-navy/[0.06] italic select-none md:text-[12rem]"
                  >
                    {s.number}
                  </span>
                  <div className="relative">
                    <p className="text-micro tracking-micro font-medium text-accent uppercase">
                      Stage {s.number} / 0{N}
                    </p>
                    <h3 className="mt-4 font-serif text-[clamp(1.875rem,1.4rem+1.6vw,2.75rem)] leading-[1.1] text-fg">
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-[28rem] text-body-lg text-fg-muted">
                      {s.body}
                    </p>
                  </div>
                </div>
                {img ? (
                  <div className="relative lg:col-span-7">
                    <div
                      className="relative aspect-[16/10] overflow-hidden bg-silver lg:aspect-[16/9]"
                      style={{
                        clipPath:
                          "polygon(0 0, 100% 0, 100% 100%, 12% 100%, 12% 90%, 0 90%)",
                      }}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        style={{ objectPosition: img.position }}
                        sizes="(min-width: 1024px) 44rem, 92vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls. */}
      <div className="mt-7 flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous stage"
          className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === N - 1}
          aria-label="Next stage"
          className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
        >
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
        <span
          className="ml-2 font-serif text-[0.9375rem] text-accent italic tabular-nums"
          aria-hidden="true"
        >
          {stages[active]!.number} <span className="text-fg-muted">/ 0{N}</span>
        </span>
        {pinned ? (
          <span className="ml-auto text-[0.6875rem] tracking-[0.16em] text-fg-muted uppercase">
            Scroll to continue
          </span>
        ) : null}
      </div>
    </div>
  );
}
