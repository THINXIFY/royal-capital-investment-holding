"use client";

import { useEffect, useRef } from "react";

import dots from "@/data/generated/globe-dots.json";

/*
 * Lightweight dotted globe: orthographic projection of ~2,250 pre-computed
 * Natural Earth land points onto a 2D canvas. No 3D library.
 * Loaded lazily (next/dynamic, client only) together with its dataset.
 */

const DEG = Math.PI / 180;
const AUTO_SPEED = 2.4; // degrees per second — slow, restrained
const RESUME_AFTER_MS = 4000;
const TILT_LIMIT = 35;

const count = dots.length / 3;
const lon = new Float32Array(count);
const latSin = new Float32Array(count);
const latCos = new Float32Array(count);
const region = new Uint8Array(count);
for (let i = 0; i < count; i++) {
  const lat = (dots[i * 3 + 1] ?? 0) / 10;
  lon[i] = ((dots[i * 3] ?? 0) / 10) * DEG;
  latSin[i] = Math.sin(lat * DEG);
  latCos[i] = Math.cos(lat * DEG);
  region[i] = dots[i * 3 + 2] ?? 0;
}

interface GlobeCanvasProps {
  activeRegion: number;
  /** [lon, lat] to turn toward when the active region changes. */
  focus: readonly [number, number];
  reducedMotion: boolean;
  onReady: () => void;
}

const shortestDelta = (from: number, to: number) =>
  ((((to - from) % 360) + 540) % 360) - 180;

