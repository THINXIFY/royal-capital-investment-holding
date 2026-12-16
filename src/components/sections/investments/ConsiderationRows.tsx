"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";

import type { ManagedImage } from "@/data/images";
import { investmentConsiderations } from "@/data/investments";
import { cn } from "@/lib/cn";

const criteria = investmentConsiderations.criteria;

/**
 * IS-05 editorial process rows. The introduction (with a contextual
 * photograph that crossfades to the active criterion) stays sticky on the
 * left; on the right five ruled rows, one open at a time, expand through the
 * grid-rows 0fr → 1fr technique. Collapsed content is inert.
 */
export function ConsiderationRows({
  intro,
  cta,
  images,
}: {
  intro: ReactNode;
  cta: ReactNode;
  images: readonly ManagedImage[];
}) {
  const [open, setOpen] = useState<number | null>(0);
  const [shown, setShown] = useState(0);
  const base = useId();

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    if (next !== null) setShown(next);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
      <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:col-span-5 lg:self-start">
        {intro}
        {/* Contextual photograph: crossfades with the active criterion. */}
        <figure
          className="relative mt-9 aspect-[16/10] overflow-hidden rounded-tr-[2.5rem] bg-silver"
          aria-live="off"
        >
          {images.map((img, i) => (
            <Image
              key={img.src}
              src={img.src}
              alt={i === shown ? img.alt : ""}
              aria-hidden={i !== shown}
              fill
              sizes="(min-width: 1024px) 34vw, 92vw"
              className={cn(
                "object-cover transition-[opacity,transform] duration-[900ms] ease-(--ease-editorial)",
                i === shown
                  ? "scale-100 opacity-100"
                  : "scale-[1.04] opacity-0",
              )}
            />
          ))}
          <figcaption className="absolute bottom-0 left-0 flex items-center gap-2.5 bg-pearl pt-2.5 pr-4 text-micro tracking-micro font-medium text-fg uppercase">
            <span className="font-serif text-[0.875rem] tracking-normal text-accent normal-case italic tabular-nums">
              {criteria[shown]?.number}
            </span>
            {criteria[shown]?.title}
          </figcaption>
        </figure>
        <div className="mt-8 hidden lg:block">{cta}</div>
      </div>

      <div className="lg:col-span-7">
        <ul className="border-b border-line">
          {criteria.map((c, i) => {
            const expanded = open === i;
            return (
              <li key={c.number} className="relative border-t border-line">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -top-px left-0 h-px bg-gold transition-[width] duration-700 ease-(--ease-editorial)",
                    expanded ? "w-full" : "w-0",
                  )}
                />
                <h3>
                  <button
                    type="button"
                    id={`${base}-btn-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`${base}-panel-${i}`}
                    onClick={() => toggle(i)}
                    className="group/row flex min-h-[5.5rem] w-full items-center gap-5 py-5 text-left md:gap-8"
                  >
                    <span className="w-8 shrink-0 font-serif text-[1rem] text-accent italic tabular-nums">
                      {c.number}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.1] transition-colors duration-300",
                        expanded
                          ? "text-fg"
                          : "text-fg/60 group-hover/row:text-fg",
                      )}
                    >
                      {c.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "ml-auto font-sans text-[1.25rem] font-light text-accent transition-transform duration-500 ease-(--ease-editorial)",
                        expanded ? "rotate-45" : "rotate-0",
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={`${base}-panel-${i}`}
                  role="region"
                  aria-labelledby={`${base}-btn-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                    expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden" inert={!expanded}>
                    <p
                      className={cn(
                        "max-w-[34rem] pb-7 pl-[3.25rem] text-body-lg text-fg-muted transition-opacity duration-500 md:pl-16",
                        expanded ? "opacity-100 delay-150" : "opacity-0",
                      )}
                    >
                      {c.body}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-9 lg:hidden">{cta}</div>
      </div>
    </div>
  );
}
