"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { investmentSectors } from "@/data/investment-sectors";
import { investmentConnections } from "@/data/investments";
import { cn } from "@/lib/cn";

const themes = investmentConnections.themes;
type Theme = (typeof themes)[number];

const sectorName = (slug: string) =>
  investmentSectors.find((s) => s.slug === slug)?.name ?? slug;
const titleOf = (n: string) => themes.find((t) => t.number === n)?.title ?? n;

/* Geometry (viewBox 600 × 600). Themes sit at the four cardinal points. */
const C = 300;
const R = 215;
const POINTS = [
  { x: C, y: C - R },
  { x: C + R, y: C },
  { x: C, y: C + R },
  { x: C - R, y: C },
] as const;
/** Arcs between neighbouring themes on the orbit, keyed "a-b" (sorted). */
const ARCS = [
  { key: "01-02", d: `M${C},${C - R} A${R},${R} 0 0 1 ${C + R},${C}` },
  { key: "02-03", d: `M${C + R},${C} A${R},${R} 0 0 1 ${C},${C + R}` },
  { key: "03-04", d: `M${C},${C + R} A${R},${R} 0 0 1 ${C - R},${C}` },
  { key: "01-04", d: `M${C - R},${C} A${R},${R} 0 0 1 ${C},${C - R}` },
] as const;
const HUB_R = 86;

