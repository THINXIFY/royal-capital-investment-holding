"use client";

/**
 * Single client-only GSAP entry point. Import gsap / ScrollTrigger / useGSAP
 * from here so plugins are registered exactly once, and never on the server.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

export const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export { gsap, ScrollTrigger, useGSAP };
