import { statusLabels } from "@/components/admin/labels";
import { getAdmin } from "@/lib/admin/auth";
import { findRequests, parseFilters } from "@/lib/admin/request-log";

/** Quoted, and protected against formulas when opened in a spreadsheet. */
const cell = (value: string) =>
  `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

const time = (ms: number | null) =>
  ms === null
    ? ""
    : new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Europe/Zurich",
        dateStyle: "short",
        timeStyle: "medium",
      }).format(ms);

/** GET /admin/export: the filtered document requests as CSV. */
export async function GET(request: Request) {
  if (!(await getAdmin()))
    return new Response("Please sign in.", { status: 401 });
  const params = new URL(request.url).searchParams;
  const { rows } = findRequests(parseFilters(Object.fromEntries(params)));
  const lines = [
    [
      "Email",
      "Status",
      "Requested (Zurich)",
      "Confirmed (Zurich)",
      "Documents sent (Zurich)",
    ],
    ...rows.map((r) => [
      r.email,
      statusLabels[r.status],
      time(r.createdAt),
      time(r.confirmedAt),
      time(r.deliveredAt),
    ]),
  ];
  // The byte order mark makes Excel read the file as UTF-8.
  return new Response(
    `﻿${lines.map((l) => l.map(cell).join(",")).join("\r\n")}\r\n`,
    {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="document-requests-${time(Date.now()).slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    },
  );
}
