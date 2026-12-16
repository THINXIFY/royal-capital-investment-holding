import { cn } from "@/lib/cn";

interface DividerProps {
  /** line: full-width hairline · accent: short gold rule · strong: darker hairline */
  variant?: "line" | "accent" | "strong";
  className?: string;
  /** Decorative dividers are hidden from assistive tech (default). */
  decorative?: boolean;
}

const variants = {
  line: "w-full border-line",
  strong: "w-full border-line-strong",
  accent: "w-12 border-accent",
} as const;

export function Divider({
  variant = "line",
  className,
  decorative = true,
}: DividerProps) {
  return (
    <hr
      aria-hidden={decorative || undefined}
      className={cn("m-0 h-0 border-0 border-t", variants[variant], className)}
    />
  );
}
