import { ChevronLeft, ChevronRight, Download, LogOut } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { signOut } from "@/app/actions/admin";
import { DeleteRequest } from "@/components/admin/DeleteRequest";
import { statusLabels } from "@/components/admin/labels";
import { RequestFilters } from "@/components/admin/RequestFilters";
import { SignInForm } from "@/components/admin/SignInForm";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { getAdmin, isAdminConfigured } from "@/lib/admin/auth";
import {
  findRequests,
  parseFilters,
  periodFilters,
  requestTotals,
  RETENTION_DAYS,
  statusFilters,
  type LoggedRequest,
  type ShownStatus,
} from "@/lib/admin/request-log";
import { cn } from "@/lib/cn";
import { documentsAvailable } from "@/lib/documents/files";
import { isDocumentMailConfigured } from "@/lib/documents/mail";

/** Never indexed, whatever the site-wide setting. */
export const metadata: Metadata = {
  title: "Administration",
  description: "Private document requests.",
  robots: { index: false, follow: false },
};

const PAGE_SIZE = 25;

/** /admin: sign-in, or the list of private document requests once signed in. */
export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const admin = await getAdmin();
  if (!admin) return <SignIn />;

  const params = await searchParams;
  const filters = parseFilters(params);
  const wanted = Math.floor(Number(params.page)) || 1;
  const load = (page: number) =>
    findRequests(filters, {
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    });
  let page = Math.max(1, wanted);
  let result = load(page);
  const pages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
  if (page > pages) {
    page = pages;
    result = load(page);
  }
  const totals = requestTotals();
  const [mailReady, filesReady] = [
    isDocumentMailConfigured(),
    await documentsAvailable(),
  ];

  const query = (extra: Record<string, string> = {}) => {
    const q = new URLSearchParams(extra);
    if (filters.search) q.set("search", filters.search);
    if (filters.status !== "all") q.set("status", filters.status);
    if (filters.period !== "all") q.set("period", filters.period);
    const text = q.toString();
    return text ? `?${text}` : "";
  };
  const filtered = query() !== "";

  return (
    <div data-tone="pearl" className="min-h-dvh bg-pearl">
      <header data-tone="navy" className="border-t-2 border-gold bg-navy">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4">
          <BrandMark />
          <div className="flex items-center gap-6 text-[0.8125rem] text-fg-muted">
            <span className="hidden sm:inline">{admin}</span>
            <form action={signOut}>
              <button
                type="submit"
                className="inline-flex min-h-10 cursor-pointer items-center gap-2 font-medium text-fg transition-colors hover:text-gold"
              >
                <LogOut
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4"
                />
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>

      <main>
        <Container className="py-10 lg:py-14">
          <h1 className="font-serif text-h2 text-fg">Document requests</h1>
          <p className="mt-3 max-w-[44rem] text-body text-fg-muted">
            Everyone who asked for the private documents on the website. Entries
            are deleted automatically after {RETENTION_DAYS} days.
          </p>

          {mailReady && filesReady ? null : (
            <p
              role="status"
              className="mt-6 border-l-2 border-gold bg-gold/10 px-4 py-3 text-[0.875rem] leading-relaxed text-fg"
            >
              <strong className="font-semibold">
                Documents cannot be sent yet.
              </strong>{" "}
              {[
                mailReady ? null : "Email sending is not set up.",
                filesReady
                  ? null
                  : "There are no PDFs ready to send in the documents folder.",
              ]
                .filter(Boolean)
                .join(" ")}
            </p>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {[
              ["Requests", totals.requests],
              ["People", totals.people],
              ["Emails confirmed", totals.confirmed],
              ["Documents sent", totals.delivered],
            ].map(([label, value]) => (
              <div key={label} className="bg-white px-5 py-5 sm:px-7">
                <dt className="text-[0.8125rem] text-fg-muted">{label}</dt>
                <dd className="mt-1 font-serif text-[2rem] leading-tight text-fg lining-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <RequestFilters
              key={query()}
              filters={filters}
              statuses={statusFilters}
              periods={periodFilters}
            />
            <a
              href={`/admin/export${query()}`}
              download
              className="inline-flex min-h-11 items-center gap-2 text-[0.875rem] font-medium text-fg underline decoration-gold/70 underline-offset-4 hover:text-accent"
            >
              <Download
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4"
              />
              Download as CSV
            </a>
          </div>

          {result.rows.length ? (
            <RequestTable rows={result.rows} />
          ) : (
            <div className="mt-5 border border-line bg-white px-6 py-16 text-center">
              <p className="font-serif text-h4 text-fg">
                {filtered ? "No matching requests." : "No requests yet."}
              </p>
              {filtered ? (
                <Link
                  href="/admin"
                  className="mt-3 inline-block text-[0.875rem] text-fg underline decoration-gold/70 underline-offset-4"
                >
                  Show all requests
                </Link>
              ) : (
                <p className="mt-2 text-[0.9375rem] text-fg-muted">
                  New requests appear here as soon as a visitor asks for a code.
                </p>
              )}
            </div>
          )}

          {result.total ? (
            <nav
              aria-label="Pages"
              className="mt-5 flex items-center justify-between text-[0.875rem] text-fg-muted"
            >
              <p>
                {result.total} {result.total === 1 ? "request" : "requests"}
              </p>
              {pages > 1 ? (
                <div className="flex items-center gap-2">
                  {page > 1 ? (
                    <Link
                      href={`/admin${query({ page: String(page - 1) })}`}
                      aria-label="Previous page"
                      className="grid size-10 place-items-center text-fg hover:text-accent"
                    >
                      <ChevronLeft aria-hidden="true" className="size-4" />
                    </Link>
                  ) : null}
                  <span>
                    Page {page} of {pages}
                  </span>
                  {page < pages ? (
                    <Link
                      href={`/admin${query({ page: String(page + 1) })}`}
                      aria-label="Next page"
                      className="grid size-10 place-items-center text-fg hover:text-accent"
                    >
                      <ChevronRight aria-hidden="true" className="size-4" />
                    </Link>
                  ) : null}
                </div>
              ) : null}
            </nav>
          ) : null}
        </Container>
      </main>
    </div>
  );
}

function SignIn() {
  return (
    <main
      data-tone="dark"
      className="grid min-h-dvh place-items-center bg-obsidian bg-[radial-gradient(70%_70%_at_50%_0%,rgb(9_27_51)_0%,transparent_75%)] px-5 py-12"
    >
      <div className="w-full max-w-[27rem]">
        <BrandMark />
        <div
          data-tone="pearl"
          className="mt-8 border-t-2 border-gold bg-pearl px-6 py-9 sm:px-10"
        >
          <h1 className="font-serif text-h3 text-fg">Administration</h1>
          {isAdminConfigured() ? (
            <>
              <p className="mt-2 text-[0.9375rem] text-fg-muted">
                Sign in to see the document requests.
              </p>
              <SignInForm />
            </>
          ) : (
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">
              Sign-in is not set up on this server. Add ADMIN_EMAIL and
              ADMIN_PASSWORD_HASH to its settings.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Zurich",
  dateStyle: "medium",
  timeStyle: "short",
});

function Time({ at }: { at: number | null }) {
  return at === null ? (
    <span className="text-fg-muted">–</span>
  ) : (
    <time dateTime={new Date(at).toISOString()}>{timeFormat.format(at)}</time>
  );
}

function StatusBadge({ status }: { status: ShownStatus }) {
  const problem = status === "failed" || status === "not-sent";
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-fg">
      <span
        aria-hidden="true"
        className={cn(
          "size-2 rounded-full",
          status === "delivered"
            ? "bg-gold"
            : problem
              ? "bg-error"
              : "border border-slate",
        )}
      />
      {statusLabels[status]}
    </span>
  );
}

/** A table from 768px; below that each request becomes a labelled card. */
function RequestTable({ rows }: { rows: LoggedRequest[] }) {
  const heads = ["Email address", "Status", "Requested", "Confirmed", "Sent"];
  const cellClass =
    "max-md:flex max-md:justify-between max-md:gap-4 max-md:py-1 md:px-5 md:py-3";
  const label = (text: string) => (
    <span className="text-fg-muted md:hidden">{text}</span>
  );
  return (
    <table className="mt-5 w-full border border-line bg-white text-left text-[0.875rem] max-md:block">
      <thead className="max-md:sr-only">
        <tr className="border-b border-line-strong">
          {heads.map((h) => (
            <th key={h} scope="col" className="px-5 py-3.5 font-medium text-fg">
              {h}
            </th>
          ))}
          <th scope="col">
            <span className="sr-only">Delete</span>
          </th>
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows.map((r) => (
          <tr
            key={r.id}
            className="border-b border-line last:border-b-0 max-md:block max-md:px-5 max-md:py-4"
          >
            <th
              scope="row"
              className="text-left font-medium [overflow-wrap:anywhere] text-fg max-md:block max-md:pb-2 md:px-5 md:py-3"
            >
              {r.email}
            </th>
            <td className={cellClass}>
              {label("Status")}
              <StatusBadge status={r.status} />
            </td>
            <td className={cellClass}>
              {label("Requested")}
              <Time at={r.createdAt} />
            </td>
            <td className={cellClass}>
              {label("Confirmed")}
              <Time at={r.confirmedAt} />
            </td>
            <td className={cellClass}>
              {label("Sent")}
              <Time at={r.deliveredAt} />
            </td>
            <td className="max-md:flex max-md:justify-end md:px-3 md:text-right">
              <DeleteRequest id={r.id} email={r.email} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
