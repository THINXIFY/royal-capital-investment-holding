"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { responsibility } from "@/data/about";
import type { ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

/**
 * AB-05 expandable editorial rows (disclosure pattern: one row open at a
 * time; the open row can be closed). Height animates through the
 * grid-template-rows 0fr → 1fr technique (no measuring, no layout jank);
 * collapsed content is inert so it never takes focus.
 */
export function GovernanceRows({
  images,
}: {
  images: readonly ManagedImage[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <ul className="border-b border-line">
      {responsibility.items.map((item, i) => {
        const expanded = open === i;
        const img = images[i];
        return (
          <li key={item.number} className="border-t border-line">
            <h3>
              <button
                type="button"
                id={`${baseId}-btn-${i}`}
                aria-expanded={expanded}
                aria-controls={`${baseId}-panel-${i}`}
                onClick={() => setOpen(expanded ? null : i)}
                className="group/row flex min-h-[4.5rem] w-full items-center gap-5 py-4 text-left md:gap-8"
              >
                <span className="w-8 font-serif text-[0.9375rem] text-accent italic tabular-nums">
                  {item.number}
                </span>
                <span
                  className={cn(
                    "font-serif text-[1.375rem] leading-tight transition-colors duration-300 md:text-[1.625rem]",
                    expanded ? "text-fg" : "text-fg/75 group-hover/row:text-fg",
                  )}
                >
                  {item.title}
                </span>
                {/* Plus / minus: the vertical stroke folds away when open. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative ml-auto grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    expanded
                      ? "border-gold bg-gold/10"
                      : "border-line-strong group-hover/row:border-gold",
                  )}
                >
                  <span className="absolute h-px w-3.5 bg-current text-fg" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-px bg-current text-fg transition-transform duration-300 ease-(--ease-editorial)",
                      expanded ? "scale-y-0" : "scale-y-100",
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`${baseId}-panel-${i}`}
              role="region"
              aria-labelledby={`${baseId}-btn-${i}`}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden" inert={!expanded}>
                <div className="grid gap-5 pb-7 pl-[3.25rem] sm:grid-cols-[1fr_11rem] sm:items-start md:gap-8 md:pl-16">
                  <p
                    className={cn(
                      "max-w-[30rem] text-body text-fg-muted transition-opacity duration-500",
                      expanded ? "opacity-100 delay-150" : "opacity-0",
                    )}
                  >
                    {item.body}
                  </p>
                  {img ? (
                    <div
                      className={cn(
                        "relative aspect-[4/3] w-40 overflow-hidden rounded-tr-[1.25rem] transition-[opacity,clip-path] duration-700 ease-(--ease-editorial) sm:w-full",
                        expanded
                          ? "opacity-100 [clip-path:inset(0_0_0_0)]"
                          : "opacity-0 [clip-path:inset(0_0_0_100%)]",
                      )}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="11rem"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
