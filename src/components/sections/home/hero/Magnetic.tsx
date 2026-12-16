"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/components/animation/gsap";

const QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Magnetic hover: the wrapped control eases a few pixels toward the cursor
 * while it is over it and springs back on leave. Fine pointers only; the
 * wrapper is a separate element, so the control's own transforms and the
 * hero entrance never compete with it.
 */
export function Magnetic({
  children,
  strength = 0.28,
  max = 12,
  className,
}: {
  children: ReactNode;
  strength?: number;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(QUERY, () => {
        const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
        const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
        const clamp = gsap.utils.clamp(-max, max);
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const r = el.getBoundingClientRect();
          x(clamp((e.clientX - (r.left + r.width / 2)) * strength));
          y(clamp((e.clientY - (r.top + r.height / 2)) * strength));
        };
        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "elastic.out(1, 0.45)",
          });
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
