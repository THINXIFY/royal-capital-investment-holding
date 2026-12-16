"use client";

import Image from "next/image";
import { useId, useState } from "react";

import type { ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

interface FocusItem {
  title: string;
  body: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * SD-03 areas of interest.
 * lg+: four photographic panels side by side; the selected one widens
 *   (flex-grow transition) and reveals its description in a porcelain
 *   caption cutout, the others keep number + title over the photograph.
 *   Each panel's button stretches over the whole panel.
 * <lg: a ruled accordion; the open row shows its photograph and text.
 * One area is always selected; no automatic cycling. Collapsed text is
 * inert, so focus never lands in hidden content.
 */
export function FocusPanels({
  items,
  images,
}: {
  items: readonly FocusItem[];
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const base = useId();

  return (
    <ul className="border-b border-line lg:flex lg:h-[clamp(28rem,40vw,32rem)] lg:gap-3 lg:border-0">
      {items.map((item, i) => {
        const on = i === active;
        const img = images[i];
        return (
          <li
            key={item.title}
            className={cn(
              "relative border-t border-line lg:flex lg:min-w-0 lg:flex-col lg:justify-end lg:overflow-hidden lg:border-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-(--ease-editorial)",
              on ? "lg:grow-[3.4]" : "lg:grow",
              "lg:basis-0",
            )}
          >
            {/* Desktop photograph. */}
            {img ? (
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-navy lg:block"
              >
                <Image
                  src={img.src}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 46rem, 60vw"
                  className={cn(
                    "object-cover transition-[transform,filter] duration-[1200ms] ease-(--ease-editorial)",
                    on ? "scale-100" : "scale-[1.08] brightness-[0.8]",
                  )}
                />
                <span className="absolute inset-0 bg-linear-to-t from-obsidian/80 via-obsidian/15 to-transparent" />
              </div>
            ) : null}

            <div
              className={cn(
                "relative z-10 lg:transition-colors lg:duration-500",
                on
                  ? "lg:mr-[18%] lg:bg-porcelain lg:pt-5 lg:pr-6"
                  : "lg:px-4 lg:pb-5",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-px left-0 h-px bg-gold transition-[width] duration-700 ease-(--ease-editorial)",
                  on ? "w-full lg:w-16" : "w-0",
                )}
              />
              <h3>
                <button
                  type="button"
                  id={`${base}-btn-${i}`}
                  aria-expanded={on}
                  aria-controls={`${base}-panel-${i}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group/row flex min-h-[4.25rem] w-full items-center gap-5 py-4 text-left outline-offset-4 lg:min-h-0 lg:items-baseline lg:gap-3 lg:py-0",
                    // Stretch the hit area over the whole panel on desktop.
                    "lg:after:absolute lg:after:inset-x-0 lg:after:bottom-0 lg:after:h-[40rem]",
                  )}
                >
                  <span
                    className={cn(
                      "w-7 shrink-0 font-serif text-[0.9375rem] italic tabular-nums lg:w-auto",
                      on ? "text-accent" : "text-accent lg:text-gold",
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      "font-serif text-[1.375rem] leading-[1.15] transition-colors duration-300",
                      on
                        ? "text-fg lg:text-[clamp(1.5rem,1.2rem+0.6vw,1.875rem)]"
                        : "text-fg/80 group-hover/row:text-fg lg:text-[1.125rem] lg:text-white lg:group-hover/row:text-white",
                    )}
                  >
                    {item.title}
                  </span>
                </button>
              </h3>
              <div
                id={`${base}-panel-${i}`}
                role="region"
                aria-labelledby={`${base}-btn-${i}`}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                  on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden" inert={!on}>
                  <div
                    className={cn(
                      "pb-6 pl-12 transition-opacity duration-500 lg:pt-3 lg:pb-5 lg:pl-0",
                      on ? "opacity-100 delay-200" : "opacity-0",
                    )}
                  >
                    {img ? (
                      <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-tr-[1.75rem] bg-silver lg:hidden">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="92vw"
                          className="object-cover"
                        />
                      </div>
                    ) : null}
                    <p className="max-w-[30rem] text-body text-fg-muted">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
