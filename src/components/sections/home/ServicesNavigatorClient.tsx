"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

import { cn } from "@/lib/cn";

export interface ServiceItem {
  slug: string;
  number: string;
  name: string;
  summary: string;
  /** Detail page, only when the route exists. */
  href?: string | null;
  image: { src: string; alt: string; placeholder: boolean; position?: string };
}

/**
 * Interactive service directory (disclosure list, one open at a time).
 * - Desktop: hover or keyboard focus previews a service's photograph; click /
 *   Enter / Space selects it persistently (expands its description).
 * - Up/Down/Home/End move between rows. No automatic cycling.
 * - Exactly one description is open, so the list height stays constant.
 * - Below lg the open row also shows its photograph (accordion).
 */
export function ServicesNavigatorClient({
  items,
}: {
  items: readonly ServiceItem[];
}) {
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const shown = preview ?? selected;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const next = {
      ArrowDown: Math.min(i + 1, last),
      ArrowUp: Math.max(i - 1, 0),
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    buttons.current[next]?.focus();
  };

  const isFinePointer = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,56fr)_minmax(0,44fr)] lg:gap-[clamp(1.75rem,3vw,3rem)]">
      <ul
        className="border-t border-line"
        onPointerLeave={() => setPreview(null)}
      >
        {items.map((item, i) => {
          const open = i === selected;
          const highlighted = i === shown;
          const panelId = `${baseId}-panel-${i}`;
          return (
            <li
              key={item.slug}
              className={cn(
                "relative border-b border-line transition-[background-color,box-shadow] duration-500 ease-(--ease-editorial)",
                open && "bg-white shadow-[0_18px_40px_-30px_rgb(9_27_51/0.35)]",
              )}
            >
              {/* Active indicator: a gold hairline that grows down the left edge. */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-0 -left-px h-full w-0.5 origin-top bg-gold transition-transform duration-500 ease-(--ease-editorial)",
                  open ? "scale-y-100" : "scale-y-0",
                )}
              />
              <h3>
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  id={`${baseId}-tab-${i}`}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => {
                    setSelected(i);
                    setPreview(null);
                  }}
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && setPreview(i)
                  }
                  onFocus={() => isFinePointer() && setPreview(i)}
                  onBlur={() => setPreview(null)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="group/row flex w-full items-baseline gap-5 py-5 pr-4 pl-5 text-left md:gap-6 md:pl-6"
                >
                  <span
                    className={cn(
                      "w-6 shrink-0 font-serif italic tabular-nums transition-[color,font-size] duration-300",
                      open
                        ? "text-[1rem] text-accent"
                        : highlighted
                          ? "text-[0.875rem] text-accent"
                          : "text-[0.875rem] text-fg-muted",
                    )}
                  >
                    {item.number}
                  </span>
                  <span
                    className={cn(
                      "flex-1 font-serif text-[1.1875rem] leading-snug transition-colors duration-300 md:text-[1.375rem]",
                      highlighted
                        ? "text-fg"
                        : "text-fg-muted group-hover/row:text-fg",
                    )}
                  >
                    {item.name}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "size-5 shrink-0 self-center text-accent transition-all duration-300",
                      open
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-2 opacity-0 group-hover/row:translate-x-0 group-hover/row:opacity-60",
                    )}
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={`${baseId}-tab-${i}`}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-400 ease-(--ease-editorial)",
                  open
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0",
                )}
                inert={!open}
              >
                <div className="overflow-hidden">
                  <div className="pr-6 pb-6 pl-[3.25rem] md:pl-[3.75rem]">
                    <span
                      aria-hidden="true"
                      className="mb-4 block h-px w-8 bg-gold/60"
                    />
                    <p className="min-h-[3.25rem] max-w-[30rem] text-[0.9375rem] leading-relaxed text-fg-muted">
                      {item.summary}
                    </p>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="group/more mt-3 inline-flex min-h-11 items-center gap-2 text-[0.6875rem] font-medium tracking-[0.16em] text-fg uppercase transition-colors hover:text-accent"
                      >
                        View {item.name}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-3.5 transition-transform duration-300 group-hover/more:translate-x-0.5"
                        />
                      </Link>
                    ) : null}
                    {/* Mobile/tablet: the photograph lives inside the open row. */}
                    <div className="relative mt-5 aspect-[16/10] overflow-hidden bg-silver lg:hidden">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        style={{ objectPosition: item.image.position }}
                        sizes="(min-width: 768px) 80vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Desktop preview: an architectural frame (notched corner) with an integrated caption; photographs crossfade. */}
      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[calc(var(--header-h)+2rem)]">
          <div className="relative">
            <span className="absolute -top-3 -right-3 h-24 w-24 border-t border-r border-gold/60" />
            <div
              className="relative aspect-[4/5] overflow-hidden bg-silver"
              style={{
                clipPath:
                  "polygon(14% 0, 100% 0, 100% 100%, 0 100%, 0 10%, 14% 10%)",
              }}
            >
              {items.map((item, i) => (
                <Image
                  key={item.slug}
                  src={item.image.src}
                  alt=""
                  fill
                  style={{ objectPosition: item.image.position }}
                  sizes="(min-width: 1280px) 30rem, 34vw"
                  className={cn(
                    "object-cover transition-[opacity,scale] duration-[900ms] ease-(--ease-editorial)",
                    i === shown
                      ? "scale-100 opacity-100"
                      : "scale-[1.06] opacity-0",
                  )}
                />
              ))}
            </div>
            {/* Caption panel cut into the lower-left of the frame. */}
            <div className="absolute bottom-0 left-0 w-[72%] bg-pearl pt-5 pr-6">
              <div
                key={shown}
                className="motion-safe:animate-[panel-in_0.5s_var(--ease-editorial)_both]"
              >
                <p className="flex items-baseline gap-3">
                  <span className="font-serif text-[1.75rem] leading-none text-accent italic">
                    {items[shown]?.number}
                  </span>
                  <span className="h-px flex-1 translate-y-[-0.3rem] bg-gold/40" />
                </p>
                <p className="mt-3 font-serif text-[1.25rem] leading-snug text-fg">
                  {items[shown]?.name}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
