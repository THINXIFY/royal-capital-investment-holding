import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/cn";

/**
 * Column presets collapse mobile-first.
 * `12` is the raw layout grid (4 → 8 → 12 tracks); place children with
 * col-span-* utilities, e.g. "col-span-4 md:col-span-5 lg:col-span-7".
 */
const columns = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  12: "grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
} as const;

const gaps = {
  none: "gap-0",
  default: "gap-(--grid-gap)",
  loose: "gap-x-(--grid-gap) gap-y-(--grid-gap-lg)",
} as const;

type ResponsiveGridProps<T extends ElementType> = {
  as?: T;
  cols?: keyof typeof columns;
  gap?: keyof typeof gaps;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function ResponsiveGrid<T extends ElementType = "div">({
  as,
  cols = 3,
  gap = "default",
  className,
  ...props
}: ResponsiveGridProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn("grid min-w-0", columns[cols], gaps[gap], className)}
      {...props}
    />
  );
}
