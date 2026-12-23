"use client";

import { gsap, MOTION_QUERY, useGSAP } from "@/components/animation/gsap";

import { FRAME_GAP } from "./heroScrollConfig";

/**
 * Final card: CARD_WIDTH of the content column wide, right-aligned to the
 * column (the bottom strip spans it exactly) and centred vertically. The
 * plate keeps the hero's aspect ratio, so scaling about the right origin
 * lands it there; the gold frame sits FRAME_GAP px outside it.
 */
const CARD_WIDTH = 0.46;
const DESKTOP = "(min-width: 1024px) and (min-height: 640px)";
/** How far the horizon line reaches left of the card, in px. */
const HORIZON_LEAD = 180;

/**
 * Hero scroll choreography (scrubbed to scroll position).
 *
 * Desktop (≥1024 × 640, motion allowed): the hero holds while the
 * full-bleed film shrinks into a framed card on the right. Inside the card
 * the film counter-zooms (a window effect) and pans to centre, the directional grade lifts, the
 * headline lines rise at staggered rates, the gold frame draws side by
 * side and a soft light passes across the finished card. Behind it, a
 * blurred ambient copy of the film fades in and a gold horizon line draws
 * from the card's centre; a caption with film progress appears below. Then the hero
 * releases and scrolls away.
 *
 * Smaller screens: no hold; the film pushes in and drifts slower than the
 * page, the headline lines lift at staggered rates and fade, and the bottom
 * strip recedes first.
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
    const film = pick("film");
    const pan = pick("pan");
    const sheen = pick("sheen");
    const lines = pickAll("line");
    const ambient = pick("ambient");
    const horizon = pick("horizon");
    const horizonLine = pick("horizon-line");
    const horizonGlow = pick("horizon-glow");
    const captions = pickAll("caption");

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
          // The horizon runs from just left of the card to the right edge.
          if (horizon) {
            // Start clear of the headline column's text, never under it.
            // Measure the words themselves: text nodes only, since block
            // lines (and element boxes in a range) span the whole column.
            let textRight = 0;
            if (content) {
              const range = document.createRange();
              const walker = document.createTreeWalker(
                content,
                NodeFilter.SHOW_TEXT,
              );
              for (let n = walker.nextNode(); n; n = walker.nextNode()) {
                if (!n.textContent?.trim()) continue;
                range.selectNodeContents(n);
                textRight = Math.max(
                  textRight,
                  range.getBoundingClientRect().right - h.left,
                );
              }
            }
            const from = Math.max(left - HORIZON_LEAD, textRight + 56, 0);
            gsap.set(horizon, {
              left: from,
              width: W - from,
              top: top + (s * H) / 2,
              "--hz-c": `${(left - from + width / 2).toFixed(1)}px`,
            });
          }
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
            end: "+=95%",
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
        // The film zooms the other way inside the shrinking card.
        if (film)
          tl.fromTo(
            film,
            { scale: 1 },
            { scale: 1.22, duration: 1.15, ease: "power1.inOut" },
            0,
          );
        // The film is offset right of the headline (124% wide, centre at
        // 62%); as the card forms it pans back so the walkers sit centred.
        if (pan)
          tl.fromTo(
            pan,
            { xPercent: 0 },
            { xPercent: -(12 / 1.24), duration: 1, ease: "power2.inOut" },
            0,
          );
        // The grade holds until the card has cleared the headline field.
        if (grade.length) tl.to(grade, { opacity: 0, duration: 0.4 }, 0.55);
        // Headline lines rise at staggered rates (depth), ending aligned.
        lines.forEach((line, i) =>
          tl.to(line, { y: -(i + 1) * 8, duration: 1, ease: "power1.out" }, 0),
        );
        sides.forEach((side, i) =>
          tl.to(
            side,
            i % 2 === 0
              ? { scaleX: 1, duration: 0.16, ease: "power2.out" }
              : { scaleY: 1, duration: 0.16, ease: "power2.out" },
            0.55 + i * 0.12,
          ),
        );
        if (sheen) {
          gsap.set(sheen, { xPercent: 0, opacity: 0 });
          tl.to(sheen, { opacity: 1, duration: 0.06 }, 1.0)
            .to(
              sheen,
              { xPercent: 330, duration: 0.36, ease: "power1.inOut" },
              1.0,
            )
            .to(sheen, { opacity: 0, duration: 0.06 }, 1.3);
        }
        // Behind the card: ambient light, then the horizon draws from its centre.
        if (ambient)
          tl.fromTo(
            ambient,
            { opacity: 0 },
            { opacity: 1, duration: 0.5 },
            0.4,
          );
        if (horizonGlow)
          tl.fromTo(
            horizonGlow,
            { opacity: 0 },
            { opacity: 1, duration: 0.35 },
            0.7,
          );
        if (horizonLine)
          tl.fromTo(
            horizonLine,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.45, ease: "power2.out" },
            0.62,
          );
        if (captions.length)
          tl.fromTo(
            captions,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.2,
              stagger: 0.1,
              ease: "power2.out",
            },
            0.9,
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
      if (content) tl.to(content, { y: -70, opacity: 0, duration: 1 }, 0);
      lines.forEach((line, i) =>
        tl.to(line, { y: -(i + 1) * 28, duration: 1 }, 0),
      );
      if (depth) tl.to(depth, { y: 110, duration: 1 }, 0);
      if (film) tl.fromTo(film, { scale: 1 }, { scale: 1.14, duration: 1 }, 0);
      if (strip) tl.to(strip, { opacity: 0, y: 20, duration: 0.45 }, 0);
    });

    return () => mm.revert();
  });

  return null;
}
