"use client";

import { useId, useState, useSyncExternalStore } from "react";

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
 * Ruled accordion (governance principles, FAQ): the first row open, one row
 * open at a time, and the open row can be closed again. Smooth height via
 * grid rows. Without JavaScript every row renders open (collapse styles only
 * under `.js`; `inert` only after hydration).
 */
export function Accordion({
  items,
}: {
  items: ReadonlyArray<{ number?: string; title: string; body: string }>;
}) {
  const [active, setActive] = useState<number | null>(0);
  const hydrated = useHydrated();
  const base = useId();

  return (
    <ul className="border-b border-line">
      {items.map((item, i) => {
        const on = i === active;
        return (
          <li key={item.title} className="relative border-t border-line">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -top-px left-0 h-0.5 bg-gold transition-[width] duration-700 ease-(--ease-editorial)",
                on ? "w-20" : "w-0",
              )}
            />
            <h3>
              <button
                type="button"
                id={`${base}-btn-${i}`}
                aria-expanded={on}
                aria-controls={`${base}-panel-${i}`}
                onClick={() => setActive(on ? null : i)}
                className="group/row flex min-h-16 w-full items-center gap-5 py-3.5 text-left"
              >
                {item.number ? (
                  <span
                    className={cn(
                      "w-7 shrink-0 font-serif text-[0.9375rem] italic tabular-nums transition-colors",
                      on ? "text-accent" : "text-fg-muted",
                    )}
                  >
                    {item.number}
                  </span>
                ) : null}
                <span
                  className={cn(
                    "font-serif text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-tight transition-colors duration-300",
                    on ? "text-fg" : "text-fg/80 group-hover/row:text-fg",
                  )}
                >
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative ml-auto grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    on
                      ? "border-gold bg-gold/10 text-fg"
                      : "border-line-strong text-fg group-hover/row:border-gold",
                  )}
                >
                  <span className="absolute h-px w-3 bg-current" />
                  <span
                    className={cn(
                      "absolute h-3 w-px bg-current transition-transform duration-300",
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
                <p
                  className={cn(
                    "max-w-[34rem] pr-12 pb-5 text-body text-fg-muted transition-opacity duration-500",
                    item.number && "pl-12",
                    on ? "opacity-100 delay-100" : "[.js_&]:opacity-0",
                  )}
                >
                  {item.body}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
