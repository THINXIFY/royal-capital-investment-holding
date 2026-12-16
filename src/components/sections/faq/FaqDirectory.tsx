"use client";

import { ArrowRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useId, useState, useSyncExternalStore } from "react";

import { faqDirectory, type FaqCategory, type FaqItem } from "@/data/faq";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/cn";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

const noop = () => () => {};
const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

const normalise = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function matches(item: FaqItem, terms: string[]) {
  if (!terms.length) return true;
  const hay = normalise(`${item.q} ${item.a}`);
  return terms.every((t) => hay.includes(t));
}

/**
 * FAQ directory (MB-16): category navigation on the left (sticky on desktop,
 * scrolling chips on mobile) with a gold active indicator; ruled accordion
 * rows on the right, each independently expandable; lightweight search over
 * questions and answers. Without JavaScript every answer is visible and the
 * search field is hidden.
 */
export function FaqDirectory({
  categories,
}: {
  categories: readonly FaqCategory[];
}) {
  const hydrated = useHydrated();
  const base = useId();
  const [open, setOpen] = useState<ReadonlySet<string>>(
    () => new Set([`${categories[0]?.id}-0`]),
  );
  const [query, setQuery] = useState("");
  // While searching, every match is shown open; rows closed by hand are tracked here.
  const [closedInSearch, setClosedInSearch] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const search = (value: string) => {
    setQuery(value);
    setClosedInSearch(new Set());
  };
  const deferred = useDeferredValue(query);
  const terms = normalise(deferred).split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;

  const visible = categories
    .map((c) => ({
      ...c,
      rows: c.items
        .map((item, i) => ({ item, key: `${c.id}-${i}` }))
        .filter(({ item }) => matches(item, terms)),
    }))
    .filter((c) => c.rows.length);
  const total = visible.reduce((n, c) => n + c.rows.length, 0);

  const active = useActiveSection(
    visible.map((c) => c.id),
    160,
  );

  const flip = (set: ReadonlySet<string>, key: string) => {
    const next = new Set(set);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    return next;
  };
  const toggle = (key: string) =>
    searching
      ? setClosedInSearch((prev) => flip(prev, key))
      : setOpen((prev) => flip(prev, key));

  return (
    <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-24">
      {/* Category navigation (min-w-0: the chip row scrolls instead of widening the grid) */}
      <div className="min-w-0">
        <nav
          aria-label="FAQ topics"
          className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]"
        >
          <p className="mb-4 flex items-center gap-3 text-micro tracking-micro font-medium text-fg uppercase lg:mb-5">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            {faqDirectory.title}
          </p>
          <ol className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) pb-1 [scrollbar-width:none] lg:mx-0 lg:block lg:overflow-visible lg:border-l lg:border-line lg:px-0 lg:pb-0">
            {categories.map((c) => {
              const count =
                visible.find((v) => v.id === c.id)?.rows.length ?? 0;
              const on = c.id === active;
              const empty = searching && count === 0;
              return (
                <li key={c.id} className="relative shrink-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-1/2 -left-px hidden h-0 w-0.5 -translate-y-1/2 bg-gold transition-[height] duration-500 ease-(--ease-editorial) lg:block",
                      on && "h-7",
                    )}
                  />
                  {empty ? (
                    <span className="flex min-h-11 items-center gap-3 border border-line px-4 text-[0.875rem] text-fg-muted/60 lg:min-h-10 lg:border-0 lg:py-1.5 lg:pl-5">
                      {c.title}
                      <span className="text-[0.75rem] tabular-nums">0</span>
                    </span>
                  ) : (
                    <a
                      href={`#${c.id}`}
                      aria-current={on ? "location" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between gap-3 border px-4 text-[0.875rem] whitespace-nowrap transition-colors duration-300 lg:min-h-10 lg:border-0 lg:py-1.5 lg:pr-0 lg:pl-5 lg:whitespace-normal",
                        on
                          ? "border-gold bg-gold/10 text-fg lg:bg-transparent"
                          : "border-line text-fg-muted hover:text-fg",
                      )}
                    >
                      {c.title}
                      <span
                        className={cn(
                          "font-serif text-[0.8125rem] italic tabular-nums",
                          on ? "text-accent" : "text-fg-muted",
                        )}
                      >
                        {count}
                      </span>
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* Directory */}
      <div className="min-w-0 max-w-[50rem]">
        <div className="hidden [.js_&]:block">
          <label htmlFor={`${base}-search`} className="sr-only">
            {faqDirectory.searchLabel}
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              strokeWidth={1.5}
              className="pointer-events-none absolute top-1/2 left-0 size-4.5 -translate-y-1/2 text-fg-muted"
            />
            <input
              id={`${base}-search`}
              type="search"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder={faqDirectory.searchPlaceholder}
              autoComplete="off"
              disabled={!hydrated}
              aria-describedby={`${base}-count`}
              className="h-13 w-full border-0 border-b border-line-strong bg-transparent pr-12 pl-8 text-body text-fg placeholder:text-fg-muted/80 focus:border-gold focus:shadow-[0_1px_0_0_var(--color-gold)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => search("")}
                className="absolute top-1/2 right-0 grid size-11 -translate-y-1/2 place-items-center text-fg-muted transition-colors hover:text-fg"
              >
                <X aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
                <span className="sr-only">{faqDirectory.clear}</span>
              </button>
            ) : null}
          </div>
          <p
            id={`${base}-count`}
            aria-live="polite"
            className="mt-3 text-[0.8125rem] text-fg-muted"
          >
            {searching
              ? `${total} ${total === 1 ? "question" : "questions"} found`
              : `${total} questions in ${categories.length} topics`}
          </p>
        </div>

        {visible.length === 0 ? (
          <div className="mt-10 border-t border-line pt-8">
            <p className="text-body text-fg">{faqDirectory.noResults}</p>
            <button
              type="button"
              onClick={() => search("")}
              className="mt-3 text-[0.875rem] text-accent underline underline-offset-4 hover:text-fg"
            >
              {faqDirectory.clear}
            </button>
          </div>
        ) : null}

        <div className="mt-6 space-y-12 [.js_&]:mt-10 md:space-y-14">
          {visible.map((c) => (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={`${c.id}-title`}
              className="scroll-mt-[calc(var(--header-h)+1.5rem)]"
            >
              <h2
                id={`${c.id}-title`}
                className="flex items-baseline gap-4 font-serif text-[clamp(1.5rem,1.3rem+0.7vw,1.875rem)] leading-tight text-fg"
              >
                {c.title}
              </h2>
              <ul className="mt-5 border-b border-line">
                {c.rows.map(({ item, key }) => {
                  const on = searching
                    ? !closedInSearch.has(key)
                    : open.has(key);
                  const btn = `${base}-${key}-btn`;
                  const panel = `${base}-${key}-panel`;
                  return (
                    <li key={key} className="relative border-t border-line">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -top-px left-0 h-0.5 bg-gold transition-[width] duration-700 ease-(--ease-editorial)",
                          on ? "w-16" : "w-0",
                        )}
                      />
                      <h3>
                        <button
                          type="button"
                          id={btn}
                          aria-expanded={on}
                          aria-controls={panel}
                          onClick={() => toggle(key)}
                          className="group/row flex min-h-15 w-full items-center gap-5 py-3.5 text-left"
                        >
                          <span
                            className={cn(
                              "text-[1.0625rem] leading-snug transition-colors duration-300 md:text-[1.125rem]",
                              on
                                ? "text-fg"
                                : "text-fg/85 group-hover/row:text-fg",
                            )}
                          >
                            {item.q}
                          </span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "relative ml-auto grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300",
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
                        id={panel}
                        role="region"
                        aria-labelledby={btn}
                        className={cn(
                          "grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-(--ease-editorial)",
                          !on && "[.js_&]:grid-rows-[0fr]",
                        )}
                      >
                        <div
                          className="overflow-hidden"
                          inert={hydrated && !on}
                        >
                          <div
                            className={cn(
                              "max-w-[42rem] pr-12 pb-6 transition-opacity duration-500",
                              on
                                ? "opacity-100 delay-100"
                                : "[.js_&]:opacity-0",
                            )}
                          >
                            <p className="text-body text-fg-muted">{item.a}</p>
                            {item.links?.length ? (
                              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                                {item.links.map((l) => (
                                  <li key={l.href}>
                                    <Link
                                      href={l.href}
                                      {...(l.enquiry
                                        ? { [ENQUIRY_ATTR]: l.enquiry }
                                        : {})}
                                      className="group/link inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-medium tracking-[0.04em] text-fg transition-colors hover:text-accent"
                                    >
                                      {l.label}
                                      <ArrowRight
                                        aria-hidden="true"
                                        strokeWidth={1.5}
                                        className="size-3.5 text-accent transition-transform duration-300 group-hover/link:translate-x-1"
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
