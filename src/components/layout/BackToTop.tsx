"use client";

import { ArrowUp } from "lucide-react";

import { scrollToElement } from "@/components/animation/scroll";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";

/** Smoothly returns to the top of the page (Lenis-aware) and moves focus to the main landmark. */
export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => scrollToElement(document.getElementById(MAIN_CONTENT_ID))}
      className="group/top inline-flex min-h-11 items-center gap-3 text-[0.8125rem] font-medium text-fg transition-colors duration-300 hover:text-gold"
    >
      Back to top
      <span className="grid size-9 place-items-center rounded-full border border-white/25 transition-colors duration-300 group-hover/top:border-gold">
        <ArrowUp
          aria-hidden="true"
          strokeWidth={1.25}
          className="size-4 transition-[translate] duration-300 ease-(--ease-editorial) group-hover/top:-translate-y-0.5"
        />
      </span>
    </button>
  );
}
