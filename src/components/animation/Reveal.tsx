"use client";

import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

import { gsap, MOTION_QUERY, REDUCED_MOTION_QUERY, useGSAP } from "./gsap";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Reveal direct children one after another instead of the wrapper. */
  stagger?: boolean;
  /** Vertical travel in px. Kept small — motion should be understated. */
  distance?: number;
  delay?: number;
}

/**
 * Fade-and-rise on scroll into view. Transform/opacity only (no layout shift).
 * - Pre-hidden via CSS only when JS runs and motion is allowed (see globals.css).
 * - Under reduced motion, content is shown immediately and nothing animates.
 * - Plays once; ScrollTriggers are reverted on unmount by useGSAP.
 */
export function Reveal({
  children,
  className,
  stagger = false,
  distance = 24,
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const targets = stagger ? Array.from(root.children) : [root];
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: distance },
          {
            autoAlpha: 1,
            y: 0,
            delay,
            stagger: stagger ? 0.08 : 0,
            clearProps: "transform",
            scrollTrigger: { trigger: root, start: "top 88%", once: true },
          },
        );
      });

      mm.add(REDUCED_MOTION_QUERY, () => {
        gsap.set(targets, { clearProps: "opacity,visibility,transform" });
      });

      return () => mm.revert();
    },
    { scope: ref, dependencies: [stagger, distance, delay] },
  );

  return (
    <div
      ref={ref}
      data-reveal={stagger ? "stagger" : "self"}
      className={cn(className)}
    >
      {children}
    </div>
  );
}
