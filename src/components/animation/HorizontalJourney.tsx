"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/cn";

import { gsap, ScrollTrigger, useGSAP } from "./gsap";
import { scrollToY } from "./scroll";

export type JourneyTheme = "navy" | "pearl" | "dark" | "porcelain";

export interface JourneyItem {
  number: string;
  /** Short selector label, e.g. "Identify". */
  name: string;
  theme: JourneyTheme;
  /** Optional longer caption shown in the bottom bar (e.g. a partnership category). */
  caption?: string;
}

/** Must match the `pin` CSS variant in globals.css. */
const PIN_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const THEME_BG: Record<JourneyTheme, string> = {
  navy: "bg-navy",
  pearl: "bg-pearl",
  dark: "bg-obsidian",
  porcelain: "bg-porcelain",
};
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Pinned horizontal journey (shared by /strategy and /partners).
 *
 * Desktop (`pin`: JS, ≥1024px, fine pointer, motion allowed): the frame
 * pins below the header at full remaining height; vertical scroll drives
 * the track horizontally (smooth scrub). Variants:
 *   full    — one chapter per viewport (strategy);
 *   gallery — chapters ≈ 88% of the viewport with a gap, so the next one
 *             is always peeking in, joined by a continuous gold line that
 *             draws as the gallery advances (partners).
 * Floating bars adopt the active chapter's tone over a soft veil. Chapter
 * layers are scrubbed against the horizontal tween (containerAnimation),
 * so every effect runs in both directions:
 *   data-j="num" | "txt" | "par" | "pan" | "mask" | "reveal" | "line"
 * Chapter positions are measured from the DOM, so selectors and previous /
 * next land exactly in either variant. Nothing intercepts wheel or global
 * keys; no snapping.
 *
 * Touch / smaller screens: native horizontal swipe with scroll snapping.
 * Reduced motion and no JavaScript: stacked chapters (CSS).
 */
