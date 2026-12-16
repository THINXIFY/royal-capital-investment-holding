"use client";

import {
  gsap,
  MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/components/animation/gsap";
import { arrivedByHeroMorph } from "@/lib/hero-morph";

/**
 * Internal-page hero motion (PageHero). Entrance: the photograph opens behind
 * a right-to-left mask while settling from a slight push-in, the label rule
 * draws, headline lines rise in their own masks, then copy and index fade
 * up. Scroll: the photograph drifts slower than the page (scrubbed).
 * Targets are pre-hidden in CSS (globals.css, [data-page-hero]) only with JS
 * and motion allowed, with a failsafe.
 *
 * Arriving through the homepage hero morph (HeroMorphMedia), the photograph
 * and header are shown at once: the view transition is already flying the
 * photo into place, and its new snapshot must not be a hidden mask.
 */
export function PageHeroFx({ scopeId }: { scopeId: string }) {
  useGSAP(() => {
    const root = document.getElementById(scopeId);
    if (!root) return;
    const q = (key: string) =>
      Array.from(
        root.querySelectorAll<HTMLElement>(`[data-page-hero="${key}"]`),
      );
    // On overlay-header routes the header is pre-hidden too; it fades in with the hero.
    const header = document.querySelector<HTMLElement>("[data-header-intro]");
    const all = [
      ...root.querySelectorAll<HTMLElement>("[data-page-hero]"),
      ...(header ? [header] : []),
    ];
    const mm = gsap.matchMedia();

    const morphed = arrivedByHeroMorph();

    mm.add(MOTION_QUERY, () => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1 } });
      const settled = new Set(morphed ? ["image", "zoom"] : []);
      // Inner photo layers carry data-page-hero only for transforms; they are
      // pre-hidden by the shared CSS rule, so show them now (the "image"
      // wrapper's mask and fade do the reveal).
      const layers = [...q("drift"), ...q("zoom")];
      if (layers.length) gsap.set(layers, { opacity: 1 });
      // Heroes using this motion may omit parts (e.g. the concise sector hero has no frame).
      const step = (
        key: string,
        from: gsap.TweenVars,
        to: gsap.TweenVars,
        at: number,
      ) => {
        const targets = q(key);
        if (!targets.length) return;
        if (settled.has(key))
          gsap.set(targets, { opacity: 1, clipPath: "none", scale: 1 });
        else tl.fromTo(targets, from, to, at);
      };
      if (header && morphed) gsap.set(header, { opacity: 1 });
      else if (header)
        tl.fromTo(
          header,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power2.out" },
          0,
        );
      step(
        "image",
        { opacity: 0, clipPath: "inset(0% 0% 0% 100%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.6,
          ease: "expo.inOut",
        },
        0,
      );
      step("zoom", { scale: 1.1 }, { scale: 1, duration: 2.4 }, 0.05);
      step("frame", { opacity: 0 }, { opacity: 1, duration: 1 }, 0.9);
      step(
        "label",
        { opacity: 0, x: -8 },
        { opacity: 1, x: 0, duration: 0.8 },
        0.3,
      );
      step(
        "line",
        { opacity: 1, yPercent: 108 },
        { opacity: 1, yPercent: 0, duration: 1.1, stagger: 0.14 },
        0.4,
      );
      step(
        "copy",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.8,
      );
      step(
        "index",
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.8 },
        1,
      );
      tl.set(all, { clearProps: "transform" });

      const drift = q("drift");
      if (drift.length) {
        gsap.to(drift, {
          y: 70,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    });

    mm.add(REDUCED_MOTION_QUERY, () => {
      gsap.set(all, { clearProps: "opacity,transform,clipPath" });
    });

    return () => mm.revert();
  });

  return null;
}
