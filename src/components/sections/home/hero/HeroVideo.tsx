"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const VIDEO_ID = "home-hero-video";
/** Set on the <video> while the visitor has paused it, so scrolling back never restarts it. */
const USER_PAUSED = "userPaused";
const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

/**
 * Homepage hero film (muted, seamless loop, decorative). The still image
 * underneath stays the LCP element and the fallback: the film loads after
 * hydration, fades in once it plays, and is never requested under reduced
 * motion or data saver. It pauses off-screen and in hidden tabs.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData;
    if (!window.matchMedia(MOTION_QUERY).matches || saveData) return;

    let onScreen = false;
    const sync = () => {
      if (onScreen && !document.hidden && !video.dataset[USER_PAUSED])
        video.play().catch(() => {
          /* Autoplay refused: the still image remains. */
        });
      else video.pause();
    };
    const onPlaying = () => {
      video.style.opacity = "1";
    };
    video.addEventListener("playing", onPlaying);
    video.src = window.matchMedia("(min-width: 768px)").matches
      ? "/video/hero-office-720.mp4"
      : "/video/hero-office-540.mp4";
    const io = new IntersectionObserver(([entry]) => {
      onScreen = Boolean(entry?.isIntersecting);
      sync();
    });
    io.observe(video);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.removeEventListener("playing", onPlaying);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  return (
    <video
      ref={ref}
      id={VIDEO_ID}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
      className="absolute inset-0 size-full object-cover object-[50%_45%] opacity-0 transition-opacity duration-700"
    />
  );
}

/** Pause / play control for the film (WCAG 2.2.2). Appears once the film has played. */
export function HeroVideoToggle() {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useEffect(() => {
    const video = document.getElementById(VIDEO_ID);
    if (!(video instanceof HTMLVideoElement)) return;
    const onPlaying = () => setState("playing");
    video.addEventListener("playing", onPlaying);
    return () => video.removeEventListener("playing", onPlaying);
  }, []);

  if (state === "idle") return null;
  const paused = state === "paused";
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      aria-label={paused ? "Play background video" : "Pause background video"}
      onClick={() => {
        const video = document.getElementById(VIDEO_ID);
        if (!(video instanceof HTMLVideoElement)) return;
        if (paused) {
          delete video.dataset[USER_PAUSED];
          void video.play().catch(() => undefined);
          setState("playing");
        } else {
          video.dataset[USER_PAUSED] = "true";
          video.pause();
          setState("paused");
        }
      }}
      className="grid size-8 shrink-0 place-items-center rounded-full border border-white/25 text-pearl/80 transition-colors duration-300 hover:border-gold hover:text-gold"
    >
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-3.5" />
    </button>
  );
}
