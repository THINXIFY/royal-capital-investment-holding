"use client";

import type Lenis from "lenis";

/**
 * Bridge between the Lenis instance owned by <SmoothScroll> and UI that needs
 * to control scrolling (menu scroll lock, anchor navigation). Every function
 * works with or without Lenis (reduced motion = native scrolling).
 */
let lenis: Lenis | null = null;
let locks = 0;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
  if (instance && locks > 0) instance.stop();
}

export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  const root = document.documentElement;
  const scrollbar = window.innerWidth - root.clientWidth;
  root.style.setProperty("--scrollbar-compensation", `${scrollbar}px`);
  root.dataset.scrollLocked = "";
  lenis?.stop();
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  const root = document.documentElement;
  delete root.dataset.scrollLocked;
  root.style.removeProperty("--scrollbar-compensation");
  lenis?.start();
}

function headerOffset() {
  return (
    document.querySelector<HTMLElement>("header.site-header")?.offsetHeight ?? 0
  );
}

/**
 * Scroll so `target` sits directly below the fixed header (or to the top when
 * null), then move keyboard focus there without a second jump.
 */
export function scrollToElement(target: HTMLElement | null) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target
    ? target.getBoundingClientRect().top + window.scrollY - headerOffset()
    : 0;

  if (lenis && !reduced) {
    lenis.scrollTo(top, { duration: 1.1, force: true });
  } else {
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }

  if (target) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
}

/**
 * Scroll the page to an absolute position, through Lenis when it is active
 * (so its own target stays in sync) or natively otherwise. Used by pinned,
 * scroll-driven layouts to jump to a stage or chapter.
 */
export function scrollToY(top: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (lenis && !reduced) {
    lenis.scrollTo(top, { duration: 1.2, force: true });
  } else {
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
}
