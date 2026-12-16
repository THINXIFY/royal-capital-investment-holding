import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/cn";

const sizes = {
  default: "max-w-[calc(var(--container-default)+var(--gutter)*2)]",
  wide: "max-w-[calc(var(--container-wide)+var(--gutter)*2)]",
  narrow: "max-w-[calc(var(--container-narrow)+var(--gutter)*2)]",
} as const;

export type ContainerSize = keyof typeof sizes;

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: ContainerSize;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Centred, gutter-padded content column. 1240 / 1440 / 760px content widths. */
export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ...props
}: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return (
    <Tag
      className={cn("mx-auto w-full px-(--gutter)", sizes[size], className)}
      {...props}
    />
  );
}
