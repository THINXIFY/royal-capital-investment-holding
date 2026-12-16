"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

import { gsap, ScrollTrigger } from "./gsap";
import { registerLenis, scrollToElement } from "./scroll";

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in
 * sync. Renders nothing. Skipped entirely when the user prefers reduced
 * motion, leaving native scrolling untouched.
 *
 * Also owns same-page anchor navigation (e.g. header links to "/#services"
 * while on "/"): offset below the fixed header, smooth with Lenis, native
 * otherwise, focus moved to the target section.
 */
export function SmoothScroll() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    registerLenis(lenis);

    const tick = (time: number) => lenis.raf(time * 1000);
    // GSAP's default lag smoothing is kept so a slow frame (e.g. hydration)
    // cannot make time-based intros jump to their end state.
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      registerLenis(null);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    // Late layout shifts (fonts, lazy images, disclosures) change the page
    // height after ScrollTrigger has measured; re-measure so triggers near the
    // end of the page stay reachable.
    let timer = 0;
    let cancelled = false;
    const schedule = (ms = 200) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => !cancelled && ScrollTrigger.refresh(),
        ms,
      );
    };
    let lastHeight = document.documentElement.scrollHeight;
    const observer = new ResizeObserver(() => {
      const height = document.documentElement.scrollHeight;
      if (height === lastHeight) return;
      lastHeight = height;
      schedule();
    });
    observer.observe(document.body);
    // Web fonts and split headings move content without always changing the
    // total height, so also re-measure once fonts are in and layout settles.
    void document.fonts?.ready.then(() => schedule(300));
    const settle = window.setTimeout(
      () => !cancelled && ScrollTrigger.refresh(),
      1200,
    );
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.clearTimeout(settle);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    // Capture phase runs before React/Next <Link> handlers, which then see
    // defaultPrevented and skip their own (instant) navigation.
    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank")
        return;

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname
      )
        return;

      const id = decodeURIComponent(url.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (id && !target) return;

      e.preventDefault();
      if (url.hash !== window.location.hash) {
        window.history.pushState(null, "", url.hash || url.pathname);
      }
      // Two frames: lets an open mobile menu close and release its scroll lock first.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => scrollToElement(target)),
      );
    };

    window.addEventListener("click", onClick, { capture: true });
    return () =>
      window.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
