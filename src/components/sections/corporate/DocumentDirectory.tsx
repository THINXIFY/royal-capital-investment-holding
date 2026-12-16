"use client";

import { Download, Eye, FileText } from "lucide-react";
import { useState } from "react";

import {
  documentCategories,
  type CorporateDocument,
  type DocumentCategoryId,
} from "@/data/corporate-documents";
import { cn } from "@/lib/cn";

/** Category filters appear only when there are enough documents to need them. */
const FILTER_THRESHOLD = 6;

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

const categoryLabel = (id: DocumentCategoryId) =>
  documentCategories.find((c) => c.id === id)?.label ?? id;

/**
 * Horizontal document rows (icon · title & description · category · date ·
 * format & size · view / download). Rows stack on small screens; controls
 * stay 44px touch targets.
 */
export function DocumentDirectory({
  documents,
}: {
  documents: CorporateDocument[];
}) {
  const usedCategories = documentCategories.filter((c) =>
    documents.some((d) => d.category === c.id),
  );
  const showFilter =
    documents.length >= FILTER_THRESHOLD && usedCategories.length > 1;
  const [filter, setFilter] = useState<DocumentCategoryId | "all">("all");
  const visible =
    filter === "all"
      ? documents
      : documents.filter((d) => d.category === filter);

  return (
    <div>
      {showFilter ? (
        <div
          role="group"
          aria-label="Filter documents by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          {[
            { id: "all" as const, label: "All documents" },
            ...usedCategories,
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                "min-h-10 border px-4 text-[0.8125rem] font-medium transition-colors",
                filter === c.id
                  ? "border-navy bg-navy text-white"
                  : "border-line text-fg hover:border-gold",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="border-t border-line">
        {visible.map((d) => (
          <li
            key={d.id}
            className="group/doc relative grid gap-4 border-b border-line py-6 transition-colors hover:bg-pearl/60 md:grid-cols-[auto_minmax(0,1fr)_11rem_9rem_auto] md:items-center md:gap-6 md:px-4"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 hidden w-px origin-top scale-y-0 bg-gold transition-[scale] duration-300 group-hover/doc:scale-y-100 md:block"
            />
            <span
              aria-hidden="true"
              className="grid size-11 place-items-center border border-gold/40 text-accent"
            >
              <FileText strokeWidth={1.25} className="size-5" />
            </span>
            <div>
              <h3 className="font-serif text-[1.25rem] leading-snug text-fg">
                {d.title}
              </h3>
              <p className="mt-1 text-[0.9375rem] text-fg-muted">
                {d.description}
              </p>
            </div>
            <p className="text-[0.8125rem] text-fg-muted">
              <span className="sr-only">Category: </span>
              {categoryLabel(d.category)}
              {d.publishedOn ? (
                <>
                  <br />
                  <span className="sr-only">Published: </span>
                  <time dateTime={d.publishedOn}>
                    {formatDate(d.publishedOn)}
                  </time>
                </>
              ) : null}
            </p>
            <p className="text-[0.8125rem] text-fg-muted tabular-nums">
              {d.format} · {formatSize(d.sizeBytes)}
            </p>
            <div className="flex gap-2">
              <a
                href={d.file}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center gap-2 border border-line px-4 text-[0.8125rem] font-medium text-fg transition-colors hover:border-gold hover:text-accent"
              >
                <Eye aria-hidden="true" strokeWidth={1.5} className="size-4" />
                View
                <span className="sr-only"> {d.title} (opens in a new tab)</span>
              </a>
              <a
                href={d.file}
                download
                className="inline-flex min-h-11 items-center gap-2 border border-gold bg-gold px-4 text-[0.8125rem] font-semibold text-obsidian transition-colors hover:bg-transparent hover:text-fg"
              >
                <Download
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4"
                />
                Download
                <span className="sr-only">
                  {" "}
                  {d.title}, {d.format}, {formatSize(d.sizeBytes)}
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
