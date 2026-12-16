"use client";

import { useEffect, useRef } from "react";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * A soft warm light that follows the cursor across the dark hero field
 * (fine pointers only). Position is eased in rAF and written to CSS custom
 * properties, so React never re-renders. Decorative (parent is aria-hidden).
 */
export function HeroSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest("section");
    if (!el || !hero || !window.matchMedia(QUERY).matches) return;

    let raf = 0;
    const pos = { x: 0, y: 0, tx: 0, ty: 0 };
    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.14;
      pos.y += (pos.ty - pos.y) * 0.14;
      el.style.setProperty("--spot-x", `${pos.x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${pos.y.toFixed(1)}px`);
      raf =
        Math.abs(pos.tx - pos.x) + Math.abs(pos.ty - pos.y) > 0.3
          ? requestAnimationFrame(tick)
          : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      pos.tx = e.clientX - r.left;
      pos.ty = e.clientY - r.top;
      if (el.style.opacity !== "1") {
        // Jump to the first position instead of sweeping in from the corner.
        pos.x = pos.tx;
        pos.y = pos.ty;
        el.style.opacity = "1";
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 opacity-0 mix-blend-screen transition-opacity duration-700 [background:radial-gradient(34rem_circle_at_var(--spot-x,50%)_var(--spot-y,50%),rgb(161_138_80/0.13),rgb(161_138_80/0.04)_40%,transparent_70%)]"
    />
  );
}
