"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Below md: a native horizontal swipe gallery (scroll snapping, one full
 * card plus the next peeking in) with a compact "01 / 03" progress line.
 * From md the same list is a plain grid and the indicator is hidden.
 * No buttons, cycling or scroll hijacking; every card stays in the DOM.
 */
export function GroupSwipe({
  label,
  count,
  gridClassName,
  children,
}: {
  label: string;
  count: number;
  gridClassName: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(1 / count);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const f = el.scrollLeft / max;
      setProgress(Math.min(1, 1 / count + f * (1 - 1 / count)));
      setIndex(Math.round(f * (count - 1)));
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [count]);

  return (
    <div className="min-w-0">
      <ul
        ref={ref}
        aria-label={label}
        className={cn(
          // Mobile: bleed to the viewport edge so the next card peeks in.
          "-mr-(--gutter) flex snap-x snap-mandatory gap-3 overflow-x-auto pr-(--gutter) [scrollbar-width:none] md:mr-0 md:grid md:snap-none md:overflow-visible md:pr-0 [&::-webkit-scrollbar]:hidden",
          "[&>li]:w-[82%] [&>li]:shrink-0 [&>li]:snap-start md:[&>li]:w-auto",
          gridClassName,
        )}
      >
        {children}
      </ul>
      {count > 1 ? (
        <div
          aria-hidden="true"
          className="mt-5 flex items-center gap-4 md:hidden"
        >
          <span className="font-serif text-[0.875rem] text-gold italic tabular-nums">
            {String(index + 1).padStart(2, "0")}
            <span className="text-white/70">
              {" "}
              / {String(count).padStart(2, "0")}
            </span>
          </span>
          <span className="relative h-px flex-1 bg-white/15">
            <span
              className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-300"
              style={{ width: `${progress * 100}%` }}
            />
          </span>
        </div>
      ) : null}
    </div>
  );
}
