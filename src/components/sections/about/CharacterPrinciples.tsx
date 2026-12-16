"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { character } from "@/data/about";
import type { ManagedImage } from "@/data/images";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * AB-04 interactive layer: four principle selectors over a full-bleed
 * photographic background that crossfades with the selection.
 * - ≥ lg: WAI-ARIA tabs (vertical; arrows, Home/End). A gold indicator glides
 *   to the active row; the expanded statement crossfades beside the list.
 * - < lg: an accordion; the open item shows its statement and photograph.
 * Manual selection only (no auto-cycling). Crossfades are CSS opacity /
 * Motion, both neutralised under reduced motion.
 */
export function CharacterPrinciples({
  images,
}: {
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const [mobileOpen, setMobileOpen] = useState<number | null>(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const items = character.principles;
  const current = items[active] ?? items[0];

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const next = {
      ArrowDown: i === last ? 0 : i + 1,
      ArrowRight: i === last ? 0 : i + 1,
      ArrowUp: i === 0 ? last : i - 1,
      ArrowLeft: i === 0 ? last : i - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const select = (i: number) => {
    setActive(i);
    setMobileOpen((open) => (open === i ? null : i));
  };

  if (!current) return null;

  return (
    <>
      {/* Background photography (decorative here; each image is also shown with its alt text in the mobile accordion). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-1000 ease-(--ease-editorial)",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.92)_0%,rgb(9_27_51/0.86)_45%,rgb(9_27_51/0.62)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-linear-to-b from-navy to-transparent" />
      </div>

      {/* Desktop: vertical tabs + expanded statement. */}
      <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-(--grid-gap)">
        <div
          role="tablist"
          aria-label="Our principles"
          aria-orientation="vertical"
          className="relative col-span-5 border-b border-line"
        >
          {/* Gliding indicator: one row tall, moved by transform. */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-[4.75rem] w-0.5 bg-gold transition-transform duration-500 ease-(--ease-editorial)"
            style={{ transform: `translateY(${active * 100}%)` }}
          />
          {items.map((p, i) => {
            const selected = i === active;
            return (
              <button
                key={p.number}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "flex h-[4.75rem] w-full items-center gap-6 border-t border-line pr-4 pl-7 text-left transition-colors duration-300",
                  selected ? "text-fg" : "text-fg-muted hover:text-fg",
                )}
              >
                <span className="font-serif text-[0.9375rem] text-accent italic tabular-nums">
                  {p.number}
                </span>
                <span className="font-serif text-[1.375rem] leading-tight">
                  {p.title}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "ml-auto h-px origin-right bg-gold/70 transition-[width] duration-500 ease-(--ease-editorial)",
                    selected ? "w-12" : "w-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="col-span-6 col-start-7 self-center"
        >
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={current.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease },
                  }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.25 } }}
                >
                  <p
                    aria-hidden="true"
                    className="font-serif text-[6.5rem] leading-[0.8] tracking-[-0.04em] text-gold/80 italic"
                  >
                    {current.number}
                  </p>
                  <h3 className="mt-8 font-serif text-[clamp(1.875rem,1.4rem+1.2vw,2.5rem)] leading-[1.1] text-fg">
                    {current.title}
                  </h3>
                  <p className="mt-5 max-w-[30rem] text-body-lg text-fg-muted">
                    {current.body}
                  </p>
                </m.div>
              </AnimatePresence>
            </MotionConfig>
          </LazyMotion>
        </div>
      </div>

      {/* Mobile: accordion with contextual photography. */}
      <ul className="mt-10 border-b border-line lg:hidden">
        {items.map((p, i) => {
          const open = mobileOpen === i;
          const img = images[i];
          return (
            <li key={p.number} className="border-t border-line">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${baseId}-acc-${i}`}
                  id={`${baseId}-acc-btn-${i}`}
                  onClick={() => select(i)}
                  className="flex min-h-16 w-full items-center gap-4 py-4 text-left"
                >
                  <span className="font-serif text-[0.875rem] text-accent italic tabular-nums">
                    {p.number}
                  </span>
                  <span className="font-serif text-[1.25rem] leading-tight text-fg">
                    {p.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative ml-auto size-3.5 shrink-0"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px bg-gold" />
                    <span
                      className={cn(
                        "absolute inset-y-0 left-1/2 w-px bg-gold transition-transform duration-300",
                        open ? "scale-y-0" : "scale-y-100",
                      )}
                    />
                  </span>
                </button>
              </h3>
              <div
                id={`${baseId}-acc-${i}`}
                role="region"
                aria-labelledby={`${baseId}-acc-btn-${i}`}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden" inert={!open}>
                  <p className="pb-5 text-body text-fg-muted">{p.body}</p>
                  {img ? (
                    <div className="relative mb-6 aspect-[16/9] overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