export function HorizontalJourney({
  items,
  navLabel,
  regionLabel,
  idPrefix,
  variant = "full",
  pace = 0.62,
  children,
}: {
  items: readonly JourneyItem[];
  navLabel: string;
  regionLabel: string;
  /** Chapter heading ids are `${idPrefix}-${number}`. */
  idPrefix: string;
  variant?: "full" | "gallery";
  /** Vertical scroll per pixel of horizontal travel. */
  pace?: number;
  children: ReactNode[];
}) {
  const N = items.length;
  const frame = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const st = useRef<ScrollTrigger | null>(null);
  const stops = useRef<number[]>([]);
  const selectors = useRef<Array<HTMLButtonElement | null>>([]);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const gallery = variant === "gallery";

  const nearest = (p: number) => {
    const s = stops.current;
    if (!s.length) return Math.round(p * (N - 1));
    let best = 0;
    s.forEach((v, i) => {
      if (Math.abs(v - p) < Math.abs((s[best] ?? 0) - p)) best = i;
    });
    return best;
  };

  useGSAP(
    () => {
      const fr = frame.current;
      const tr = track.current;
      if (!fr || !tr) return;
      const mm = gsap.matchMedia();
      mm.add(PIN_QUERY, () => {
        const viewport = tr.parentElement as HTMLElement;
        const chapterEls = () =>
          Array.from(tr.querySelectorAll<HTMLElement>(":scope > article"));
        const distance = () =>
          Math.max(0, tr.scrollWidth - viewport.clientWidth);
        const measure = () => {
          const d = distance();
          stops.current = chapterEls().map((c) =>
            d ? Math.min(1, c.offsetLeft / d) : 0,
          );
        };
        const headerH = () =>
          document.querySelector<HTMLElement>("header.site-header")
            ?.offsetHeight ?? 68;

        const tween = gsap.to(tr, { x: () => -distance(), ease: "none" });
        const trigger = ScrollTrigger.create({
          trigger: fr,
          start: () => `top ${headerH()}`,
          end: () => `+=${distance() * pace}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
          animation: tween,
          onRefresh: measure,
          onUpdate: (self) => {
            setProgress(self.progress);
            setActive(nearest(self.progress));
          },
        });
        measure();
        st.current = trigger;
        setPinned(true);

        // Continuous gallery line: draws across the whole track as it advances.
        const rail = tr.querySelector<HTMLElement>('[data-j="rail"]');
        if (rail)
          gsap.fromTo(
            rail,
            { scaleX: () => viewport.clientWidth / tr.scrollWidth },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: fr,
                start: () => `top ${headerH()}`,
                end: () => `+=${distance() * pace}`,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            },
          );

        chapterEls().forEach((ch, i) => {
          const q = (k: string) =>
            Array.from(ch.querySelectorAll<HTMLElement>(`[data-j="${k}"]`));
          const across = {
            trigger: ch,
            containerAnimation: tween,
            start: "left right",
            end: "right left",
            scrub: true,
          };
          const arrive = (start: string, end: string) => ({
            trigger: ch,
            containerAnimation: tween,
            start,
            end,
            scrub: true,
          });

          const num = q("num");
          if (num.length)
            gsap.fromTo(
              num,
              { x: 220 },
              { x: -220, ease: "none", scrollTrigger: across },
            );
          const txt = q("txt");
          if (txt.length)
            gsap.fromTo(
              txt,
              { x: 90 },
              { x: -90, ease: "none", scrollTrigger: across },
            );
          const par = q("par");
          if (par.length)
            gsap.fromTo(
              par,
              { xPercent: 7, scale: 1.08 },
              { xPercent: -7, scale: 1, ease: "none", scrollTrigger: across },
            );
          const pan = q("pan");
          if (pan.length)
            gsap.fromTo(
              pan,
              { xPercent: 0 },
              { xPercent: -12, ease: "none", scrollTrigger: across },
            );

          const line = q("line");
          if (line.length)
            gsap.fromTo(
              line,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger:
                  i === 0
                    ? arrive("left left", "right 45%")
                    : arrive("left 80%", "left 10%"),
              },
            );

          if (i === 0) return; // The first chapter is already in view.
          const mask = q("mask");
          if (mask.length)
            gsap.fromTo(
              mask,
              { clipPath: "inset(0% 0% 0% 100%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                ease: "none",
                scrollTrigger: arrive("left 100%", "left 30%"),
              },
            );
          const reveal = q("reveal");
          if (reveal.length)
            gsap.fromTo(
              reveal,
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                stagger: 0.12,
                ease: "none",
                scrollTrigger: arrive("left 72%", "left 22%"),
              },
            );
        });

        return () => {
          st.current = null;
          stops.current = [];
          setPinned(false);
          gsap.set(tr, { clearProps: "transform" });
        };
      });
      return () => mm.revert();
    },
    { scope: frame },
  );

  // Touch / small screens: follow the native scroller.
  const onScroll = useCallback(() => {
    const tr = track.current;
    if (!tr || st.current) return;
    const max = tr.scrollWidth - tr.clientWidth;
    if (max <= 0) return;
    const p = tr.scrollLeft / max;
    setProgress(p);
    setActive(Math.round(p * (N - 1)));
  }, [N]);
  useEffect(() => {
    const tr = track.current;
    if (!tr) return;
    tr.addEventListener("scroll", onScroll, { passive: true });
    return () => tr.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(N - 1, i));
    const trigger = st.current;
    if (trigger) {
      const p = stops.current[next] ?? next / (N - 1);
      scrollToY(trigger.start + (trigger.end - trigger.start) * p + 1);
    } else if (track.current) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      track.current.scrollTo({
        left: next * track.current.clientWidth,
        behavior: reduced ? "auto" : "smooth",
      });
    }
    if (focus) selectors.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: N - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next, true);
  };

  const current = items[active]!;
  const barTone = pinned ? current.theme : "navy";
  const navHidden = "motion-reduce:hidden [html:not(.js)_&]:hidden";
  const bar =
    "transition-[background-color,color] duration-500 ease-(--ease-editorial)";

  return (
    <div
      ref={frame}
      className={cn(
        "relative flex flex-col bg-navy pin:block pin:h-[calc(100svh-var(--header-h))]",
        gallery && "pin:bg-obsidian",
      )}
    >
      {/* Top bar. */}
      <div
        data-tone={barTone}
        className={cn(
          "relative z-20 pin:absolute pin:inset-x-0 pin:top-0 pin:bg-linear-to-b pin:from-surface/95 pin:via-surface/70 pin:to-transparent pin:pb-6",
          bar,
          navHidden,
        )}
      >
        <div className="mx-auto flex w-full max-w-(--container-default) items-center justify-between px-(--gutter) py-4 pin:py-5">
          <p className="flex items-center gap-3 text-micro tracking-micro font-medium text-accent uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            {navLabel}
          </p>
          <p
            className="font-serif text-[1.0625rem] text-accent italic tabular-nums"
            aria-live="polite"
          >
            <span className="sr-only">Chapter </span>
            {pad(active + 1)}
            <span className="text-fg-muted"> / {pad(N)}</span>
          </p>
        </div>
      </div>

      {/* Viewport + track. */}
      <div className="relative min-h-0 flex-1 overflow-hidden pin:absolute pin:inset-0">
        <div
          ref={track}
          role="region"
          aria-label={regionLabel}
          tabIndex={0}
          className={cn(
            "relative flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain outline-offset-[-3px] [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-gold [&::-webkit-scrollbar]:hidden",
            "pin:snap-none pin:overflow-visible pin:will-change-transform",
            gallery && "pin:gap-[2vw]",
            "motion-reduce:snap-none motion-reduce:flex-col motion-reduce:overflow-visible",
            "[html:not(.js)_&]:snap-none [html:not(.js)_&]:flex-col [html:not(.js)_&]:overflow-visible",
          )}
        >
          {gallery ? (
            <span
              aria-hidden="true"
              data-j="rail"
              className="pointer-events-none absolute top-[17%] left-0 z-10 hidden h-px w-full origin-left bg-gold/80 pin:block"
            />
          ) : null}
          {children.map((child, i) => {
            const it = items[i]!;
            return (
              <article
                key={it.number}
                aria-labelledby={`${idPrefix}-${it.number}`}
                aria-roledescription="chapter"
                data-tone={it.theme}
                className={cn(
                  "relative w-full shrink-0 snap-start overflow-hidden pin:h-full",
                  gallery && "pin:w-[88%]",
                  THEME_BG[it.theme],
                )}
              >
                {child}
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom bar: progress, chapter selectors, current caption, previous / next. */}
      <div
        data-tone={barTone}
        className={cn(
          "relative z-20 pin:absolute pin:inset-x-0 pin:bottom-0 pin:bg-linear-to-t pin:from-surface pin:via-surface/90 pin:to-transparent pin:pt-10",
          bar,
          navHidden,
        )}
      >
        <div className="mx-auto w-full max-w-(--container-default) px-(--gutter) pt-3 pb-4 pin:pb-6">
          <div aria-hidden="true" className="relative h-px bg-line">
            <span
              className="absolute inset-y-0 left-0 bg-gold"
              style={{ width: `${progress * 100}%` }}
            />
            {items.map((c, i) => (
              <span
                key={c.number}
                className={cn(
                  "absolute top-1/2 size-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-300",
                  i <= active
                    ? "border-gold bg-gold"
                    : "border-line-strong bg-surface",
                )}
                style={{ left: `${(i / (N - 1)) * 100}%` }}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-4">
            <div
              role="group"
              aria-label={`${navLabel}: chapters`}
              className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none] md:gap-2"
            >
              {items.map((c, i) => {
                const on = i === active;
                return (
                  <button
                    key={c.number}
                    ref={(el) => {
                      selectors.current[i] = el;
                    }}
                    type="button"
                    aria-current={on ? "step" : undefined}
                    onClick={() => go(i)}
                    onKeyDown={(e) => onKey(e, i)}
                    className={cn(
                      "flex min-h-11 shrink-0 items-center gap-2 px-2 text-[0.6875rem] font-medium tracking-[0.14em] uppercase transition-colors",
                      on ? "text-fg" : "text-fg-muted hover:text-fg",
                    )}
                  >
                    <span className="sr-only">Chapter </span>
                    <span
                      className={cn(
                        "font-serif text-[0.9375rem] tracking-normal normal-case italic tabular-nums",
                        on && "text-accent",
                      )}
                    >
                      {c.number}
                    </span>
                    <span className="hidden md:inline">{c.name}</span>
                    <span className="sr-only md:hidden">{c.name}</span>
                  </button>
                );
              })}
            </div>
            <p
              className="hidden font-serif text-[1.125rem] text-fg italic lg:block"
              aria-hidden="true"
            >
              {current.caption ?? current.name}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Previous chapter"
                className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === N - 1}
                aria-label="Next chapter"
                className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
              >
                <ArrowRight aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
