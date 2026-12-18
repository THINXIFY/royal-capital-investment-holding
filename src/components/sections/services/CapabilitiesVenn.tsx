"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import Image from "next/image";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import type { ManagedImage } from "@/data/images";
import { connectedCapabilities } from "@/data/services-page";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";

const themes = connectedCapabilities.themes;
const serviceName = (slug: string) =>
  services.find((s) => s.slug === slug)?.name ?? slug;

/* Geometry (viewBox 520 × 470): three overlapping circles. */
const R = 132;
const CIRCLES = [
  { cx: 190, cy: 175 },
  { cx: 330, cy: 175 },
  { cx: 260, cy: 296 },
] as const;
/** Label anchor (as % of the viewBox) for each theme's selector. */
const LABELS = [
  { x: 118 / 520, y: 132 / 470 },
  { x: 402 / 520, y: 132 / 470 },
  { x: 260 / 520, y: 388 / 470 },
] as const;

/**
 * SV-04 relationship diagram. Three overlapping architectural circles
 * (Capital, Assets, Strategy) with soft radial shading and thin gold
 * strokes. Selecting a theme (tablist: click or arrow keys) lights its
 * circle, draws a slow dashed stroke around it and updates the detail,
 * related services and photograph. Below md: a compact selector instead
 * of the diagram. Conceptual only.
 */
