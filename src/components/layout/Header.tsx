"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { lockScroll, unlockScroll } from "@/components/animation/scroll";
import { Container } from "@/components/ui/Container";
import { overlayHeaderRoutes, primaryNavigation } from "@/config/navigation";
import { cn } from "@/lib/cn";

import { BrandMark } from "./BrandMark";
import { ContactButton } from "./ContactButton";
import { DesktopNavigation } from "./DesktopNavigation";
import { MenuToggle, MobileNavigation } from "./MobileNavigation";

const SCROLL_THRESHOLD = 24;
const DESKTOP_QUERY = "(min-width: 80rem)";

/**
 * Global fixed header (no layout shift: it never takes space in the flow).
 * Height: 64px mobile · 72px laptop · 80px desktop (--header-h).
 * - Over a dark hero it starts transparent (white type, fine divider) and
 *   turns compact pearl with navy type and a soft shadow once the page
 *   scrolls or a desktop menu opens; elsewhere it is pearl throughout.
 * - With the mobile menu open it joins the menu's navy overlay.
 * - Owns mobile-menu state: Escape, inert background and scroll locking.
 */
export function Header() {
  const pathname = usePathname();
  const overlay = overlayHeaderRoutes.has(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Sticky state + reading progress: rAF-throttled, passive; works with Lenis (window scroll).
  // Progress is written straight to the DOM so scrolling never re-renders React.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Scroll spy (homepage): the section crossing the upper-middle of the viewport
  // marks its navigation item active.
  useEffect(() => {
    const ids = primaryNavigation.flatMap((item) => item.sectionIds ?? []);
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActiveSection(entry.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [pathname]);

  const closeMenu = useCallback((restoreFocus: boolean) => {
    setMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  // Close the menu whenever the route changes (state adjusted during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  // Menu open: lock scroll, make everything outside the header inert, Escape closes,
  // and growing to the desktop layout closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const header = headerRef.current;
    const siblings = Array.from(document.body.children).filter(
      (el): el is HTMLElement =>
        el instanceof HTMLElement && el !== header && !el.contains(header),
    );
    siblings.forEach((el) => el.setAttribute("inert", ""));
    lockScroll();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu(true);
    };
    const mql = window.matchMedia(DESKTOP_QUERY);
    const onResize = () => {
      if (mql.matches) closeMenu(false);
    };
    document.addEventListener("keydown", onKey);
    mql.addEventListener("change", onResize);

    return () => {
      siblings.forEach((el) => el.removeAttribute("inert"));
      unlockScroll();
      document.removeEventListener("keydown", onKey);
      mql.removeEventListener("change", onResize);
    };
  }, [menuOpen, closeMenu]);

  const solid = !overlay || scrolled || megaOpen;
  const tone = menuOpen ? "navy" : solid ? "pearl" : "navy";

  return (
    <header
      ref={headerRef}
      data-tone={tone}
      data-header-intro={overlay ? "" : undefined}
      data-scrolled={scrolled || undefined}
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 border-b pr-(--scrollbar-compensation,0px)",
        menuOpen
          ? "border-white/10 bg-navy"
          : solid
            ? cn("border-line bg-pearl", scrolled && "shadow-soft")
            : "border-white/15 bg-transparent",
      )}
    >
      {/* Over bright hero photography a faint top shade keeps white type legible. */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-obsidian/45 to-transparent",
          solid || menuOpen ? "opacity-0" : "opacity-100",
        )}
      />
      <Container className="relative z-50 flex h-(--header-h) items-center justify-between gap-6">
        <BrandMark onNavigate={() => setMenuOpen(false)} />

        <DesktopNavigation
          items={primaryNavigation}
          pathname={pathname}
          activeSection={activeSection}
          onOpenChange={setMegaOpen}
        />

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden sm:block">
            <ContactButton onClick={() => setMenuOpen(false)} />
          </div>
          <MenuToggle
            open={menuOpen}
            buttonRef={toggleRef}
            onToggle={() => setMenuOpen((v) => !v)}
          />
        </div>
      </Container>

      <MobileNavigation
        open={menuOpen}
        items={primaryNavigation}
        pathname={pathname}
        activeSection={activeSection}
        onNavigate={() => closeMenu(false)}
      />

      {/* Reading progress: a hairline of antique gold along the header's lower edge. */}
      <span
        ref={progressRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 -bottom-px z-50 h-px origin-left scale-x-0 bg-accent",
          solid && !menuOpen ? "opacity-100" : "opacity-0",
        )}
        style={{ transitionProperty: "opacity, background-color" }}
      />
    </header>
  );
}
