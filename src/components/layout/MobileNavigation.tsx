"use client";

import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
  type Variants,
} from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type RefObject } from "react";

import { Container } from "@/components/ui/Container";
import { legalName } from "@/config/company";
import { isRouteAvailable, navMenus } from "@/config/navigation";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/content";

import { ContactButton } from "./ContactButton";
import { isNavItemActive } from "./DesktopNavigation";

export const MOBILE_MENU_ID = "mobile-navigation";

const ease = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } },
};

const entry: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const footer: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease, delay: 0.42 },
  },
};

/** Two hairlines that cross into an X, with a "Menu"/"Close" label from 640px. Lives in the header bar. */
export function MenuToggle({
  open,
  onToggle,
  buttonRef,
}: {
  open: boolean;
  onToggle: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-expanded={open}
      aria-controls={MOBILE_MENU_ID}
      onClick={onToggle}
      className="-mr-2.5 inline-flex h-11 min-w-11 items-center justify-center gap-3 px-2.5 text-fg xl:hidden"
    >
      <span className="sr-only sm:not-sr-only sm:text-[0.8125rem] sm:font-medium sm:tracking-[0.02em]">
        {open ? "Close" : "Menu"}
      </span>
      <span className="sr-only">{open ? " menu" : ""}</span>
      <span aria-hidden="true" className="relative block h-2.5 w-6">
        <span
          className={cn(
            "absolute inset-x-0 top-0 h-px bg-current",
            open && "top-[4.5px] rotate-45",
          )}
        />
        <span
          className={cn(
            "absolute right-0 bottom-0 h-px w-4 bg-current",
            open && "bottom-[4.5px] w-6 -rotate-45",
          )}
        />
      </span>
    </button>
  );
}

interface MobileNavigationProps {
  open: boolean;
  items: readonly NavItem[];
  pathname: string;
  activeSection: string | null;
  /** Close after following a link (focus is not returned to the toggle). */
  onNavigate: () => void;
}

/**
 * Near-full-height navy overlay below the header bar (disclosure pattern,
 * controlled by MenuToggle). Focus moves into the panel on open; the header
 * owns Escape, inert background and scroll locking. The panel scrolls
 * internally, respects safe areas and closes after navigation. Motion
 * follows the user's reduced-motion preference.
 */
export function MobileNavigation({
  open,
  items,
  pathname,
  activeSection,
  onNavigate,
}: MobileNavigationProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => {
      panelRef.current
        ?.querySelector<HTMLElement>("a[href], button:not([disabled])")
        ?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open ? (
            <m.div
              key="panel"
              ref={panelRef}
              id={MOBILE_MENU_ID}
              data-tone="navy"
              data-lenis-prevent=""
              className="fixed inset-x-0 top-0 z-40 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-navy pt-(--header-h) xl:hidden"
              initial={{ clipPath: "inset(0 0 100% 0)" }}
              animate={{
                clipPath: "inset(0 0 0% 0)",
                transition: { duration: 0.55, ease },
              }}
              exit={{
                clipPath: "inset(0 0 100% 0)",
                transition: { duration: 0.4, ease },
              }}
            >
              {/* Fine gold architectural line. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-[18%] hidden h-full w-px bg-gold/15 md:block"
              />
              <Container className="relative flex flex-1 flex-col pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] md:pt-8">
                <nav aria-label="Mobile">
                  <m.ul
                    variants={list}
                    initial="hidden"
                    animate="visible"
                    className="md:max-w-[36rem]"
                  >
                    {items.map((item, i) => (
                      <m.li
                        key={item.label}
                        variants={entry}
                        className="border-b border-white/10"
                      >
                        {item.children?.length ? (
                          <MobileGroup
                            item={item}
                            index={i + 1}
                            active={isNavItemActive(
                              item,
                              pathname,
                              activeSection,
                            )}
                            pathname={pathname}
                            onNavigate={onNavigate}
                          />
                        ) : (
                          <MobileEntry
                            item={item}
                            index={i + 1}
                            active={isNavItemActive(
                              item,
                              pathname,
                              activeSection,
                            )}
                            onNavigate={onNavigate}
                          />
                        )}
                      </m.li>
                    ))}
                  </m.ul>
                </nav>

                <m.div
                  variants={footer}
                  initial="hidden"
                  animate="visible"
                  className="mt-auto flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between"
                >
                  <ContactButton
                    className="h-12 w-full sm:w-auto"
                    onClick={onNavigate}
                  />
                  <p className="text-[0.75rem] text-fg-muted">{legalName}</p>
                </m.div>
              </Container>
            </m.div>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}

const rowText = "font-serif text-[1.625rem] leading-tight sm:text-[1.875rem]";

function Index({ value }: { value: number }) {
  return (
    <span
      aria-hidden="true"
      className="w-9 shrink-0 font-sans text-[0.6875rem] text-accent tabular-nums"
    >
      {String(value).padStart(2, "0")}
    </span>
  );
}

/** Gold active marker: a short hairline at the row's end. */
function ActiveMark() {
  return (
    <span aria-hidden="true" className="ml-auto h-px w-8 self-center bg-gold" />
  );
}

function MobileEntry({
  item,
  index,
  active,
  onNavigate,
}: {
  item: NavItem;
  index: number;
  active: boolean;
  onNavigate: () => void;
}) {
  if (!isRouteAvailable(item.href)) return null;
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className="flex min-h-14 items-baseline py-3.5 text-fg"
    >
      <Index value={index} />
      <span className={cn(rowText, active && "text-gold italic")}>
        {item.label}
      </span>
      {active ? <ActiveMark /> : null}
    </Link>
  );
}

function MobileGroup({
  item,
  index,
  active,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  index: number;
  active: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(active);
  const id = useId();
  const menu = navMenus[item.label];
  const overview =
    menu?.overview ??
    (isRouteAvailable(item.href) &&
    !item.children?.some((c) => c.href === item.href)
      ? { label: `${item.label} overview`, href: item.href }
      : undefined);
  const children = (item.children ?? []).filter((c) =>
    isRouteAvailable(c.href),
  );

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((v) => !v)}
        className="flex min-h-14 w-full items-center py-3.5 text-left text-fg"
      >
        <Index value={index} />
        <span className={cn(rowText, active && "text-gold italic")}>
          {item.label}
        </span>
        {active ? <span className="sr-only"> (current section)</span> : null}
        <span
          aria-hidden="true"
          className="ml-auto grid size-9 place-items-center rounded-full border border-white/20"
        >
          <Plus
            strokeWidth={1.25}
            className={cn(
              "size-4 text-gold transition-[rotate] duration-300",
              expanded && "rotate-45",
            )}
          />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {expanded ? (
          <m.div
            id={id}
            key="group"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: { duration: 0.35, ease },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: { duration: 0.25, ease },
            }}
            className="overflow-hidden"
          >
            <ul className="grid gap-x-8 pb-5 pl-9 sm:grid-cols-2">
              {overview && isRouteAvailable(overview.href) ? (
                <li className="sm:col-span-2">
                  <Link
                    href={overview.href}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center gap-2 text-[0.875rem] font-semibold text-gold"
                  >
                    {overview.label}
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="size-4"
                    />
                  </Link>
                </li>
              ) : null}
              {children.map((child) => {
                const current =
                  !child.href.includes("#") &&
                  pathname === child.href.split("?")[0];
                return (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      onClick={onNavigate}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center gap-3 text-[1rem] text-fg/85 hover:text-fg",
                        current && "text-gold",
                      )}
                    >
                      {current ? (
                        <span aria-hidden="true" className="h-px w-4 bg-gold" />
                      ) : null}
                      {child.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
