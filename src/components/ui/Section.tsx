import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

const tones = {
  light: "bg-white",
  pearl: "bg-pearl",
  porcelain: "bg-porcelain",
  navy: "bg-navy",
  dark: "bg-obsidian",
} as const;

export type SectionTone = keyof typeof tones;

const spacings = {
  default: "py-(--section-y)",
  compact: "py-[calc(var(--section-y)*0.6)]",
  none: "",
} as const;

type SectionProps = {
  tone?: SectionTone;
  spacing?: keyof typeof spacings;
} & ComponentPropsWithoutRef<"section">;

/**
 * Full-bleed page band. Sets `data-tone`, which re-maps the semantic colour
 * tokens (fg, fg-muted, accent, line, button colours) for everything inside.
 * Give it an aria-labelledby pointing at its heading where one exists.
 */
export function Section({
  tone = "light",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      data-tone={tone}
      className={cn("relative", tones[tone], spacings[spacing], className)}
      {...props}
    />
  );
}
