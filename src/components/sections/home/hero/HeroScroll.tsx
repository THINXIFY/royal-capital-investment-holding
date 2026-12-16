"use client";

import { gsap, MOTION_QUERY, useGSAP } from "@/components/animation/gsap";

/**
 * Final card: CARD_WIDTH of the content column wide, right-aligned to the
 * column (the bottom strip spans it exactly) and centred vertically. The
 * plate keeps the hero's aspect ratio, so scaling about the right origin
 * lands it there; the gold frame sits FRAME_GAP px outside it.
 */
const CARD_WIDTH = 0.46;
const FRAME_GAP = 14;
const DESKTOP = "(min-width: 1024px) and (min-height: 640px)";

/**
 * Hero scroll choreography (scrubbed to scroll position).
 *
 * Desktop (≥1024 × 640, motion allowed): the hero holds for a short scroll
 * while the full-bleed film shrinks into a framed card on the right;
 * the directional grade lifts and the gold frame draws side by side around the
 * card's final position. Then the hero releases and scrolls away.
 *
 * Smaller screens: no hold; content drifts up and fades, the plate drifts
 * at a slower rate and the bottom strip recedes first.
 *
 * Targets are wrapper elements, separate from the entrance-animated
 * children, so the two never fight over the same property.
 */
export function HeroScroll({ scopeId }: { scopeId: string }) {
  useGSAP(() => {
    const hero = document.getElementById(scopeId);
    if (!hero) return;
    const pick = (key: string) =>
      hero.querySelector<HTMLElement>(`[data-hero-scroll="${key}"]`);
    const pickAll = (key: string) =>
      Array.from(
        hero.querySelectorAll<HTMLElement>(`[data-hero-scroll="${key}"]`),
      );
    const content = pick("content");
    const depth = pick("depth");
    const strip = pick("strip");
    const frames = pick("frames");
    const sides = pickAll("frame");
    const grade = pickAll("grade");

    const mm = gsap.matchMedia();
    mm.add({ motion: MOTION_QUERY, desktop: DESKTOP }, (ctx) => {
      const { motion, desktop } = ctx.conditions ?? {};
      if (!motion) return;

      if (desktop && depth && strip) {
        const card = { scale: 1 };
        const layout = () => {
          const h = hero.getBoundingClientRect();
          const col = strip.getBoundingClientRect();
          const W = h.width;
          const H = hero.offsetHeight;
          const width = col.width * CARD_WIDTH;
          const s = width / W;
          const right = col.right - h.left;
          const left = right - width;
          const top = (H - s * H) / 2;
          card.scale = s;
          gsap.set(depth, {
            transformOrigin: `${(left / (1 - s)).toFixed(1)}px 50%`,
          });
          if (frames)
            gsap.set(frames, {
              left: left - FRAME_GAP,
              top: top - FRAME_GAP,
              width: width + FRAME_GAP * 2,
              height: s * H + FRAME_GAP * 2,
            });
        };
        layout();
        gsap.set(depth, { clipPath: "inset(0%)" });
        if (frames) gsap.set(frames, { opacity: 1 });
        sides.forEach((side, i) =>
          gsap.set(side, i % 2 === 0 ? { scaleX: 0 } : { scaleY: 0 }),
        );

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "+=65%",
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefreshInit: layout,
          },
        });
        tl.to(
          depth,
          { scale: () => card.scale, duration: 1, ease: "power2.inOut" },
          0,
        );
        if (grade.length) tl.to(grade, { opacity: 0, duration: 0.6 }, 0.1);
        sides.forEach((side, i) =>
          tl.to(
            side,
            i % 2 === 0
              ? { scaleX: 1, duration: 0.16 }
              : { scaleY: 1, duration: 0.16 },
            0.55 + i * 0.12,
          ),
        );
        // Brief rest on the finished card before the hero releases.
        tl.to({}, { duration: 0.15 });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      if (content) tl.to(content, { y: -90, opacity: 0, duration: 1 }, 0);
      if (depth) tl.to(depth, { y: 90, scale: 1.04, duration: 1 }, 0);
      if (strip) tl.to(strip, { opacity: 0, duration: 0.45 }, 0);
    });

    return () => mm.revert();
  });

  return null;
}
