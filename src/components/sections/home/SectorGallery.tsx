"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/components/animation/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

/**
 * Horizontal investment gallery (no automatic cycling).
 * - Native horizontal scrolling with scroll-snap: touch swipe, trackpad and
 *   keyboard (the track is a focusable region) work without custom physics.
 * - Mouse drag on fine pointers, with snap suspended while dragging.
 * - Previous / next move by one card; a minimal progress line and a
 *   "01–03 / 09" counter reflect the visible range.
 * - Desktop with motion allowed (≥ 1024px, fine pointer): the section pins
 *   and vertical scrolling drives the row horizontally from first to last
 *   card, then releases to the next section. It scrubs the track's native
 *   scrollLeft, so the counter, progress line and buttons stay in sync;
 *   the buttons then move the page by one card's worth of scroll.
 * Cards are rendered by the server and passed in as children (`<li>`s).
 */

const PIN_QUERY =
  "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
/** Control colours per surface. "dark" is the homepage sector band (unchanged). */
const controlTone = {
  dark: {
    counter: "text-white",
    total: "text-white/60",
    track: "bg-white/15",
    button:
      "border-white/25 text-white hover:border-gold hover:bg-gold hover:text-obsidian disabled:border-white/10 disabled:text-white/30",
  },
  light: {
    counter: "text-fg",
    total: "text-fg-muted",
    track: "bg-line",
    button:
      "border-line-strong text-fg hover:border-gold hover:bg-gold hover:text-obsidian disabled:border-line disabled:text-fg/30",
  },
} as const;

