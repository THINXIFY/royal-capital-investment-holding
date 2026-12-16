"use client";

import { SplitText } from "gsap/SplitText";

import { gsap, MOTION_QUERY, ScrollTrigger, useGSAP } from "./gsap";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText);

// clamp() keeps triggers reachable for elements at the very end of the page
// (e.g. the footer wordmark on short viewports).
const START = "clamp(top 86%)";

/**
 * Entrance trigger at START. clamp() turns the start into 0 for elements
 * already in view on load, and at scroll 0 such a trigger never counts as
 * passed, so it would wait for the first scroll. Play those on refresh.
 */
const enter = (el: Element): ScrollTrigger.Vars => ({
  trigger: el,
  start: START,
  once: true,
  onRefresh(self) {
    if (self.progress === 0 && self.start <= self.scroll())
      self.animation?.play();
  },
});

/**
 * Declarative scroll effects for one section. Server-rendered markup opts in
 * with data attributes; this component (renders nothing) wires them up:
 *
 *   data-fx="reveal"    fade + 18px rise (data-fx-delay="0.1" optional)
 *   data-fx="stagger"   direct children reveal in sequence
 *   data-fx="heading"   SplitText masked line reveal (keeps <em> styling)
 *   data-fx="rule"      hairline draws from the left
 *   data-fx="image"     mask wipe (data-fx-dir="up" default | "left" | "right" | "down");
 *                       a child [data-fx-zoom] settles from 1.1
 *   data-fx="parallax"  scrubbed drift of ±data-fx-speed px (default 24)
 *   data-fx="frame"     offset frame slides into place
 *
 * Pre-hidden states live in globals.css (only with JS + motion allowed); each
 * element gets data-fx-ready once GSAP owns it, which also disarms the CSS
 * failsafe. Reduced motion: nothing is hidden, split or animated.
 */
export function SectionFx({ targetId }: { targetId: string }) {
  useGSAP(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const all = (fx: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(`[data-fx="${fx}"]`));
    const delay = (el: HTMLElement) => Number(el.dataset.fxDelay ?? 0);
    const ready = (el: HTMLElement) => el.setAttribute("data-fx-ready", "");

    const mm = gsap.matchMedia();
    mm.add(MOTION_QUERY, () => {
      const splits: SplitText[] = [];

      for (const el of all("reveal")) {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: delay(el),
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: enter(el),
          },
        );
        ready(el);
      }

      for (const el of all("stagger")) {
        gsap.fromTo(
          el.children,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.07,
            delay: delay(el),
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: enter(el),
          },
        );
        ready(el);
      }

      for (const el of all("heading")) {
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit(self) {
            gsap.set(el, { opacity: 1 });
            // Room for descenders (p, y, g) inside each line mask, without changing the layout.
            gsap.set(self.masks, {
              paddingBottom: "0.2em",
              marginBottom: "-0.2em",
            });
            return gsap.from(self.lines, {
              yPercent: 130,
              duration: 0.85,
              stagger: 0.1,
              delay: delay(el),
              ease: "expo.out",
              scrollTrigger: enter(el),
            });
          },
        });
        splits.push(split);
        ready(el);
      }

      for (const el of all("rule")) {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            delay: delay(el),
            ease: "expo.out",
            transformOrigin: "left center",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          },
        );
        ready(el);
      }

      for (const el of all("image")) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          delay: delay(el),
        });
        const from =
          {
            up: "inset(100% 0% 0% 0%)",
            down: "inset(0% 0% 100% 0%)",
            left: "inset(0% 0% 0% 100%)",
            right: "inset(0% 100% 0% 0%)",
          }[el.dataset.fxDir ?? "up"] ?? "inset(100% 0% 0% 0%)";
        tl.fromTo(
          el,
          { clipPath: from },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "expo.inOut",
          },
        );
        const zoom = el.querySelector<HTMLElement>("[data-fx-zoom]");
        if (zoom)
          tl.fromTo(
            zoom,
            { scale: 1.1 },
            { scale: 1, duration: 1.6, ease: "expo.out" },
            0.1,
          );
        ready(el);
      }

      for (const el of all("parallax")) {
        const speed = Number(el.dataset.fxSpeed ?? 24);
        gsap.fromTo(
          el,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
        ready(el);
      }

      for (const el of all("frame")) {
        gsap.fromTo(
          el,
          { opacity: 0, x: -14, y: -14 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.3,
            delay: 0.35 + delay(el),
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          },
        );
        ready(el);
      }

      return () => splits.forEach((s) => s.revert());
    });

    return () => mm.revert();
  });

  return null;
}