function useTabs(count: number, setActive: (i: number) => void) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const map: Record<string, number> = {
      ArrowRight: (i + 1) % count,
      ArrowDown: (i + 1) % count,
      ArrowLeft: (i - 1 + count) % count,
      ArrowUp: (i - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    const next = map[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  };
  return { refs, onKeyDown };
}

function Detail({ theme, panelId }: { theme: Theme; panelId: string }) {
  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-label={theme.title}
      className="relative min-h-[17rem]"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={theme.number}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
        >
          <p className="flex items-baseline gap-4">
            <span className="font-serif text-[2.25rem] leading-none text-accent italic tabular-nums">
              {theme.number}
            </span>
            <span className="font-serif text-[1.625rem] leading-tight text-fg">
              {theme.title}
            </span>
          </p>
          <p className="mt-4 text-body text-fg">{theme.summary}</p>
          <p className="mt-2 text-small text-fg-muted">{theme.explanation}</p>
          <p className="mt-6 text-micro tracking-micro font-medium text-fg-muted uppercase">
            Related sectors
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {theme.sectors.map((s) => (
              <li
                key={s}
                className="border border-gold/45 bg-white/60 px-3 py-1.5 text-[0.75rem] text-fg"
              >
                {sectorName(s)}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[0.8125rem] text-fg-muted">
            Connects with{" "}
            <span className="text-fg">
              {theme.connects.map(titleOf).join(" · ")}
            </span>
          </p>
        </m.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * IS-04 relationship map. Lightweight SVG: a central typographic hub, four
 * themes on a thin orbit, gold spokes and arcs. Selecting a theme (click or
 * arrow keys — a tablist) lights its spoke and its two neighbouring
 * connections and shows its sectors in the detail panel. Below md the map
 * becomes a compact vertical directory with the same behaviour.
 * Conceptual only: no allocations or holdings are implied.
 */
export function ConnectionsMap({ intro }: { intro: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const panelId = `${base}-panel`;
  const desktop = useTabs(themes.length, setActive);
  const mobile = useTabs(themes.length, setActive);
  const current = themes[active]!;
  const lit = (key: string) =>
    key.split("-").includes(current.number) &&
    current.connects.some((n) => key.split("-").includes(n));

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div className="lg:col-span-5">
            {intro}

            {/* Mobile: vertical directory. */}
            <div
              role="tablist"
              aria-label="Investment themes"
              aria-orientation="vertical"
              className="mt-10 border-b border-line md:hidden"
            >
              {themes.map((t, i) => {
                const on = i === active;
                return (
                  <button
                    key={t.number}
                    ref={(el) => {
                      mobile.refs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${base}-m-${i}`}
                    aria-selected={on}
                    aria-controls={panelId}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => mobile.onKeyDown(e, i)}
                    className="relative flex min-h-14 w-full items-center gap-4 border-t border-line text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-0 left-0 h-0.5 bg-gold transition-[width] duration-500",
                        on ? "w-full" : "w-0",
                      )}
                    />
                    <span className="w-7 font-serif text-[0.9375rem] text-accent italic tabular-nums">
                      {t.number}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-[1.25rem] transition-colors",
                        on ? "text-fg" : "text-fg/65",
                      )}
                    >
                      {t.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 md:mt-10 lg:mt-12">
              <Detail theme={current} panelId={panelId} />
            </div>
          </div>

          {/* md+: the relationship map. */}
          <div className="hidden md:block lg:col-span-7">
            <div className="relative mx-auto aspect-square w-full max-w-[36rem]">
              <svg
                viewBox="0 0 600 600"
                aria-hidden="true"
                className="absolute inset-0 size-full overflow-visible"
              >
                {/* Restrained geometry: outer dashed orbit, crosshair ticks, square frame. */}
                <circle
                  cx={C}
                  cy={C}
                  r={268}
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeOpacity="0.12"
                  strokeDasharray="2 7"
                />
                <rect
                  x="40"
                  y="40"
                  width="520"
                  height="520"
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeOpacity="0.06"
                />
                {[0, 90, 180, 270].map((a) => (
                  <line
                    key={a}
                    x1={C}
                    y1={C - 268 - 8}
                    x2={C}
                    y2={C - 268 + 8}
                    stroke="var(--color-gold)"
                    strokeOpacity="0.6"
                    transform={`rotate(${a + 45} ${C} ${C})`}
                  />
                ))}
                <circle
                  cx={C}
                  cy={C}
                  r={R}
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeOpacity="0.1"
                />

                {ARCS.map((a) => (
                  <path
                    key={a.key}
                    d={a.d}
                    fill="none"
                    stroke="var(--color-gold)"
                    strokeWidth={lit(a.key) ? 1.5 : 1}
                    strokeOpacity={lit(a.key) ? 0.95 : 0.18}
                    className={cn(
                      "transition-[stroke-opacity] duration-500",
                      lit(a.key) && "connection-flow",
                    )}
                  />
                ))}
                {POINTS.map((p, i) => {
                  const on = i === active;
                  // Spoke from the hub's edge to the theme node.
                  const dx = p.x - C;
                  const dy = p.y - C;
                  const len = Math.hypot(dx, dy);
                  const sx = C + (dx / len) * HUB_R;
                  const sy = C + (dy / len) * HUB_R;
                  return (
                    <line
                      key={i}
                      x1={sx}
                      y1={sy}
                      x2={p.x - (dx / len) * 26}
                      y2={p.y - (dy / len) * 26}
                      stroke="var(--color-gold)"
                      strokeWidth={on ? 1.5 : 1}
                      strokeOpacity={on ? 1 : 0.3}
                      className={cn(
                        "transition-[stroke-opacity] duration-500",
                        on && "connection-flow",
                      )}
                    />
                  );
                })}
                <circle
                  cx={C}
                  cy={C}
                  r={HUB_R}
                  fill="var(--color-white)"
                  stroke="var(--color-gold)"
                  strokeOpacity="0.7"
                />
                <circle
                  cx={C}
                  cy={C}
                  r={HUB_R - 8}
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeOpacity="0.08"
                />
              </svg>

              {/* Hub typography. */}
              <div
                aria-hidden="true"
                className="absolute inset-0 grid place-items-center text-center"
              >
                <p className="font-serif text-[1.0625rem] leading-tight text-fg">
                  {investmentConnections.hub[0]}
                  <br />
                  <em className="text-accent">
                    {investmentConnections.hub[1]}
                  </em>
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Investment themes"
                className="absolute inset-0"
              >
                {themes.map((t, i) => {
                  const p = POINTS[i]!;
                  const on = i === active;
                  const linked = current.connects.includes(t.number);
                  return (
                    <button
                      key={t.number}
                      ref={(el) => {
                        desktop.refs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${base}-d-${i}`}
                      aria-selected={on}
                      aria-controls={panelId}
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => desktop.onKeyDown(e, i)}
                      style={{
                        left: `${(p.x / 600) * 100}%`,
                        top: `${(p.y / 600) * 100}%`,
                      }}
                      className="group/node absolute flex w-40 -translate-x-1/2 -translate-y-[1.625rem] flex-col items-center gap-2.5 text-center outline-offset-4"
                    >
                      <span
                        className={cn(
                          "grid size-[3.25rem] place-items-center rounded-full border font-serif text-[1rem] italic tabular-nums transition-colors duration-500",
                          on
                            ? "border-navy bg-navy text-gold"
                            : linked
                              ? "border-gold bg-porcelain text-gold-deep"
                              : "border-navy/20 bg-porcelain text-fg-muted group-hover/node:border-gold",
                        )}
                      >
                        {t.number}
                      </span>
                      <span
                        className={cn(
                          "bg-porcelain px-1.5 font-serif text-[1.0625rem] leading-tight transition-colors duration-500",
                          on
                            ? "text-fg"
                            : "text-fg/70 group-hover/node:text-fg",
                        )}
                      >
                        {t.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
