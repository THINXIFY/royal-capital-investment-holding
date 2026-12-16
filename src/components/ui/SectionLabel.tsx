import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface SectionLabelProps {
  children: ReactNode;
  /** Optional index such as "01", rendered before the rule. */
  index?: string;
  className?: string;
}

/** Small gold uppercase eyebrow with a decorative leading rule. */
export function SectionLabel({
  children,
  index,
  className,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "text-micro tracking-micro inline-flex items-center gap-4 font-sans font-medium text-accent uppercase",
        className,
      )}
    >
      {index ? <span className="tabular-nums">{index}</span> : null}
      <span
        aria-hidden="true"
        className="h-px w-10 shrink-0 bg-current opacity-70"
      />
      <span>{children}</span>
    </p>
  );
}
