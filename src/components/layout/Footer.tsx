import Link from "next/link";

import { SectionFx } from "@/components/animation/SectionFx";
import { RequestDocumentsLink } from "@/components/documents/RequestDocumentsButton";
import { Container } from "@/components/ui/Container";
import { company, legalName, registeredAddress } from "@/config/company";
import {
  footerNavigation,
  isRouteAvailable,
  legalNavigation,
} from "@/config/navigation";

import { BackToTop } from "./BackToTop";
import { BrandMark } from "./BrandMark";
import { ContactButton } from "./ContactButton";

const FOOTER_ID = "site-footer";

/** Underline that sweeps in from the left on hover/focus. */
const linkClass =
  "text-fg/75 transition-[color,background-size] duration-300 ease-(--ease-editorial) [background:linear-gradient(var(--color-gold),var(--color-gold))_0_100%/0_1px_no-repeat] hover:text-fg hover:[background-size:100%_1px] focus-visible:text-fg";

/**
 * Global footer (obsidian, antique-gold accents), four compact areas:
 * 01 brand statement + conversation invitation · 02 four-column directory
 * with the brand wordmark as a faint architectural signature behind it ·
 * 03 (the signature) · 04 legal bar with copyright, legal links (only once
 * their pages exist: MB-16) and back to top. Links to routes that are not
 * built yet are hidden, never rendered as dead links. The legal bar shows the
 * legal name, registered office and UID from the company configuration.
 */
export function Footer() {
  const columns = footerNavigation
    .map((c) => ({
      ...c,
      links: c.links.filter((l) => isRouteAvailable(l.href)),
    }))
    .filter((c) => c.links.length);
  const legal = legalNavigation.filter((l) => isRouteAvailable(l.href));

  return (
    <footer
      id={FOOTER_ID}
      data-tone="dark"
      className="relative overflow-hidden bg-obsidian text-fg"
    >
      <Container>
        {/* Area 01: brand & contact. */}
        <div
          data-fx="reveal"
          className="flex flex-col gap-8 border-b border-gold/35 py-10 md:flex-row md:items-center md:justify-between md:gap-10 lg:py-12"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <BrandMark />
            <p className="font-serif text-[1.125rem] leading-snug text-fg sm:border-l sm:border-white/15 sm:pl-8 lg:text-[1.25rem]">
              A broader perspective.
              <br />
              <em className="text-accent-display">A long-term approach.</em>
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <p className="font-serif text-[1.125rem] text-fg-muted italic lg:text-[1.25rem]">
              Let&apos;s start a conversation.
            </p>
            <ContactButton />
          </div>
        </div>

        {/* Area 02: directory, with Area 03 (the wordmark signature) set behind it. */}
        <nav aria-label="Footer" className="relative py-10 lg:py-12">
          <span
            aria-hidden="true"
            data-wordmark={company.brand.wordmark.toUpperCase()}
            className="pointer-events-none absolute right-0 bottom-2 font-serif text-[clamp(1.75rem,8.4vw,7.25rem)] leading-[0.8] tracking-[0.06em] whitespace-nowrap text-gold/[0.07] select-none before:content-[attr(data-wordmark)]"
          />
          <div
            data-fx="stagger"
            className="relative grid grid-cols-1 gap-x-8 gap-y-9 min-[22.5rem]:grid-cols-2 lg:grid-cols-4 lg:gap-x-(--grid-gap)"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-sans text-[0.6875rem] font-semibold tracking-[0.16em] text-gold uppercase">
                  {column.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <Link
                        href={link.href}
                        className={`inline-flex min-h-9 items-center text-[0.9375rem] leading-snug md:min-h-8 ${linkClass}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {column.title === "Information" ? (
                    <li>
                      <RequestDocumentsLink
                        className={`inline-flex min-h-9 items-center text-[0.9375rem] leading-snug md:min-h-8 ${linkClass}`}
                      />
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </Container>

      {/* Area 04: legal bar. */}
      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-4 py-5 text-[0.8125rem] text-fg-muted md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {legalName}. All rights reserved.
            </p>
            {registeredAddress ? (
              <p>
                {registeredAddress}
                {company.legal.uid ? ` · UID ${company.legal.uid}` : null}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legal.length ? (
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {legal.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
            <BackToTop />
          </div>
        </Container>
      </div>
      <SectionFx targetId={FOOTER_ID} />
    </footer>
  );
}
