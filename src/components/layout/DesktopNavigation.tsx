"use client";

import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { isRouteAvailable, navMenus, type NavMenu } from "@/config/navigation";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types/content";

/** Sentence-case Inter: readable, lightly tracked (no wide uppercase). */
const itemText =
  "font-sans text-[0.875rem] font-medium tracking-[0.01em] whitespace-nowrap";
const HOVER_CLOSE_DELAY = 220;

/** Gold hairline under a nav item: scales in on hover/open, stays for the active page. */
function Underline({ active }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-0 bottom-1.5 h-px origin-left bg-accent transition-[scale] duration-500 ease-(--ease-editorial)",
        active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100",
      )}
    />
  );
}

function pathOf(href: string) {
  return href.split(/[?#]/)[0] || "/";
}

function matchesPath(href: string, pathname: string) {
  if (href.includes("#")) return false;
  const path = pathOf(href);
  return path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);
}

/**
 * Homepage: driven by scroll spy. Other pages: matched by route, including
 * child routes (a sector page keeps "Investments" active; /partners keeps
 * "Corporate" active).
 */
export function isNavItemActive(
  item: NavItem,
  pathname: string,
  activeSection: string | null,
) {
  if (pathname === "/" && item.sectionIds?.length)
    return !!activeSection && item.sectionIds.includes(activeSection);
  if (matchesPath(item.href, pathname)) return true;
  return !!item.children?.some(
    (child) => pathOf(child.href) !== "/" && matchesPath(child.href, pathname),
  );
}

/**
 * Desktop navigation (≥ 80rem). One menu open at a time: hover (with an
 * intent delay and a pointer bridge), click, Enter/Space or ArrowDown open it;
 * Escape (focus returns to the trigger), clicking outside, focus leaving the
 * item and route changes close it. Menus are absolutely positioned, so
 * opening them never shifts the layout.
 */
export function DesktopNavigation({
  items,
  pathname,
  activeSection,
  onOpenChange,
}: {
  items: readonly NavItem[];
  pathname: string;
  activeSection: string | null;
  onOpenChange?: (open: boolean) => void;
}) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Close on route change (state adjusted during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpenKey(null);
  }

  useEffect(() => onOpenChange?.(openKey !== null), [openKey, onOpenChange]);

  const close = useCallback((restoreFocus = false) => {
    window.clearTimeout(closeTimer.current);
    setOpenKey((key) => {
      if (restoreFocus && key)
        navRef.current
          ?.querySelector<HTMLElement>(`[data-menu-trigger="${key}"]`)
          ?.focus();
      return null;
    });
  }, []);

  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [openKey, close]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const hoverOpen = (key: string) => (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    setOpenKey(key);
  };
  const hoverLeave = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(
      () => setOpenKey(null),
      HOVER_CLOSE_DELAY,
    );
  };

  return (
    <nav ref={navRef} aria-label="Primary" className="hidden xl:block">
      <ul className="flex items-center gap-1 2xl:gap-3">
        {items.map((item) => {
          const active = isNavItemActive(item, pathname, activeSection);
          const menu = item.children?.length ? navMenus[item.label] : undefined;
          if (!menu) {
            return (
              <li key={item.label}>
                <NavEntry
                  item={item}
                  active={active}
                  onPointerEnter={() => openKey && setOpenKey(null)}
                />
              </li>
            );
          }
          return (
            <MenuItem
              key={item.label}
              item={item}
              menu={menu}
              active={active}
              open={openKey === item.label}
              onToggle={() =>
                setOpenKey((k) => (k === item.label ? null : item.label))
              }
              onOpen={() => setOpenKey(item.label)}
              onClose={close}
              onPointerEnter={hoverOpen(item.label)}
              onPointerLeave={hoverLeave}
            />
          );
        })}
      </ul>
    </nav>
  );
}

function NavEntry({
  item,
  active,
  onPointerEnter,
}: {
  item: NavItem;
  active: boolean;
  onPointerEnter: () => void;
}) {
  if (!isRouteAvailable(item.href)) return null;
  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      onPointerEnter={onPointerEnter}
      className={cn(
        itemText,
        "group/nav relative inline-flex h-10 items-center px-3",
        active ? "text-fg" : "text-fg/80 hover:text-fg",
      )}
    >
      {item.label}
      <span className="absolute inset-x-3 bottom-0 h-full">
        <Underline active={active} />
      </span>
    </Link>
  );
}

