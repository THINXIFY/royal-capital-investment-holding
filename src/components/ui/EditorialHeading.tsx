import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

const sizeClasses = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
} as const;

export type HeadingSize = keyof typeof sizeClasses;
/** "p" is for visual-only uses (e.g. specimens) that must not enter the outline. */
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";

type EditorialHeadingProps = {
  /** Semantic level — chosen for document outline, independent of size. */
  as?: HeadingTag;
  /** Visual size from the type scale. */
  size?: HeadingSize;
} & ComponentPropsWithoutRef<"h2">;

/**
 * Playfair Display heading. Wrap words in <em> for gold italic emphasis:
 *   <EditorialHeading>Capital, held with <em>patience</em></EditorialHeading>
 */
export function EditorialHeading({
  as: Tag = "h2",
  size = "h2",
  className,
  ...props
}: EditorialHeadingProps) {
  return (
    <Tag
      data-size={size}
      className={cn(
        "editorial-heading font-serif font-normal text-fg",
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}
