"use client";

import type { ReactNode } from "react";

import { HorizontalJourney } from "@/components/animation/HorizontalJourney";
import { investmentJourney } from "@/data/strategy";

/** ST-03 investment journey: the shared HorizontalJourney, one chapter per viewport. */
export function InvestmentJourney({ children }: { children: ReactNode[] }) {
  return (
    <HorizontalJourney
      items={investmentJourney.chapters.map((c) => ({
        number: c.number,
        name: c.name,
        theme: c.theme,
      }))}
      navLabel={investmentJourney.navLabel}
      regionLabel="Investment journey chapters"
      idPrefix="journey-ch"
      variant="full"
    >
      {children}
    </HorizontalJourney>
  );
}
