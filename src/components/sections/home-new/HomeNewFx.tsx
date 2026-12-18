"use client";

import { gsap, MOTION_QUERY, useGSAP } from "@/components/animation/gsap";

const DESKTOP = `${MOTION_QUERY} and (min-width: 1024px)`;
const COMPACT = `${MOTION_QUERY} and (max-width: 1023.98px)`;

/**
 * Scroll-scrubbed effects for the proposed homepage (complements SectionFx,
 * which handles one-off entrances). Markup opts in with data attributes:
 *
 *   data-hn="expand"   photograph opens from a smaller window (data-hn-from)
 *                      to its full frame (data-hn-to, same shape syntax); a child [data-hn-inner] settles from 1.2
 *   data-hn="drift"    (desktop) horizontal drift of ±data-hn-x px
 *   data-hn="lift"     vertical drift of ±data-hn-y px (counter-parallax)
 *   data-hn="window"   (desktop) pins; [data-hn="window-media"] opens from
 *                      a centred window to full bleed, then
 *                      [data-hn="window-copy"] rises in. Smaller screens:
 *                      the copy simply reveals.
 *
 * Only with JavaScript and motion allowed; otherwise everything renders in
 * its final state.
 */
export function HomeNewFx({ targetId }: { targetId: string }) {
  useGSAP(() => {
    const root = document.getElementById(targetId);
    if (!root) return;
    const all = (k: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(`[data-hn="${k}"]`));

    const mm = gsap.matchMedia();

    mm.add(MOTION_QUERY, () => {
      for (const el of all("expand")) {
        const inner = el.querySelector<HTMLElement>("[data-hn-inner]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "center 50%",
            scrub: 0.9,
          },
        });
        tl.fromTo(
          el,
          { clipPath: el.dataset.hnFrom ?? "inset(12% 14% 12% 14%)" },
          { clipPath: el.dataset.hnTo ?? "inset(0% 0% 0% 0%)", ease: "none" },
          0,
        );
        if (inner)
          tl.fromTo(inner, { scale: 1.22 }, { scale: 1, ease: "none" }, 0);
      }

      // Background photograph settles from a slight zoom while drifting up.
      for (const el of all("zoom")) {
        gsap.fromTo(
          el,
          { scale: 1.18, yPercent: -6 },
          {
            scale: 1,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      // One choreographed entrance: the frame draws side by side, corner
      // ornaments appear, then crown → label → heading lines (each inside
      // its own mask) → rule → copy → actions; a soft light passes once.
      for (const el of all("sequence")) {
        const q = (k: string) =>
          Array.from(el.querySelectorAll<HTMLElement>(`[data-hn-seq="${k}"]`));
        const side = (k: string) =>
          el.querySelector<HTMLElement>(`[data-hn-side="${k}"]`);
        const tl = gsap.timeline({
          defaults: { ease: "expo.out" },
          scrollTrigger: { trigger: el, start: "top 72%", once: true },
        });
        const draw: [string, gsap.TweenVars, gsap.TweenVars][] = [
          ["t", { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1 }],
          ["r", { scaleY: 0, transformOrigin: "center top" }, { scaleY: 1 }],
          ["b", { scaleX: 0, transformOrigin: "right center" }, { scaleX: 1 }],
          ["l", { scaleY: 0, transformOrigin: "center bottom" }, { scaleY: 1 }],
        ];
        draw.forEach(([k, from, to], i) => {
          const s = side(k);
          if (s)
            tl.fromTo(
              s,
              from,
              { ...to, duration: 0.55, ease: "power2.inOut" },
              i * 0.32,
            );
        });
        tl.fromTo(
          q("corner"),
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, stagger: 0.12 },
          0.2,
        )
          .fromTo(
            q("crown"),
            { opacity: 0, y: 24, scale: 0.85 },
            { opacity: 1, y: 0, scale: 1, duration: 1.1 },
            0.35,
          )
          .fromTo(
            q("label"),
            { opacity: 0, letterSpacing: "0.6em" },
            { opacity: 1, letterSpacing: "0.24em", duration: 1.2 },
            0.5,
          )
          .fromTo(
            q("line"),
            { yPercent: 115 },
            { yPercent: 0, duration: 1.15, stagger: 0.14 },
            0.6,
          )
          .fromTo(
            q("rule"),
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "power3.inOut" },
            1,
          )
          .fromTo(
            q("vrule"),
            { scaleY: 0, transformOrigin: "center top" },
            { scaleY: 1, duration: 1, ease: "power3.inOut" },
            0.9,
          )
          .fromTo(
            q("copy"),
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.9 },
            1.05,
          )
          .fromTo(
            q("action"),
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
            1.2,
          )
          .fromTo(
            q("sweep"),
            { xPercent: -120, opacity: 1 },
            { xPercent: 320, duration: 1.8, ease: "power2.inOut" },
            1.1,
          )
          .set(q("action"), { clearProps: "transform" });
      }

      for (const el of all("lift")) {
        const y = Number(el.dataset.hnY ?? 40);
        gsap.fromTo(
          el,
          { y },
          {
            y: -y,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }
    });

    mm.add(DESKTOP, () => {
      for (const el of all("drift")) {
        const x = Number(el.dataset.hnX ?? 60);
        gsap.fromTo(
          el,
          { x: -x },
          {
            x,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      for (const win of all("window")) {
        const media = win.querySelector<HTMLElement>(
          '[data-hn="window-media"]',
        );
        const img = media?.querySelector<HTMLElement>("[data-hn-inner]");
        const copy = win.querySelector<HTMLElement>('[data-hn="window-copy"]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: win,
            start: "top top",
            end: "+=110%",
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });
        if (media)
          tl.fromTo(
            media,
            { clipPath: "inset(22% 32% 22% 32%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "power2.inOut",
              duration: 1,
            },
            0,
          );
        if (img)
          tl.fromTo(
            img,
            { scale: 1.35 },
            { scale: 1, ease: "power2.inOut", duration: 1 },
            0,
          );
        if (copy)
          tl.fromTo(
            copy,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.6 },
            0.55,
          ).to({}, { duration: 0.35 });
      }
    });

    mm.add(COMPACT, () => {
      for (const win of all("window")) {
        const copy = win.querySelector<HTMLElement>('[data-hn="window-copy"]');
        if (copy)
          gsap.fromTo(
            copy,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: { trigger: win, start: "top 70%", once: true },
            },
          );
      }
    });

    return () => mm.revert();
  });

  return null;
}
