"use client";

import { useEffect, useState } from "react";

/**
 * Scroll spy: the id of the last section whose top has passed just below the
 * fixed header (the last id once the page bottom is reached). Works with
 * native and Lenis scrolling (both move the window).
 */
export function useActiveSection(
  ids: readonly string[],
  offset = 140,
): string | null {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    const list = key ? key.split("|") : [];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const header =
        document.querySelector<HTMLElement>("header.site-header")
          ?.offsetHeight ?? 0;
      const line = header + offset;
      let current: string | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const lastId = list.at(-1);
      if (atBottom && lastId) {
        const last = document.getElementById(lastId);
        if (last && last.getBoundingClientRect().top < window.innerHeight)
          current = lastId;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [key, offset]);

  return active;
}
