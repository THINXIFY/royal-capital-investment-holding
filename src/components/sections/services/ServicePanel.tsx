"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import type { ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

const ROMAN = ["i", "ii", "iii"] as const;

/**
 * One horizontal service panel: photograph + editorial content surface.
 * `imageRight` alternates by row; `navy` gives selected panels a navy
 * surface. A clearly labelled control expands the three areas of interest
 * (grid-rows 0fr → 1fr, inert when closed) while the photograph settles
 * into a slow zoom. The detail link renders only once the route exists.
 */
export function ServicePanel({
  number,
  name,
  subtitle,
  description,
  summary,
  areas,
  image,
  imageRight,
  navy,
  href,
}: {
  number: string;
  name: string;
  subtitle: string;
  description: string;
  summary: string;
  areas: readonly string[];
  image: ManagedImage;
  imageRight: boolean;
  navy: boolean;
  href: string | null;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <article
      data-tone={navy ? "navy" : undefined}
      className={cn(
        "group/panel grid",
        imageRight ? "sm:grid-cols-[1fr_38%]" : "sm:grid-cols-[40%_1fr]",
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden bg-navy sm:aspect-auto sm:min-h-[17.5rem]",
          imageRight && "sm:order-last",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          style={{ objectPosition: image.position }}
          sizes="(min-width: 1024px) 20rem, (min-width: 640px) 40vw, 92vw"
          className={cn(
            "object-cover transition-transform duration-[1400ms] ease-(--ease-editorial) group-hover/panel:scale-[1.04]",
            open && "scale-[1.08] group-hover/panel:scale-[1.08]",
          )}
        />
        {/* Number cut into the outer top corner. */}
        <span
          className={cn(
            "absolute top-0 py-2 font-serif text-[0.9375rem] italic tabular-nums",
            imageRight ? "right-0 pl-3.5" : "left-0 pr-3.5",
            navy ? "bg-navy text-gold" : "bg-porcelain text-accent",
          )}
        >
          {number}
        </span>
      </div>

      <div
        className={cn(
          "flex flex-col px-0 pt-6 pb-2 sm:py-1",
          imageRight ? "sm:pr-7" : "sm:pl-7",
          navy && "bg-navy px-6 pb-6 sm:px-7 sm:py-7",
        )}
      >
        <h3 className="font-serif text-[1.5rem] leading-[1.15] text-fg md:text-[1.6875rem]">
          {name}
        </h3>
        <p className="mt-1.5 font-serif text-[1.0625rem] text-accent italic">
          {subtitle}
        </p>
        <p className="mt-4 text-small text-fg-muted">{description}</p>

        <div className="mt-auto pt-5">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-areas`}
            onClick={() => setOpen((v) => !v)}
            className="group/btn flex min-h-11 items-center gap-3 text-[0.6875rem] font-medium tracking-[0.16em] text-fg uppercase"
          >
            <span
              aria-hidden="true"
              className={cn(
                "relative grid size-8 place-items-center rounded-full border transition-colors duration-300",
                open
                  ? "border-gold bg-gold/15"
                  : "border-line-strong group-hover/btn:border-gold",
              )}
            >
              <span className="absolute h-px w-3 bg-current" />
              <span
                className={cn(
                  "absolute h-3 w-px bg-current transition-transform duration-300",
                  open ? "scale-y-0" : "scale-y-100",
                )}
              />
            </span>
            {open ? "Hide areas of focus" : "Areas of focus"}
          </button>

          <div
            id={`${id}-areas`}
            role="region"
            aria-label={`${name}: areas of focus`}
            className={cn(
              "grid transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <div className="overflow-hidden" inert={!open}>
              <div
                className={cn(
                  "pt-4 transition-opacity duration-500",
                  open ? "opacity-100 delay-150" : "opacity-0",
                )}
              >
                <ul className="border-t border-line">
                  {areas.map((a, i) => (
                    <li
                      key={a}
                      className="flex items-baseline gap-3 border-b border-line py-2.5"
                    >
                      <span className="w-6 font-serif text-[0.8125rem] text-accent italic">
                        {ROMAN[i]}
                      </span>
                      <span className="font-serif text-[1.0625rem] text-fg">
                        {a}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-fg-muted">
                  {summary}
                </p>
                {href ? (
                  <Link
                    href={href}
                    className="mt-3 inline-flex items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-fg uppercase hover:text-accent"
                  >
                    View service{" "}
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