export default function GlobeCanvas({
  activeRegion,
  focus,
  reducedMotion,
  onReady,
}: GlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Mutable view state shared by the render loop and handlers (no re-renders).
  const view = useRef({
    lon: -focus[0],
    tilt: focus[1] * 0.5,
    targetLon: -focus[0],
    targetTilt: focus[1] * 0.5,
  });
  const state = useRef({
    dragging: false,
    hovering: false,
    lastInteraction: 0,
    visible: false,
    region: activeRegion,
    focus: focus as readonly [number, number],
  });
  const drawRef = useRef<() => void>(() => {});
  const kickRef = useRef<() => void>(() => {});

  // Turn toward the newly selected region.
  useEffect(() => {
    const v = view.current;
    state.current.region = activeRegion;
    state.current.focus = focus;
    state.current.lastInteraction = performance.now();
    v.targetLon = v.lon + shortestDelta(v.lon, -focus[0]);
    v.targetTilt = Math.max(-TILT_LIMIT, Math.min(TILT_LIMIT, focus[1] * 0.5));
    if (reducedMotion) {
      v.lon = v.targetLon;
      v.tilt = v.targetTilt;
    }
    drawRef.current();
    kickRef.current();
  }, [activeRegion, focus, reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return; // static SVG fallback stays visible

    let size = 0;
    let dpr = 1;
    let frame = 0;
    let lastTime = 0;
    let readySent = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = canvas.clientWidth;
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      draw();
    };

    const draw = () => {
      if (!size) return;
      const v = view.current;
      const w = canvas.width;
      const r = w * 0.43;
      const c = w / 2;
      ctx.clearRect(0, 0, w, w);

      const l0 = v.lon * DEG;
      const t = v.tilt * DEG;
      const sinT = Math.sin(t);
      const cosT = Math.cos(t);
      const active = state.current.region;
      const base = 1.3 * dpr;

      // Orthographic projection of [lon, lat] (radians) → [x, y, z], z > 0 = facing.
      const project = (lo: number, la: number) => {
        const dl = lo + l0;
        const cosDl = Math.cos(dl);
        const cphi = Math.cos(la);
        const sphi = Math.sin(la);
        return [
          cphi * Math.sin(dl),
          cosT * sphi - sinT * cphi * cosDl,
          cosT * cphi * cosDl + sinT * sphi,
        ] as const;
      };

      // Sphere body: porcelain light from the upper left, settling to silver at the limb.
      const body = ctx.createRadialGradient(
        c - r * 0.38,
        c - r * 0.42,
        r * 0.05,
        c,
        c,
        r,
      );
      body.addColorStop(0, "rgb(255,255,255)");
      body.addColorStop(0.6, "rgb(244,246,250)");
      body.addColorStop(1, "rgb(216,221,229)");
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fillStyle = body;
      ctx.fill();

      // Graticule: parallels every 30°, meridians every 30°, front hemisphere only.
      ctx.lineWidth = 0.75 * dpr;
      ctx.strokeStyle = "rgba(9,27,51,0.06)";
      const trace = (pts: Array<readonly [number, number]>) => {
        ctx.beginPath();
        let pen = false;
        for (const [lo, la] of pts) {
          const [x, y, z] = project(lo, la);
          if (z <= 0) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(c + x * r, c - y * r);
          else ctx.moveTo(c + x * r, c - y * r);
          pen = true;
        }
        ctx.stroke();
      };
      for (let la = -60; la <= 60; la += 30) {
        trace(
          Array.from(
            { length: 91 },
            (_, k) => [(k * 4 - 180) * DEG, la * DEG] as const,
          ),
        );
      }
      for (let lo = -180; lo < 180; lo += 30) {
        trace(
          Array.from(
            { length: 61 },
            (_, k) => [lo * DEG, (k * 3 - 90) * DEG] as const,
          ),
        );
      }

      // Land dots: navy; the selected region in antique gold, slightly larger.
      for (let i = 0; i < count; i++) {
        const dl = (lon[i] ?? 0) + l0;
        const cosDl = Math.cos(dl);
        const cphi = latCos[i] ?? 0;
        const sphi = latSin[i] ?? 0;
        const z = cosT * cphi * cosDl + sinT * sphi;
        if (z <= 0.02) continue;
        const x = cphi * Math.sin(dl);
        const y = cosT * sphi - sinT * cphi * cosDl;
        const hit = region[i] === active;
        const rad = base * (hit ? 1.4 : 1) * (0.5 + 0.5 * z);
        ctx.beginPath();
        ctx.arc(c + x * r, c - y * r, rad, 0, Math.PI * 2);
        ctx.fillStyle = hit
          ? `rgba(161,138,80,${0.6 + 0.4 * z})`
          : region[i] === 0
            ? `rgba(104,113,126,${0.14 + 0.32 * z})`
            : `rgba(9,27,51,${0.22 + 0.55 * z})`;
        ctx.fill();
      }

      // Shading toward the lower-right limb (no glow; darkens only).
      const shade = ctx.createRadialGradient(
        c - r * 0.3,
        c - r * 0.35,
        r * 0.3,
        c,
        c,
        r * 1.02,
      );
      shade.addColorStop(0, "rgba(9,27,51,0)");
      shade.addColorStop(0.7, "rgba(9,27,51,0.03)");
      shade.addColorStop(1, "rgba(9,27,51,0.12)");
      ctx.beginPath();
      ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.lineWidth = dpr;
      ctx.strokeStyle = "rgba(9,27,51,0.16)";
      ctx.stroke();

      // Restrained marker at the selected region's centre: fine gold ring + point.
      const [fx, fy, fz] = project(
        state.current.focus[0] * DEG,
        state.current.focus[1] * DEG,
      );
      if (fz > 0.15) {
        const mx = c + fx * r;
        const my = c - fy * r;
        ctx.globalAlpha = Math.min(1, (fz - 0.15) * 3);
        ctx.lineWidth = dpr;
        ctx.strokeStyle = "rgba(122,102,56,0.9)";
        ctx.beginPath();
        ctx.arc(mx, my, 7 * dpr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgb(9,27,51)";
        ctx.beginPath();
        ctx.arc(mx, my, 1.6 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!readySent) {
        readySent = true;
        onReady();
      }
    };
    drawRef.current = draw;

    const loop = (time: number) => {
      frame = 0;
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      const v = view.current;
      const s = state.current;
      let moving = false;

      // Ease toward the target (region focus).
      const dLon = v.targetLon - v.lon;
      const dTilt = v.targetTilt - v.tilt;
      if (!s.dragging && (Math.abs(dLon) > 0.05 || Math.abs(dTilt) > 0.05)) {
        v.lon += dLon * Math.min(1, dt * 3.2);
        v.tilt += dTilt * Math.min(1, dt * 3.2);
        moving = true;
      } else if (
        !s.dragging &&
        !s.hovering &&
        !reducedMotion &&
        time - s.lastInteraction > RESUME_AFTER_MS
      ) {
        v.lon += AUTO_SPEED * dt;
        v.targetLon = v.lon;
        moving = true;
      }

      draw();
      if (s.visible && (moving || s.dragging || !reducedMotion))
        frame = requestAnimationFrame(loop);
      else lastTime = 0;
    };

    const kick = () => {
      if (!frame && state.current.visible) {
        lastTime = 0;
        frame = requestAnimationFrame(loop);
      }
    };
    kickRef.current = kick;

    // Drag to rotate (mouse + touch; vertical page scroll stays native via touch-action).
    let startX = 0;
    let startY = 0;
    let startLon = 0;
    let startTilt = 0;
    const onDown = (e: PointerEvent) => {
      state.current.dragging = true;
      canvas.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      startLon = view.current.lon;
      startTilt = view.current.tilt;
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!state.current.dragging) return;
      const k = 180 / Math.max(size, 1);
      const v = view.current;
      v.lon = startLon + (e.clientX - startX) * k;
      v.tilt = Math.max(
        -TILT_LIMIT,
        Math.min(TILT_LIMIT, startTilt + (e.clientY - startY) * k),
      );
      v.targetLon = v.lon;
      v.targetTilt = v.tilt;
      if (reducedMotion) draw();
    };
    const onUp = () => {
      state.current.dragging = false;
      state.current.lastInteraction = performance.now();
    };

    // Auto-rotation pauses while a mouse rests on the globe.
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") state.current.hovering = true;
    };
    const onLeave = () => {
      state.current.hovering = false;
      state.current.lastInteraction =
        performance.now() - RESUME_AFTER_MS + 1200;
    };

    canvas.addEventListener("pointerenter", onEnter);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      state.current.visible = !!entry?.isIntersecting;
      if (state.current.visible) kick();
    });
    io.observe(canvas);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerenter", onEnter);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, [reducedMotion, onReady]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
