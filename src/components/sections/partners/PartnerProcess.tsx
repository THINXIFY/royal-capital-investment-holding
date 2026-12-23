"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import type { ManagedImage } from "@/data/images";
import { partnershipApproach } from "@/data/partners";
import { cn } from "@/lib/cn";

const stages = partnershipApproach.stages;
const N = stages.length;

/**
 * PT-03 four-stage process (not pinned, no cycling). A horizontal row of
 * numbered stages on a gold line that draws to the active stage; beneath,
 * one shared panoramic preview whose photographs change through a
 * left-to-right mask, with the active stage (large numeral, title, text)
 * set beside it. Arrow keys, Home / End and previous / next move between
 * stages. Below md the stages stack vertically.
 */
export function PartnerProcess({
  images,
}: {
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const go = (i: number, focus = false) => {
    const next = Math.max(0, Math.min(N - 1, i));
    setActive(next);
    if (focus) tabs.current[next]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: N - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    go(next, true);
  };
  const current = stages[active]!;
  const progress = active / (N - 1);

  return (
    <div>
      {/* Stage row. */}
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute top-[1.125rem] right-[12.5%] left-[12.5%] hidden h-px bg-line md:block"
        />
        <span
          aria-hidden="true"
          className="absolute top-[1.125rem] left-[12.5%] hidden h-px bg-gold transition-[width] duration-700 ease-(--ease-editorial) md:block"
          style={{ width: `${progress * 75}%` }}
        />
        <div
          role="tablist"
          aria-label="Partnership process"
          className="relative grid gap-2 md:grid-cols-4 md:gap-0"
        >
          {stages.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.number}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={on}
                aria-controls={`${base}-panel`}
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group/s flex items-center gap-4 text-left md:flex-col md:gap-3 md:text-center"
              >
                <span
                  className={cn(
                    "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border font-serif text-[0.875rem] italic tabular-nums transition-colors duration-500",
                    on
                      ? "border-navy bg-navy text-gold"
                      : i < active
                        ? "border-gold bg-pearl text-accent"
                        : "border-line-strong bg-pearl text-fg-muted group-hover/s:border-gold",
                  )}
                >
                  {s.number}
                </span>
                <span
                  className={cn(
                    "font-serif text-[1.1875rem] leading-tight transition-colors",
                    on ? "text-fg" : "text-fg/75 group-hover/s:text-fg",
                  )}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shared preview + active stage. */}
      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${active}`}
        className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-(--grid-gap)"
      >
        <div className="relative lg:col-span-8">
          <div
            className="relative aspect-[16/9] overflow-hidden bg-silver"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 100% 88%, 90% 88%, 90% 100%, 0 100%)",
            }}
          >
            {images.map((img, i) => (
              <div
                key={img.src}
                aria-hidden={i !== active}
                className={cn(
                  "absolute inset-0 transition-[clip-path] duration-[900ms] ease-(--ease-editorial)",
                  i === active
                    ? "z-10 [clip-path:inset(0_0_0_0)]"
                    : i < active
                      ? "[clip-path:inset(0_100%_0_0)]"
                      : "[clip-path:inset(0_0_0_100%)]",
                )}
              >
                <Image
                  src={img.src}
                  alt={i === active ? img.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 50rem, 92vw"
                  className={cn(
                    "object-cover transition-transform duration-[1400ms] ease-(--ease-editorial)",
                    i === active ? "scale-100" : "scale-[1.06]",
                  )}
                />
              </div>
            ))}
          </div>
          <span
            aria-hidden="true"
            className="absolute -top-3 -left-3 hidden h-20 w-20 border-t border-l border-gold/60 sm:block"
          />
        </div>

        <div className="relative flex flex-col justify-between border-t border-line pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div
            key={current.number}
            className="motion-safe:animate-[panel-in_0.5s_var(--ease-editorial)_both]"
          >
            <p
              aria-hidden="true"
              className="font-serif text-[5.5rem] leading-none text-accent italic tabular-nums md:text-[7rem]"
            >
              {current.number}
            </p>
            <h3 className="mt-4 font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-tight text-fg">
              {current.title}
            </h3>
            <p className="mt-3 max-w-[24rem] text-body-lg text-fg-muted">
              {current.body}
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous stage"
              className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === N - 1}
              aria-label="Next stage"
              className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-gold hover:text-accent disabled:opacity-35"
            >
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
            <span
              aria-hidden="true"
              className="ml-2 font-serif text-[0.9375rem] text-accent italic tabular-nums"
            >
              {current.number}{" "}
              <span className="text-fg-muted">
                / {String(N).padStart(2, "0")}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