function MenuItem({
  item,
  menu,
  active,
  open,
  onToggle,
  onOpen,
  onClose,
  onPointerEnter,
  onPointerLeave,
}: {
  item: NavItem;
  menu: NavMenu;
  active: boolean;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: (restoreFocus?: boolean) => void;
  onPointerEnter: (e: ReactPointerEvent) => void;
  onPointerLeave: (e: ReactPointerEvent) => void;
}) {
  const id = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const mega = menu.kind === "mega";

  const focusFirst = useRef(false);
  const focusFirstLink = useCallback(() => {
    rootRef.current
      ?.querySelector<HTMLElement>(`[id="${id}"] a[href]`)
      ?.focus();
  }, [id]);

  // ArrowDown on the trigger opens the menu and moves focus to its first link
  // (after the open state has rendered the panel visible).
  useEffect(() => {
    if (!open || !focusFirst.current) return;
    focusFirst.current = false;
    focusFirstLink();
  }, [open, focusFirstLink]);

  const onTriggerKey = (e: ReactKeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    if (open) {
      focusFirstLink();
      return;
    }
    focusFirst.current = true;
    onOpen();
  };

  return (
    <li
      ref={rootRef}
      // Mega menus position against the header container; list menus against the item.
      className={mega ? undefined : "relative"}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={(e) => {
        if (open && !rootRef.current?.contains(e.relatedTarget as Node | null))
          onClose();
      }}
    >
      {isRouteAvailable(item.href) ? (
        // The label opens the section's own page; the chevron (and hover /
        // ArrowDown) opens the menu.
        <span className="group/nav relative inline-flex h-10 items-center">
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            onKeyDown={onTriggerKey}
            className={cn(
              itemText,
              "relative inline-flex h-10 items-center pl-3",
              active || open ? "text-fg" : "text-fg/80 hover:text-fg",
            )}
          >
            {item.label}
            <span className="absolute right-0 bottom-0 left-3 h-full">
              <Underline active={active || open} />
            </span>
          </Link>
          <button
            type="button"
            data-menu-trigger={item.label}
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${item.label} menu`}
            onClick={onToggle}
            onKeyDown={onTriggerKey}
            className="inline-flex h-10 items-center pr-3 pl-1.5"
          >
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.5}
              className={cn(
                "size-3.5 text-accent transition-[rotate] duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </span>
      ) : (
        <button
          type="button"
          data-menu-trigger={item.label}
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          onKeyDown={onTriggerKey}
          className={cn(
            itemText,
            "group/nav relative inline-flex h-10 items-center gap-1.5 px-3",
            active || open ? "text-fg" : "text-fg/80 hover:text-fg",
          )}
        >
          {item.label}
          {active ? <span className="sr-only"> (current section)</span> : null}
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.5}
            className={cn(
              "size-3.5 text-accent transition-[rotate] duration-300",
              open && "rotate-180",
            )}
          />
          <span className="absolute inset-x-3 bottom-0 h-full">
            <Underline active={active || open} />
          </span>
        </button>
      )}

      <div
        id={id}
        data-open={open || undefined}
        className={cn(
          "group/menu invisible absolute top-full z-50 opacity-0 transition-[opacity,visibility,translate] duration-300 ease-(--ease-editorial) data-open:visible data-open:transition-[opacity,translate] data-open:translate-y-0 data-open:opacity-100",
          // Invisible bridge from the trigger down to the panel, so moving the pointer across the gap never closes it.
          "before:absolute before:inset-x-0 before:bottom-full before:h-[calc((var(--header-h)-2.5rem)/2)]",
          mega
            ? "left-1/2 w-[min(62rem,calc(100vw-2*var(--gutter)))] -translate-x-1/2 translate-y-2"
            : "-left-2 w-[20rem] translate-y-2 pt-[calc((var(--header-h)-2.5rem)/2)] before:hidden",
        )}
      >
        {mega ? (
          <MegaPanel item={item} menu={menu} onNavigate={() => onClose()} />
        ) : (
          <ListPanel item={item} menu={menu} onNavigate={() => onClose()} />
        )}
      </div>
    </li>
  );
}

/** Staggered reveal for menu links (CSS only; neutralised under reduced motion). */
function reveal(i: number): { className: string; style: CSSProperties } {
  return {
    className:
      "translate-y-1 opacity-0 transition-[opacity,translate] duration-500 ease-(--ease-editorial) group-data-open/menu:translate-y-0 group-data-open/menu:opacity-100",
    style: { transitionDelay: `${60 + i * 28}ms` },
  };
}

function MegaPanel({
  item,
  menu,
  onNavigate,
}: {
  item: NavItem;
  menu: NavMenu;
  onNavigate: () => void;
}) {
  const children = item.children ?? [];
  const rows = Math.ceil(children.length / 2);
  return (
    <div
      data-tone="pearl"
      className="grid grid-cols-[minmax(0,1fr)_17rem] overflow-hidden border border-line bg-pearl shadow-soft"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gold"
      />
      <div className="px-9 pt-8 pb-7">
        <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
          <p className="text-micro tracking-micro font-medium text-accent uppercase">
            {menu.listLabel}
          </p>
          {menu.overview && isRouteAvailable(menu.overview.href) ? (
            <Link
              href={menu.overview.href}
              onClick={onNavigate}
              className="group/ov flex items-baseline gap-3 text-right"
            >
              <span className="text-[0.8125rem] text-fg-muted">
                {menu.overview.text}
              </span>
              <span className="inline-flex items-center gap-1.5 font-serif text-[1.0625rem] text-fg group-hover/ov:text-accent">
                {menu.overview.label}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-3.5 text-accent transition-[translate] duration-300 group-hover/ov:translate-x-0.5"
                />
              </span>
            </Link>
          ) : null}
        </div>
        <ul
          className="mt-3 grid grid-flow-col gap-x-10"
          style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
        >
          {children
            .filter((c) => isRouteAvailable(c.href))
            .map((child, i) => {
              const r = reveal(i);
              return (
                <li key={child.href} className={r.className} style={r.style}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className="group/link flex items-center gap-4 border-b border-line/70 py-3 hover:border-gold/60 focus-visible:border-gold/60"
                  >
                    <span
                      aria-hidden="true"
                      className="w-5 font-sans text-[0.6875rem] text-accent tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-[1rem] leading-snug text-fg transition-[color,translate] duration-300 group-hover/link:translate-x-1 group-hover/link:text-accent">
                      {child.label}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="ml-auto size-3.5 shrink-0 text-accent opacity-0 transition-[opacity] duration-300 group-hover/link:opacity-100 group-focus-visible/link:opacity-100"
                    />
                  </Link>
                </li>
              );
            })}
        </ul>
      </div>
      {menu.feature ? (
        <Feature feature={menu.feature} onNavigate={onNavigate} />
      ) : null}
    </div>
  );
}

function Feature({
  feature,
  onNavigate,
}: {
  feature: NonNullable<NavMenu["feature"]>;
  onNavigate: () => void;
}) {
  return (
    <div
      data-tone="navy"
      className="relative flex flex-col justify-end overflow-hidden bg-navy p-7"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 [clip-path:inset(0_0_0_100%)] transition-[clip-path] duration-700 ease-(--ease-editorial) group-data-open/menu:[clip-path:inset(0_0_0_0)]"
      >
        <Image
          src={feature.image.src}
          alt=""
          fill
          sizes="272px"
          className="scale-105 object-cover transition-[scale] duration-[1.2s] ease-(--ease-editorial) group-data-open/menu:scale-100"
        />
        <div className="absolute inset-0 bg-linear-to-t from-obsidian/95 via-navy/60 to-navy/10" />
      </div>
      <div className="relative">
        <span aria-hidden="true" className="block h-px w-10 bg-gold" />
        <p className="mt-4 font-serif text-[1.25rem] leading-snug text-white">
          {feature.title}
        </p>
        {isRouteAvailable(feature.cta.href) ? (
          <Link
            href={feature.cta.href}
            onClick={onNavigate}
            className="group/cta mt-5 inline-flex min-h-11 items-center gap-2 border-b border-gold/70 text-[0.8125rem] font-semibold tracking-[0.02em] text-white hover:border-gold hover:text-gold"
          >
            {feature.cta.label}
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-4 text-gold transition-[translate] duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
            />
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function ListPanel({
  item,
  menu,
  onNavigate,
}: {
  item: NavItem;
  menu: NavMenu;
  onNavigate: () => void;
}) {
  const children = (item.children ?? []).filter((c) =>
    isRouteAvailable(c.href),
  );
  return (
    <div
      data-tone="pearl"
      className="relative border border-line bg-pearl p-3 shadow-soft"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gold"
      />
      <ul>
        {children.map((child, i) => {
          const r = reveal(i);
          return (
            <li key={child.href} className={r.className} style={r.style}>
              <Link
                href={child.href}
                onClick={onNavigate}
                className="group/link flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-porcelain"
              >
                <span className="flex flex-col">
                  <span className="font-serif text-[1rem] text-fg group-hover/link:text-accent">
                    {child.label}
                  </span>
                  {menu.notes?.[child.href] ? (
                    <span className="mt-0.5 text-[0.8125rem] text-fg-muted">
                      {menu.notes[child.href]}
                    </span>
                  ) : null}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="ml-auto size-3.5 shrink-0 text-accent transition-[translate] duration-300 group-hover/link:translate-x-0.5"
                />
              </Link>
            </li>
          );
        })}
      </ul>
      {/* The section's own landing page, once it exists (e.g. /corporate). */}
      {isRouteAvailable(item.href) &&
      !children.some((c) => c.href === item.href) ? (
        <Link
          href={item.href}
          onClick={onNavigate}
          className="mx-4 mt-1 flex items-center gap-2 border-t border-line py-3 text-[0.8125rem] font-semibold text-fg hover:text-accent"
        >
          {item.label} overview
          <ArrowRight
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-3.5 text-accent"
          />
        </Link>
      ) : null}
    </div>
  );
}
