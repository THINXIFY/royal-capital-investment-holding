"use client";

import { useEffect, useRef } from "react";

/**
 * Drifting particle field for the hero: fine gold and silver motes rising
 * slowly through the light, with a gentle sway and twinkle, denser toward
 * the right (where the photograph's light falls) so the headline field stays
 * calm. A few larger, softly blurred motes sit "in front" for depth.
 *
 * Canvas 2D, ~60 particles (fewer on small screens), capped at 2× DPR.
 * Pauses when the hero is off-screen or the tab is hidden; renders nothing
 * with prefers-reduced-motion. Decorative (aria-hidden).
 */

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  twinkle: number;
  gold: boolean;
  near: boolean;
}

const REDUCED = "(prefers-reduced-motion: reduce)";

export function HeroParticles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || window.matchMedia(REDUCED).matches) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let frame = 0;
    let last = 0;
    let visible = true;
    let motes: Mote[] = [];

    // Bias x toward the right two-thirds.
    const spawnX = () => w * (0.25 + 0.75 * Math.sqrt(Math.random()));
    const make = (anywhere: boolean): Mote => {
      const near = Math.random() < 0.12;
      return {
        x: spawnX(),
        y: anywhere ? Math.random() * h : h + 10,
        r: near ? 2.2 + Math.random() * 2.2 : 0.6 + Math.random() * 1.5,
        vy: (near ? 14 : 6) + Math.random() * (near ? 14 : 12),
        sway: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.6 + Math.random() * 1.4,
        gold: Math.random() < 0.62,
        near,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = w < 768 ? 28 : 60;
      motes = Array.from({ length: target }, () => make(true));
    };

    const tick = (time: number) => {
      frame = 0;
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!m) continue;
        m.y -= m.vy * dt;
        if (m.y < -12) {
          motes[i] = make(false);
          continue;
        }
        const x = m.x + Math.sin(t * 0.35 + m.phase) * m.sway;
        // Fade in from the bottom, out toward the top; twinkle on top of that.
        const life = Math.min(1, (h - m.y) / (h * 0.2), m.y / (h * 0.35));
        const glint = 0.55 + 0.45 * Math.sin(t * m.twinkle + m.phase);
        const alpha = Math.max(0, life) * glint * (m.near ? 0.32 : 0.75);
        if (alpha <= 0.01) continue;

        ctx.beginPath();
        ctx.arc(x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.gold
          ? `rgba(206,178,112,${alpha})`
          : `rgba(216,221,229,${alpha * 0.8})`;
        if (m.near) {
          ctx.shadowColor = m.gold
            ? "rgba(206,178,112,0.6)"
            : "rgba(216,221,229,0.5)";
          ctx.shadowBlur = 6;
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && visible && !document.hidden) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const onVisibility = () => start();
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    start();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  );
}
