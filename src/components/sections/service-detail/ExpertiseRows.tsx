"use client";

import Image from "next/image";
import { useId, useState, useSyncExternalStore } from "react";

import type { ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

const noop = () => () => {};
/** True only after hydration (false on the server and without JavaScript). */
const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

/**
 * SP-03 areas of expertise. Four ruled rows with a clear +/– control; the
 * first is open. Opening a row (one at a time) reveals its description and
 * crossfades the large preview beside the list; below lg the photograph
 * sits inside the open row instead. Without JavaScript every row renders
 * open and readable (collapse styles apply only under `.js`; `inert` only
 * after hydration).
 */
export function ExpertiseRows({
  items,
  images,
}: {
  items: ReadonlyArray<{ title: string; body: string }>;
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const hydrated = useHydrated();
  const base = useId();

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-(--grid-gap)">
      <ul className="border-b border-line lg:col-span-6">
        {items.map((item, i) => {
          const on = i === active;
          const img = images[i];
          return (
            <li key={item.title} className="relative border-t border-line">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-px left-0 h-0.5 bg-gold transition-[width] duration-700 ease-(--ease-editorial)",
                  on ? "w-24" : "w-0",
                )}
              />
              <h3>
                <button
                  type="button"
                  id={`${base}-btn-${i}`}
                  aria-expanded={on}
                  aria-controls={`${base}-panel-${i}`}
                  onClick={() => setActive(i)}
                  className="group/row flex min-h-[4.5rem] w-full items-center gap-5 py-4 text-left md:gap-6"
                >
                  <span className="w-7 shrink-0 font-serif text-[1rem] text-accent italic tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-serif text-[clamp(1.3125rem,1.15rem+0.6vw,1.75rem)] leading-[1.2] transition-colors duration-300",
                      on ? "text-fg" : "text-fg/80 group-hover/row:text-fg",
                    )}
                  >
                    {item.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative ml-auto grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                      on
                        ? "border-gold bg-gold/10 text-fg"
                        : "border-line-strong text-fg group-hover/row:border-gold",
                    )}
                  >
                    <span className="absolute h-px w-3.5 bg-current" />
                    <span
                      className={cn(
                        "absolute h-3.5 w-px bg-current transition-transform duration-300",
                        on ? "scale-y-0" : "scale-y-100",
                      )}
                    />
                  </span>
                </button>
              </h3>
              <div
                id={`${base}-panel-${i}`}
                role="region"
                aria-labelledby={`${base}-btn-${i}`}
                className={cn(
                  "grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                  !on && "[.js_&]:grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden" inert={hydrated && !on}>
                  <div
                    className={cn(
                      "pb-6 pl-12 transition-opacity duration-500",
                      on ? "opacity-100 delay-150" : "[.js_&]:opacity-0",
                    )}
                  >
                    <p className="max-w-[32rem] text-body text-fg-muted">
                      {item.body}
                    </p>
                    {img ? (
                      <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-tr-[1.75rem] bg-silver lg:hidden">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          style={{ objectPosition: img.position }}
                          sizes="92vw"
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

      {/* Large preview (lg+), crossfading with the open area. */}
      <figure className="relative hidden lg:col-span-6 lg:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[5/4] overflow-hidden rounded-tl-[3rem] bg-silver">
          {images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={i === active ? img.alt : ""}
              aria-hidden={i !== active}
              fill
              style={{ objectPosition: img.position }}
              sizes="(min-width: 1280px) 38rem, 46vw"
              className={cn(
                "object-cover transition-[opacity,transform] duration-[900ms] ease-(--ease-editorial)",
                i === active
                  ? "scale-100 opacity-100"
                  : "scale-[1.05] opacity-0",
              )}
            />
          ))}
          <figcaption className="absolute right-0 bottom-0 flex items-center gap-2.5 bg-porcelain pt-2.5 pl-4 text-micro tracking-micro font-medium text-fg uppercase">
            <span className="font-serif text-[0.875rem] tracking-normal text-accent normal-case italic tabular-nums">
              {String(active + 1).padStart(2, "0")}
            </span>
            {items[active]?.title}
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
