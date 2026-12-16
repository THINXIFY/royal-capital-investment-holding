"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/components/animation/gsap";

const FINE_POINTER_MOTION =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Very subtle pointer-responsive depth for the hero background.
 * Children marked data-parallax="<px>" drift up to that many pixels (negative
 * = opposite direction) with smooth interpolation. Idle = no motion at all.
 * Only on fine-pointer devices without reduced-motion; listens on the hero only.
 */
export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      const hero = root?.closest("section");
      if (!root || !hero) return;

      const mm = gsap.matchMedia();
      mm.add(FINE_POINTER_MOTION, () => {
        const layers = Array.from(
          root.querySelectorAll<HTMLElement>("[data-parallax]"),
        ).map((el) => ({
          depth: Number(el.dataset.parallax) || 0,
          x: gsap.quickTo(el, "x", { duration: 1.4, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.4, ease: "power3.out" }),
        }));

        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const rect = hero.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          for (const l of layers) {
            l.x(nx * l.depth);
            l.y(ny * l.depth * 0.6);
          }
        };
        const onLeave = () => {
          for (const l of layers) {
            l.x(0);
            l.y(0);
          }
        };

        hero.addEventListener("pointermove", onMove);
        hero.addEventListener("pointerleave", onLeave);
        return () => {
          hero.removeEventListener("pointermove", onMove);
          hero.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div
      ref={ref}
      data-hero-scroll="depth"
      className="absolute inset-0 origin-top"
    >
      {children}
    </div>
  );
}
