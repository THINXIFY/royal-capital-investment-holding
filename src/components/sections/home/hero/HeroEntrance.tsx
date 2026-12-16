"use client";

import {
  gsap,
  MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  useGSAP,
} from "@/components/animation/gsap";

/** Module scope: the intro plays once per page load, never on re-mount. */
let hasPlayed = false;

/**
 * Orchestrates the homepage intro (~2s): the photograph opens behind a mask
 * and settles, then eyebrow rule → headline lines (each rising inside its own
 * mask) → copy → CTAs → bottom strip. Opacity/transform/clip only, so there is
 * no layout shift; the header
 * is only faded, so navigation stays usable throughout. Targets are pre-hidden
 * in CSS (globals.css) only when JS runs and motion is allowed.
 */
export function HeroEntrance({ scopeId }: { scopeId: string }) {
  useGSAP(() => {
    const hero = document.getElementById(scopeId);
    if (!hero) return;

    const q = (key: string) =>
      Array.from(
        hero.querySelectorAll<HTMLElement>(`[data-hero-anim="${key}"]`),
      );
    const header = document.querySelector<HTMLElement>("[data-header-intro]");
    const all = [
      ...hero.querySelectorAll<HTMLElement>("[data-hero-anim]"),
      ...(header ? [header] : []),
    ];

    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERY, () => {
      if (hasPlayed) {
        gsap.set(all, { opacity: 1 });
        return;
      }

      // Built paused (from-states apply immediately, so nothing flashes) and
      // started two frames later, once hydration work has settled.
      // Marked as played only on completion, so a Strict Mode / interrupted
      // mount replays instead of skipping straight to the end state.
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.out", duration: 1 },
        onComplete: () => {
          hasPlayed = true;
        },
      });
      if (header)
        tl.fromTo(
          header,
          { opacity: 0 },
          { opacity: 1, duration: 0.7, ease: "power2.out" },
          0,
        );
      // Cinematic plate: a right-to-left mask opens over the facade while the
      // photograph settles from a slight push-in; copy follows line by line.
      tl.fromTo(
        q("photo"),
        { opacity: 0, clipPath: "inset(0% 0% 0% 100%)" },
        {
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.8,
          ease: "expo.inOut",
        },
        0.05,
      )
        .fromTo(
          q("photo-zoom"),
          // Opacity too: the shared pre-hide rule covers this inner layer.
          { scale: 1.12, opacity: 1 },
          { scale: 1, opacity: 1, duration: 2.8, ease: "expo.out" },
          0.1,
        )
        .fromTo(
          q("art"),
          { opacity: 0 },
          { opacity: 1, duration: 2, ease: "power2.inOut" },
          0.9,
        )
        .fromTo(
          q("rule"),
          { opacity: 0, scaleX: 0 },
          { opacity: 1, scaleX: 1, duration: 0.8 },
          0.35,
        )
        .fromTo(
          q("eyebrow"),
          { opacity: 0, x: -8 },
          { opacity: 1, x: 0, duration: 0.8 },
          0.45,
        )
        .fromTo(
          q("line"),
          { opacity: 1, yPercent: 108 },
          { opacity: 1, yPercent: 0, duration: 1.15, stagger: 0.16 },
          0.5,
        )
        .fromTo(
          q("copy"),
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.9 },
          0.95,
        )
        .fromTo(
          q("cta"),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
          1.08,
        )
        .fromTo(
          q("strip"),
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.8 },
          1.2,
        )
        .set(all, { clearProps: "transform" });

      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => tl.play());
      });
      return () => cancelAnimationFrame(frame);
    });

    mm.add(REDUCED_MOTION_QUERY, () => {
      gsap.set(all, { clearProps: "opacity,transform" });
    });

    return () => mm.revert();
  });

  return null;
}
