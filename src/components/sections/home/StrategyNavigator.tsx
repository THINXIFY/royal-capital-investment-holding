"use client";

import Image from "next/image";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  type Variants,
} from "motion/react";
import { Pause, Play } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import type { StrategyStage } from "@/data/home";

const AUTO_ADVANCE_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

const panel: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.35, ease, staggerChildren: 0.07 },
  },
  exit: { opacity: 0, transition: { duration: 0.2, ease } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

/**
 * Five-stage navigator (WAI-ARIA tabs, vertical, automatic activation).
 * - Left: a stage index with a gold track; the active stage's segment fills
 *   while auto-advance runs. Right: a feature panel whose contents stagger in.
 * - Arrow keys (up/down and left/right), Home and End move between stages;
 *   auto-advance never moves focus.
 * - Auto-advance (7s) runs only while in view, pauses on hover and focus,
 *   stops on any manual selection, has a visible pause/play control, and is
 *   off for reduced-motion users.
 */
export function StrategyNavigator({
  stages,
  images,
}: {
  stages: readonly StrategyStage[];
  /** One narrow photograph per stage (decorative), crossfaded with the panel. */
  images: readonly { src: string }[];
}) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(!!entry?.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const autoEnabled = autoplay && !reduced;
  const running = autoEnabled && inView && !hovered && !focused;
  const stage = stages[active] ?? stages[0];
  const last = stages.length - 1;
  const total = String(stages.length).padStart(2, "0");

  const select = (i: number) => {
    setActive(i);
    setAutoplay(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const forward = i === last ? 0 : i + 1;
    const back = i === 0 ? last : i - 1;
    const next = {
      ArrowDown: forward,
      ArrowRight: forward,
      ArrowUp: back,
      ArrowLeft: back,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  if (!stage) return null;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div
          ref={rootRef}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null))
              setFocused(false);
          }}
          className="grid gap-10 lg:grid-cols-12 lg:gap-(--grid-gap)"
        >
          {/* ── Stage index ─────────────────────────────────────────── */}
          <div className="min-w-0 bg-obsidian/45 px-2 py-2 lg:col-span-5 xl:col-span-4">
            <div
              role="tablist"
              aria-label="Investment approach stages"
              aria-orientation="vertical"
            >
              {stages.map((s, i) => {
                const selected = i === active;
                const done = i < active;
                return (
                  <button
                    key={s.number}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={cn(
                      "group/stage relative flex w-full items-baseline gap-5 border-b border-white/[0.07] py-5 pr-4 pl-6 text-left transition-colors duration-500 last:border-b-0 md:py-6",
                      selected ? "bg-navy" : "hover:bg-white/[0.03]",
                    )}
                  >
                    {/* Track: base line, completed (gold), and the active segment. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-px bg-white/12"
                    />
                    {done ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-px bg-gold/70"
                      />
                    ) : null}
                    {selected ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.5 overflow-hidden"
                      >
                        <span
                          key={`${active}-${autoEnabled}`}
                          className="block h-full w-full origin-top bg-gold"
                          style={
                            autoEnabled
                              ? {
                                  animation: `stage-progress-y ${AUTO_ADVANCE_MS}ms linear forwards`,
                                  animationPlayState: running
                                    ? "running"
                                    : "paused",
                                }
                              : undefined
                          }
                          onAnimationEnd={() =>
                            setActive((a) => (a + 1) % stages.length)
                          }
                        />
                      </span>
                    ) : null}

                    <span
                      className={cn(
                        "w-7 shrink-0 font-serif text-[0.9375rem] italic tabular-nums transition-colors duration-300",
                        selected || done ? "text-gold" : "text-text-on-dark",
                      )}
                    >
                      {s.number}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[1.0625rem] leading-snug transition-colors duration-300 md:text-[1.1875rem]",
                        selected
                          ? "text-white"
                          : "text-text-on-dark group-hover/stage:text-white",
                      )}
                    >
                      {s.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto size-1.5 shrink-0 rotate-45 self-center bg-gold transition-transform duration-500",
                        selected ? "scale-100" : "scale-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Auto-advance control (hidden when reduced motion disables it). */}
            {!reduced ? (
              <div className="mt-1 px-4">
                <button
                  type="button"
                  onClick={() => setAutoplay((v) => !v)}
                  className="inline-flex min-h-11 items-center gap-2.5 text-[0.6875rem] font-medium tracking-[0.16em] text-text-on-dark uppercase hover:text-white"
                >
                  {autoplay ? (
                    <Pause
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-3.5 text-gold"
                    />
                  ) : (
                    <Play
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-3.5 text-gold"
                    />
                  )}
                  {autoplay ? "Pause auto-advance" : "Play auto-advance"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {autoplay ? "" : "Auto-advance paused"}
                </span>
              </div>
            ) : null}
          </div>

          {/* ── Feature panel ───────────────────────────────────────── */}
          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="relative flex min-h-[26rem] min-w-0 overflow-hidden border border-white/10 bg-[rgb(255_255_255/0.045)] lg:col-span-7 xl:col-span-8"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-0.5 bg-gold"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_100%_0%,rgb(154_123_68/0.10),transparent_65%)]"
            />
            {/* Stage photograph: a narrow strip on the right edge, crossfading between stages. */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 hidden w-[26%] overflow-hidden md:block"
            >
              {images.map((img, i) => (
                <Image
                  key={img.src}
                  src={img.src}
                  alt=""
                  fill
                  sizes="18vw"
                  className={cn(
                    "object-cover transition-[opacity,scale] duration-[900ms] ease-(--ease-editorial)",
                    i === active
                      ? "scale-100 opacity-100"
                      : "scale-[1.06] opacity-0",
                  )}
                />
              ))}
              <span className="absolute inset-0 bg-linear-to-r from-navy/60 via-navy/10 to-transparent" />
              <span className="absolute inset-y-0 left-0 w-px bg-gold/60" />
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={active}
                variants={panel}
                initial="hidden"
                animate="show"
                exit="exit"
                className="relative flex min-w-0 flex-1 flex-col px-6 pt-9 pb-8 sm:px-10 md:pt-12 md:pb-10 md:pl-12 md:pr-[calc(26%+2.5rem)]"
              >
                {/* Oversized stage numeral (decorative, generated content). */}
                <m.span
                  variants={item}
                  aria-hidden="true"
                  data-numeral={stage.number}
                  className="pointer-events-none absolute right-4 -bottom-8 font-serif text-[9rem] leading-none tracking-[-0.04em] text-white/[0.045] italic select-none before:content-[attr(data-numeral)] md:right-[calc(26%+1rem)] md:-bottom-12 md:text-[15rem]"
                />

                <m.div
                  variants={item}
                  className="relative flex items-center gap-4"
                >
                  <p className="text-micro tracking-micro font-medium text-gold uppercase">
                    Stage {stage.number}
                  </p>
                  <span aria-hidden="true" className="h-px w-10 bg-gold/50" />
                  <p className="text-micro tracking-micro text-text-on-dark tabular-nums">
                    {stage.number} / {total}
                  </p>
                </m.div>
                <m.h3
                  variants={item}
                  className="relative mt-6 max-w-[30rem] font-serif text-h3 text-white"
                >
                  {stage.title}
                </m.h3>
                <m.p
                  variants={item}
                  className="relative mt-5 max-w-[36rem] text-body-lg text-text-on-dark"
                >
                  {stage.body}
                </m.p>

                <div className="relative mt-auto pt-10">
                  <m.p
                    variants={item}
                    className="text-micro tracking-micro text-text-on-dark uppercase"
                  >
                    Focus
                  </m.p>
                  <ul className="mt-4 grid gap-x-6 sm:grid-cols-3">
                    {stage.focus.map((f, fi) => (
                      <m.li
                        key={f}
                        variants={item}
                        className="border-t border-gold/35 pt-4 pb-3"
                      >
                        <span className="block font-sans text-[0.625rem] font-medium tracking-[0.2em] text-gold tabular-nums">
                          {String(fi + 1).padStart(2, "0")}
                        </span>
                        <span className="mt-2 block font-serif text-[1.0625rem] leading-snug text-white md:text-[1.125rem]">
                          {f}
                        </span>
                      </m.li>
                    ))}
                  </ul>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