export function SectorGallery({
  count,
  label,
  children,
  pin = true,
  tone = "dark",
  itemLabel = "sectors",
  bleedClassName = "mr-[calc(50%-50vw)]",
  pinAlign = "center",
  pinBleed = true,
}: {
  count: number;
  label: string;
  children: ReactNode;
  /** Pin and scrub horizontally on desktop (homepage). Off: a plain drag/swipe gallery. */
  pin?: boolean;
  tone?: keyof typeof controlTone;
  /** Used in the live counter ("Showing <itemLabel> 01–02 / 04"). */
  itemLabel?: string;
  /** How the track bleeds to the viewport edge from its column. */
  bleedClassName?: string;
  /**
   * Where the pinned section sits. "center": the section is centred in the
   * viewport (homepage). "gallery": the gallery itself (cards + controls) is
   * centred in the space below the fixed header, for sections taller than
   * the viewport.
   */
  pinAlign?: "center" | "gallery";
  /** While pinned, also bleed to the left viewport edge (full-width galleries only). */
  pinBleed?: boolean;
}) {
  const t = controlTone[tone];
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [progress, setProgress] = useState(0);
  const [range, setRange] = useState<[number, number]>([1, Math.min(3, count)]);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pinned, setPinned] = useState(false);
  const pinRef = useRef<ScrollTrigger | null>(null);
  const id = useId();

  useGSAP(() => {
    const track = trackRef.current;
    const section = track?.closest("section");
    if (!pin || !track || !section) return;
    const mm = gsap.matchMedia();
    // Gallery-aligned pins need the whole gallery to fit below the header.
    const query =
      pinAlign === "gallery"
        ? `${PIN_QUERY} and (min-height: 640px)`
        : PIN_QUERY;
    mm.add(query, () => {
      const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
      // Layout offset of the gallery inside the section (ignores transforms).
      const galleryOffset = () => {
        let y = 0;
        let el: HTMLElement | null = rootRef.current;
        while (el && el !== section) {
          y += el.offsetTop;
          const parent = el.offsetParent as HTMLElement | null;
          if (parent && !section.contains(parent) && parent !== section) break;
          el = parent;
        }
        return y;
      };
      const start = () => {
        if (pinAlign === "center") return "center center";
        const header =
          document.querySelector<HTMLElement>("header.site-header")
            ?.offsetHeight ?? 0;
        const height = rootRef.current?.offsetHeight ?? 0;
        const free = window.innerHeight - header;
        const top = header + Math.max(0, (free - height) / 2);
        return `top ${Math.round(top - galleryOffset())}px`;
      };
      const st = ScrollTrigger.create({
        trigger: section,
        start,
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          track.scrollLeft = self.progress * distance();
        },
      });
      pinRef.current = st;
      setPinned(true);
      return () => {
        pinRef.current = null;
        setPinned(false);
        st.kill();
      };
    });
    return () => mm.revert();
  });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    setProgress(max > 0 ? left / max : 1);
    setAtStart(left <= 2);
    setAtEnd(left >= max - 2);
    const items = Array.from(listRef.current?.children ?? []) as HTMLElement[];
    const view = track.getBoundingClientRect();
    const visible = items
      .map((el, i) => ({ i, r: el.getBoundingClientRect() }))
      .filter(
        ({ r }) =>
          r.left >= view.left - 4 && r.right <= view.right + 4 && r.width > 0,
      )
      .map(({ i }) => i + 1);
    if (visible.length)
      setRange([visible[0] ?? 1, visible[visible.length - 1] ?? 1]);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    track.addEventListener("scroll", measure, { passive: true });
    return () => {
      ro.disconnect();
      track.removeEventListener("scroll", measure);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const track = trackRef.current;
    const list = listRef.current;
    const first = list?.children[0] as HTMLElement | undefined;
    if (!track || !list || !first) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    // Pinned: the page scroll owns the row, so move the page by one card.
    if (pinRef.current) {
      window.scrollBy({
        top: dir * (first.offsetWidth + gap),
        behavior: reduced ? "auto" : "smooth",
      });
      return;
    }
    track.scrollBy({
      left: dir * (first.offsetWidth + gap),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || pinned) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { x: e.clientX, left: track.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const track = trackRef.current;
    if (!d || !track) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      setDragging(true);
      track.setPointerCapture(e.pointerId);
    }
    if (d.moved) track.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div ref={rootRef}>
      <div
        ref={trackRef}
        id={id}
        role="region"
        aria-label={label}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        className={cn(
          "overflow-x-auto overscroll-x-contain pb-2 outline-offset-8 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          bleedClassName,
          // Pinned: bleed to the left viewport edge too, so cards glide off-screen rather than clip at the column.
          pinned && pinBleed && "ml-[calc(50%-50vw)] pl-[calc(50vw-50%)]",
          // Pinned inside a column: cards fade out at the column edge instead of being cut.
          pinned &&
            !pinBleed &&
            !atStart &&
            "[mask-image:linear-gradient(90deg,transparent,#000_4.5rem)]",
          pinned
            ? "snap-none"
            : dragging
              ? "cursor-grabbing snap-none [&_a]:cursor-grabbing!"
              : "snap-x snap-mandatory md:cursor-grab",
        )}
      >
        <ul ref={listRef} className="flex w-max gap-4 pr-(--gutter) md:gap-5">
          {children}
        </ul>
      </div>

      {/* Controls: progress, visible range, previous / next. */}
      <div className="mt-9 flex items-center gap-6 md:mt-11 md:gap-8">
        <p
          className={cn(
            "shrink-0 font-serif text-[0.9375rem] italic tabular-nums",
            t.counter,
          )}
          aria-live="polite"
        >
          <span className="sr-only">Showing {itemLabel} </span>
          {pad(range[0])}
          {range[1] !== range[0] ? `–${pad(range[1])}` : ""}
          <span className={t.total}> / {pad(count)}</span>
        </p>
        <div aria-hidden="true" className={cn("relative h-px flex-1", t.track)}>
          <span
            className="absolute inset-y-0 left-0 w-full origin-left bg-gold transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${Math.max(0.06, progress)})` }}
          />
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={atStart}
            aria-controls={id}
            aria-label="Previous sectors"
            className={cn(
              "group/nav inline-flex size-12 items-center justify-center rounded-full border transition-colors duration-300 disabled:cursor-default disabled:hover:bg-transparent",
              t.button,
            )}
          >
            <ArrowLeft
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-4.5"
            />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={atEnd}
            aria-controls={id}
            aria-label="Next sectors"
            className={cn(
              "group/nav inline-flex size-12 items-center justify-center rounded-full border transition-colors duration-300 disabled:cursor-default disabled:hover:bg-transparent",
              t.button,
            )}
          >
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.25}
              className="size-4.5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
