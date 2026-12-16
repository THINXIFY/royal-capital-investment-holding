"use client";

import { ChevronDown } from "lucide-react";

import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/cn";

interface TocItem {
  id: string;
  number: string;
  title: string;
}

/**
 * Legal contents navigation. Desktop: sticky numbered list with a gold
 * indicator on the section in view. Mobile: a collapsible <details> panel
 * (works without JavaScript) that closes after a link is chosen. Anchor
 * scrolling (header offset, Lenis) is handled globally by SmoothScroll.
 */
export function LegalToc({
  items,
  label,
}: {
  items: readonly TocItem[];
  label: string;
}) {
  const active = useActiveSection(items.map((i) => i.id));

  const links = (closeOnPick = false) => (
    <ol className="border-l border-line">
      {items.map((item) => {
        const on = item.id === active;
        return (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1/2 -left-px h-0 w-0.5 -translate-y-1/2 bg-gold transition-[height] duration-500 ease-(--ease-editorial)",
                on && "h-7",
              )}
            />
            <a
              href={`#${item.id}`}
              onClick={
                closeOnPick
                  ? (e) =>
                      e.currentTarget
                        .closest("details")
                        ?.removeAttribute("open")
                  : undefined
              }
              aria-current={on ? "location" : undefined}
              className={cn(
                "flex min-h-10 items-baseline gap-3 py-1.5 pl-5 text-[0.875rem] leading-snug transition-colors duration-300",
                on ? "text-fg" : "text-fg-muted hover:text-fg",
              )}
            >
              <span
                className={cn(
                  "w-5 shrink-0 font-serif text-[0.8125rem] italic tabular-nums transition-colors",
                  on ? "text-accent" : "text-fg-muted",
                )}
              >
                {item.number}
              </span>
              {item.title}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Mobile / tablet: collapsible contents. */}
      <details className="group/toc border-y border-line lg:hidden">
        <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 text-micro tracking-micro font-medium text-fg uppercase [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            {label}
            <span className="font-serif text-[0.8125rem] tracking-normal text-fg-muted normal-case italic">
              {items.length} sections
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 transition-transform duration-300 group-open/toc:rotate-180"
          />
        </summary>
        <nav aria-label={label} className="pb-5">
          {links(true)}
        </nav>
      </details>

      {/* Desktop: sticky contents. */}
      <nav
        aria-label={label}
        className="sticky top-[calc(var(--header-h)+2.5rem)] hidden lg:block"
      >
        <p className="mb-5 flex items-center gap-3 text-micro tracking-micro font-medium text-fg uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
          {label}
        </p>
        {links()}
      </nav>
    </>
  );
}