export function CapabilitiesVenn({
  intro,
  images,
}: {
  intro: ReactNode;
  images: readonly ManagedImage[];
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const panelId = `${base}-panel`;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const current = themes[active]!;

  const onKey = (e: KeyboardEvent, i: number, prefix: string) => {
    const n = themes.length;
    const map: Record<string, number> = {
      ArrowRight: (i + 1) % n,
      ArrowDown: (i + 1) % n,
      ArrowLeft: (i - 1 + n) % n,
      ArrowUp: (i - 1 + n) % n,
      Home: 0,
      End: n - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[`${prefix}${next}`]?.focus();
  };

  const tabProps = (i: number, prefix: string) => ({
    ref: (el: HTMLButtonElement | null) => {
      refs.current[`${prefix}${i}`] = el;
    },
    type: "button" as const,
    role: "tab",
    id: `${base}-${prefix}-${i}`,
    "aria-selected": i === active,
    "aria-controls": panelId,
    tabIndex: i === active ? 0 : -1,
    onClick: () => setActive(i),
    onKeyDown: (e: KeyboardEvent) => onKey(e, i, prefix),
  });

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          {/* Diagram (md+). */}
          <div className="hidden md:block lg:col-span-6">
            <div className="relative mx-auto aspect-[52/47] w-full max-w-[34rem]">
              <svg
                viewBox="0 0 520 470"
                aria-hidden="true"
                className="absolute inset-0 size-full overflow-visible"
              >
                <defs>
                  {CIRCLES.map((c, i) => (
                    <radialGradient
                      key={i}
                      id={`${base}-g${i}`}
                      cx="40%"
                      cy="35%"
                      r="75%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#ffffff"
                        stopOpacity="0.07"
                      />
                      <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                    </radialGradient>
                  ))}
                  <radialGradient id={`${base}-ga`} cx="40%" cy="35%" r="80%">
                    <stop
                      offset="0%"
                      stopColor="var(--color-gold)"
                      stopOpacity="0.28"
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--color-gold)"
                      stopOpacity="0.04"
                    />
                  </radialGradient>
                </defs>
                {/* Faint construction lines. */}
                <line
                  x1="20"
                  y1="175"
                  x2="500"
                  y2="175"
                  stroke="#ffffff"
                  strokeOpacity="0.06"
                />
                <line
                  x1="260"
                  y1="20"
                  x2="260"
                  y2="450"
                  stroke="#ffffff"
                  strokeOpacity="0.06"
                />
                {CIRCLES.map((c, i) => {
                  const on = i === active;
                  return (
                    <g key={i}>
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={R}
                        fill={on ? `url(#${base}-ga)` : `url(#${base}-g${i})`}
                        className="transition-[fill] duration-500"
                      />
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={R}
                        fill="none"
                        stroke="var(--color-gold)"
                        strokeWidth={on ? 1.5 : 1}
                        strokeOpacity={on ? 1 : 0.35}
                        className={cn(
                          "transition-[stroke-opacity] duration-500",
                          on && "connection-flow",
                        )}
                      />
                    </g>
                  );
                })}
                {/* Centre: shared ground. */}
                <circle cx="260" cy="215" r="4" fill="var(--color-gold)" />
                <line
                  x1="260"
                  y1="215"
                  x2={CIRCLES[active]!.cx}
                  y2={CIRCLES[active]!.cy}
                  stroke="var(--color-gold)"
                  strokeOpacity="0.7"
                  className="transition-all duration-500"
                />
              </svg>
              <p
                aria-hidden="true"
                className="absolute top-[47%] left-1/2 w-28 -translate-x-1/2 text-center text-[0.625rem] tracking-[0.18em] text-white/70 uppercase"
              >
                {connectedCapabilities.centre}
              </p>

              <div
                role="tablist"
                aria-label="Connected capabilities"
                className="absolute inset-0"
              >
                {themes.map((t, i) => (
                  <button
                    key={t.key}
                    {...tabProps(i, "d")}
                    style={{
                      left: `${LABELS[i]!.x * 100}%`,
                      top: `${LABELS[i]!.y * 100}%`,
                    }}
                    className="group/t absolute -translate-x-1/2 -translate-y-1/2 px-2 py-1 text-center outline-offset-4"
                  >
                    <span
                      className={cn(
                        "block font-serif text-[1.75rem] leading-none transition-colors duration-500",
                        i === active
                          ? "text-gold italic"
                          : "text-white/75 group-hover/t:text-white",
                      )}
                    >
                      {t.title}
                    </span>
                    <span className="mt-1.5 block text-[0.625rem] tracking-[0.2em] text-white/55 uppercase tabular-nums">
                      0{i + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Intro + active content. */}
          <div className="lg:col-span-6">
            {intro}

            {/* Mobile selector. */}
            <div
              role="tablist"
              aria-label="Connected capabilities"
              className="mt-8 grid grid-cols-3 border border-white/15 md:hidden"
            >
              {themes.map((t, i) => (
                <button
                  key={t.key}
                  {...tabProps(i, "m")}
                  className={cn(
                    "min-h-12 border-white/15 font-serif text-[1.0625rem] transition-colors [&:not(:first-child)]:border-l",
                    i === active
                      ? "bg-gold/15 text-gold italic"
                      : "text-white/80",
                  )}
                >
                  {t.title}
                </button>
              ))}
            </div>

            <div
              id={panelId}
              role="tabpanel"
              aria-label={current.title}
              className="mt-8 md:mt-10"
            >
              <div className="grid gap-6 sm:grid-cols-[1fr_44%] sm:items-start">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={current.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                  >
                    <p className="font-serif text-[1.75rem] leading-tight text-white">
                      <span className="mr-3 text-[1rem] text-gold italic tabular-nums">
                        0{active + 1}
                      </span>
                      {current.title}
                    </p>
                    <p className="mt-3 text-body text-white/90">
                      {current.body}
                    </p>
                    <p className="mt-2 text-small text-fg-muted">
                      {current.detail}
                    </p>
                    <p className="mt-5 text-micro tracking-micro font-medium text-gold uppercase">
                      Related services
                    </p>
                    <ul className="mt-2.5 border-t border-white/15">
                      {current.services.map((s) => (
                        <li
                          key={s}
                          className="border-b border-white/15 py-2 font-serif text-[1.0625rem] text-white"
                        >
                          {serviceName(s)}
                        </li>
                      ))}
                    </ul>
                  </m.div>
                </AnimatePresence>
                {/* Contextual photograph (crossfade). */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-tr-[2rem] bg-obsidian sm:aspect-[4/5]">
                  {images.map((img, i) => (
                    <Image
                      key={img.src}
                      src={img.src}
                      alt={i === active ? img.alt : ""}
                      aria-hidden={i !== active}
                      fill
                      style={{ objectPosition: img.position }}
                      sizes="(min-width: 1024px) 15rem, 44vw"
                      className={cn(
                        "object-cover transition-[opacity,transform] duration-[900ms] ease-(--ease-editorial)",
                        i === active
                          ? "scale-100 opacity-100"
                          : "scale-[1.05] opacity-0",
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
