import type { ReactNode } from "react";

import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";

interface SectionIntroProps {
  /** id of the heading (sections reference it via aria-labelledby). */
  id: string;
  label: string;
  /** Two lines; the second renders as antique-gold italic emphasis. */
  title: readonly [string, string];
  description?: ReactNode;
  /** split: heading left, description right (bottom-aligned) · stack: one column · center. */
  layout?: "split" | "stack" | "center";
  className?: string;
}

/**
 * Shared editorial section opening: label → two-line Playfair heading →
 * optional description. Wired for SectionFx (label/description fade, heading
 * line mask reveal). Layout varies per section to avoid repetition.
 */
export function SectionIntro({
  id,
  label,
  title,
  description,
  layout = "split",
  className,
}: SectionIntroProps) {
  const heading = (
    <EditorialHeading id={id} size="h2" data-fx="heading" className="mt-7">
      {title[0]}
      <br />
      <em>{title[1]}</em>
    </EditorialHeading>
  );

  if (layout === "split") {
    return (
      <div
        className={cn(
          "grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)",
          className,
        )}
      >
        <div className="lg:col-span-7">
          <div data-fx="reveal">
            <SectionLabel>{label}</SectionLabel>
          </div>
          {heading}
        </div>
        {description ? (
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="max-w-[34rem] text-body text-fg-muted lg:col-span-5 lg:pb-1.5"
          >
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={cn(
        layout === "center" && "mx-auto flex flex-col items-center text-center",
        className,
      )}
    >
      <div data-fx="reveal">
        <SectionLabel>{label}</SectionLabel>
      </div>
      {heading}
      {description ? (
        <p
          data-fx="reveal"
          data-fx-delay="0.15"
          className={cn(
            "mt-6 max-w-[38rem] text-body text-fg-muted",
            layout === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
