"use client";

import { useEffect, useRef } from "react";

import { VIDEO_ID } from "./HeroVideo";

const DESKTOP_MOTION =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";
/** The ambient copy is tiny on purpose: it is blurred far beyond this detail. */
const AMBIENT_W = 48;
const AMBIENT_H = 27;
const AMBIENT_INTERVAL = 1000 / 12;

const heroVideo = () => {
  const v = document.getElementById(VIDEO_ID);
  return v instanceof HTMLVideoElement ? v : null;
};

/**
 * Ambient light behind the desktop card: the playing film is copied into a
 * 48×27 canvas about 12 times a second and shown scaled up under a heavy
 * blur, so the space around the card carries the film's own colour and
 * movement without a second video. HeroScroll fades it in as the card forms.
 * Nothing is drawn on smaller screens or with reduced motion.
 */
export function HeroAmbient() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;
    const mq = window.matchMedia(DESKTOP_MOTION);
    let raf = 0;
    let last = 0;

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const video = heroVideo();
      if (!video || video.paused || video.readyState < 2) return;
      if (t - last < AMBIENT_INTERVAL) return;
      last = t;
      ctx.drawImage(video, 0, 0, AMBIENT_W, AMBIENT_H);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (mq.matches && !document.hidden) raf = requestAnimationFrame(tick);
    };
    sync();
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      width={AMBIENT_W}
      height={AMBIENT_H}
      className="absolute -inset-[8%] size-[116%] bg-obsidian [filter:blur(56px)_saturate(1.2)_brightness(0.6)]"
    />
  );
}

/** Thin gold line under the card that follows the film's playback. */
export function HeroFilmProgress() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;
    const mq = window.matchMedia(DESKTOP_MOTION);
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const video = heroVideo();
      if (!video || !video.duration) return;
      bar.style.transform = `scaleX(${(video.currentTime / video.duration).toFixed(4)})`;
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (mq.matches && !document.hidden) raf = requestAnimationFrame(tick);
    };
    sync();
    mq.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <span
      ref={ref}
      className="absolute inset-0 origin-left scale-x-0 bg-gold"
    />
  );
}
