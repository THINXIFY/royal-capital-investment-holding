import { ViewTransition, type ReactNode } from "react";

import { HERO_MORPH_TYPE } from "@/lib/hero-morph";

/**
 * Names a hero photograph for the homepage → /investments morph. Only
 * navigations carrying HERO_MORPH_TYPE animate it; every other transition
 * leaves it alone (default/share "none"). The child must be a single DOM
 * element whose box is the visible photo area.
 */
export function HeroMorphMedia({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      name="hero-media"
      share={{ [HERO_MORPH_TYPE]: "hero-morph", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
