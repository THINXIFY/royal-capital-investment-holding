import { ArrowRight, FileText } from "lucide-react";
import { RegistrationPdfButton } from "@/components/documents/RegistrationPdfButton";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { RequestDocumentsButton } from "@/components/documents/RequestDocumentsButton";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { Container } from "@/components/ui/Container";
import { enquiryHref, isRouteAvailable, routes } from "@/config/navigation";
import {
  legalDocuments,
  legalUi,
  type LegalBlock,
  type LegalDocument,
} from "@/data/legal";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { LegalHero } from "./LegalHero";
import { LegalToc } from "./LegalToc";

const num = (i: number) => String(i + 1).padStart(2, "0");

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

const linkClass =
  "text-fg underline decoration-gold/60 underline-offset-[0.2em] transition-colors hover:text-accent hover:decoration-current";

/** Text with `[label](href)` links. `contact:<category>` opens the contact form. */
function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const at = m.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    const label = m[1] ?? "";
    const target = m[2] ?? "";
    if (target.startsWith("contact:")) {
      const category = target.slice("contact:".length);
      parts.push(
        <Link
          key={at}
          href={enquiryHref(category)}
          className={linkClass}
          {...{ [ENQUIRY_ATTR]: category }}
        >
          {label}
        </Link>,
      );
    } else if (isRouteAvailable(target)) {
      parts.push(
        <Link key={at} href={target} className={linkClass}>
          {label}
        </Link>,
      );
    } else {
      // Unpublished destination: keep the words, drop the link.
      parts.push(label);
    }
    last = at + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.9375rem] text-fg-muted italic">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
      {children}
    </span>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="text-body text-fg-muted">
          <RichText text={block.text} />
        </p>
      );
    case "list":
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6 text-body text-fg-muted">
              <span
                aria-hidden="true"
                className="absolute top-[0.8em] left-0 h-px w-3 bg-gold"
              />
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "pending":
      return (
        <div
          role="note"
          className="border-l-2 border-gold bg-gold/[0.06] px-5 py-4"
        >
          <p className="text-micro tracking-micro font-medium text-accent uppercase">
            {legalUi.pendingLabel}
          </p>
          <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg">
            {block.text}
          </p>
        </div>
      );
    case "details":
      return (
        <dl className="border-t border-line">
          {block.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6"
            >
              <dt className="text-[0.8125rem] font-medium tracking-[0.04em] text-fg">
                {row.label}
              </dt>
              <dd className="text-body text-fg-muted [overflow-wrap:anywhere]">
                {row.value === null ? (
                  <Pending>{legalUi.pendingLabel}</Pending>
                ) : /^https?:\/\//.test(row.value) ? (
                  <a
                    href={row.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {row.value}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      );
    case "registration-pdf":
      return (
        <div className="pt-2">
          <RegistrationPdfButton />
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto">
          <table
            className={`w-full border-collapse text-left ${block.head.length > 2 ? "min-w-[34rem]" : ""}`}
          >
            <caption className="sr-only">{block.caption}</caption>
            <thead>
              <tr className="border-b border-line-strong">
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="py-3 pr-6 text-[0.8125rem] font-medium tracking-[0.04em] text-fg"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-line">
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th
                        key={i}
                        scope="row"
                        className="py-3.5 pr-6 align-top text-body font-normal text-fg"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={i}
                        className="py-3.5 pr-6 align-top text-body text-fg-muted"
                      >
                        {cell === legalUi.pendingLabel ? (
                          <Pending>{cell}</Pending>
                        ) : (
                          cell
                        )}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function HeroMeta({ doc }: { doc: LegalDocument }) {
  if (doc.status === "approved") {
    return doc.lastUpdated ? (
      <p className="text-[0.8125rem] text-text-on-dark">
        {legalUi.lastUpdated}{" "}
        <time dateTime={doc.lastUpdated} className="text-white">
          {formatDate(doc.lastUpdated)}
        </time>
      </p>
    ) : null;
  }
  return (
    <p className="inline-flex items-center gap-2 border border-gold/50 px-2.5 py-1 text-[0.625rem] font-medium tracking-[0.16em] text-gold uppercase">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-gold" />
      {legalUi.draftBadge}
    </p>
  );
}

/**
 * Reusable legal-page template (MB-16): compact dark hero, pearl reading
 * area with sticky contents (desktop) or collapsible contents (mobile),
 * numbered sections with fine gold dividers, and links to the related
 * documents. Unapproved documents carry a draft badge and notice.
 */
export function LegalPage({ doc }: { doc: LegalDocument }) {
  const heroId = `${doc.key}-hero`;
  const bodyId = `${doc.key}-content`;
  const toc = doc.sections.map((s, i) => ({
    id: s.id,
    number: num(i),
    title: s.title,
  }));
  const related = [
    ...Object.values(legalDocuments)
      .filter((d) => d.key !== doc.key)
      .map((d) => ({ label: d.name, href: d.route })),
    { label: "Frequently asked questions", href: routes.faq },
  ].filter((l) => isRouteAvailable(l.href));

  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <LegalHero
        id={heroId}
        label={legalUi.label}
        title={doc.title}
        intro={doc.intro}
        meta={<HeroMeta doc={doc} />}
        action={doc.key === "notice" ? <RequestDocumentsButton /> : undefined}
      />

      <section
        id={bodyId}
        data-tone="pearl"
        aria-label={doc.name}
        className="bg-pearl py-12 md:py-16 lg:py-20"
      >
        <Container>
          <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-24">
            <aside data-fx="reveal">
              <LegalToc items={toc} label={legalUi.contents} />
            </aside>

            <div className="max-w-[46rem] min-w-0">
              {doc.status !== "approved" ? (
                <div
                  data-fx="reveal"
                  role="note"
                  className="mb-12 flex gap-4 border border-gold/40 bg-white px-5 py-4 md:px-6 md:py-5"
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="mt-0.5 size-5 shrink-0 text-accent"
                  />
                  <p className="text-[0.9375rem] leading-relaxed text-fg-muted">
                    <span className="font-medium text-fg">
                      Draft for review.{" "}
                    </span>
                    {legalUi.draftNotice}
                  </p>
                </div>
              ) : null}

              <div className="space-y-6 md:space-y-8">
                {doc.sections.map((section, i) => (
                  // Untransformed anchor with breathing room above the divider, so
                  // contents jumps land exactly below the header; the reveal is inside.
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-[calc(var(--header-h)+1.5rem)] pt-6"
                  >
                    <div data-fx="reveal">
                      <div className="h-px bg-linear-to-r from-gold/70 via-gold/25 to-transparent" />
                      <h2
                        id={`${section.id}-title`}
                        className="mt-6 flex items-baseline gap-4 font-serif text-[clamp(1.5rem,1.3rem+0.7vw,1.875rem)] leading-tight text-fg"
                      >
                        <span className="w-8 shrink-0 text-[0.6em] text-accent italic tabular-nums">
                          {num(i)}
                        </span>
                        {section.title}
                      </h2>
                      <div className="mt-5 space-y-5 md:pl-12">
                        {section.blocks.map((block, j) => (
                          <Fragment key={j}>
                            <Block block={block} />
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </section>
                ))}
              </div>

              {related.length ? (
                <nav
                  aria-label={legalUi.related}
                  data-fx="reveal"
                  className="mt-16 border-t border-line pt-8"
                >
                  <p className="text-micro tracking-micro font-medium text-fg uppercase">
                    {legalUi.related}
                  </p>
                  <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                    {related.map((l) => (
                      <li key={l.href} className="border-b border-line">
                        <Link
                          href={l.href}
                          className="group/rel flex min-h-12 items-center justify-between gap-4 text-[0.9375rem] text-fg transition-colors hover:text-accent"
                        >
                          {l.label}
                          <ArrowRight
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover/rel:translate-x-1"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </div>
          </div>
        </Container>
        <SectionFx targetId={bodyId} />
      </section>
    </main>
  );
}
