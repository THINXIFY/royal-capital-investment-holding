import { getDb } from "./db";

/**
 * Log of private document requests, shown in /admin. Holds the email address,
 * status and times only: never codes or IP addresses. Entries are deleted
 * after RETENTION_DAYS (stated in the privacy policy, src/data/legal.ts).
 */
export const RETENTION_DAYS = 365;
const DAY_MS = 86_400_000;

export type RequestStatus =
  /** Code emailed, not entered yet. Shown as "expired" once the code ran out. */
  | "code-sent"
  /** The code email could not be sent. */
  | "not-sent"
  /** Too many wrong codes. */
  | "locked"
  /** Address confirmed, delivery under way. */
  | "confirmed"
  | "delivered"
  /** Address confirmed, but the documents could not be sent. */
  | "failed"
  /** Development preview: completed without sending anything. */
  | "preview";

export type ShownStatus = RequestStatus | "expired";

/** Logging must never stop a visitor's request. */
function safely<T>(action: () => T): T | null {
  try {
    return action();
  } catch (error) {
    console.error(
      "[request-log]",
      error instanceof Error ? error.message : error,
    );
    return null;
  }
}

const prune = () =>
  getDb()
    .prepare("DELETE FROM document_requests WHERE created_at < ?")
    .run(Date.now() - RETENTION_DAYS * DAY_MS);

/** Returns the log id, or null when the log is not available. */
export function logRequest(email: string, codeExpiresAt: number) {
  return safely(() => {
    prune();
    const { lastInsertRowid } = getDb()
      .prepare(
        "INSERT INTO document_requests (email, status, created_at, code_expires_at) VALUES (?, 'code-sent', ?, ?)",
      )
      .run(email, Date.now(), codeExpiresAt);
    return Number(lastInsertRowid);
  });
}

export function logNewCode(id: number | null, codeExpiresAt: number) {
  if (id === null) return;
  safely(() =>
    getDb()
      .prepare("UPDATE document_requests SET code_expires_at = ? WHERE id = ?")
      .run(codeExpiresAt, id),
  );
}

export function logStatus(id: number | null, status: RequestStatus) {
  if (id === null) return;
  const now = Date.now();
  const confirmed = ["confirmed", "preview"].includes(status) ? now : null;
  const delivered = status === "delivered" ? now : null;
  safely(() =>
    getDb()
      .prepare(
        "UPDATE document_requests SET status = ?, confirmed_at = COALESCE(confirmed_at, ?), delivered_at = COALESCE(delivered_at, ?) WHERE id = ?",
      )
      .run(status, confirmed, delivered, id),
  );
}

/* ── Dashboard ─────────────────────────────────────────────────────── */

export const statusFilters = {
  all: "All requests",
  delivered: "Documents sent",
  open: "Not confirmed",
  failed: "Delivery problem",
} as const;
export const periodFilters = {
  all: "All time",
  "1": "Last 24 hours",
  "7": "Last 7 days",
  "30": "Last 30 days",
} as const;

export interface RequestFilters {
  search: string;
  status: keyof typeof statusFilters;
  period: keyof typeof periodFilters;
}

export interface LoggedRequest {
  id: number;
  email: string;
  status: ShownStatus;
  createdAt: number;
  confirmedAt: number | null;
  deliveredAt: number | null;
}

const first = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v[0] : v) ?? "";
const isKey = <T extends object>(o: T, k: string): k is keyof T & string =>
  Object.hasOwn(o, k);

/** Reads filters from untrusted query parameters. */
export function parseFilters(
  params: Record<string, string | string[] | undefined>,
): RequestFilters {
  const status = first(params.status);
  const period = first(params.period);
  return {
    search: first(params.search).trim().toLowerCase().slice(0, 254),
    status: isKey(statusFilters, status) ? status : "all",
    period: isKey(periodFilters, period) ? period : "all",
  };
}

function where({ search, status, period }: RequestFilters) {
  const parts = ["1 = 1"];
  const args: Array<string | number> = [];
  if (search) {
    parts.push("email LIKE ? ESCAPE '\\'");
    args.push(`%${search.replace(/[\\%_]/g, "\\$&")}%`);
  }
  if (status === "delivered") parts.push("status = 'delivered'");
  if (status === "open") parts.push("status IN ('code-sent', 'locked')");
  if (status === "failed") parts.push("status IN ('failed', 'not-sent')");
  if (period !== "all") {
    parts.push("created_at >= ?");
    args.push(Date.now() - Number(period) * DAY_MS);
  }
  return { sql: parts.join(" AND "), args };
}

export function findRequests(
  filters: RequestFilters,
  range?: { limit: number; offset: number },
): { rows: LoggedRequest[]; total: number } {
  prune();
  const { sql, args } = where(filters);
  const db = getDb();
  const count = db
    .prepare(`SELECT COUNT(*) AS n FROM document_requests WHERE ${sql}`)
    .get(...args);
  const rows = db
    .prepare(
      `SELECT * FROM document_requests WHERE ${sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`,
    )
    .all(...args, range?.limit ?? -1, range?.offset ?? 0);
  const now = Date.now();
  return {
    total: Number(count?.n ?? 0),
    rows: rows.map((r) => ({
      id: Number(r.id),
      email: String(r.email),
      status:
        r.status === "code-sent" && Number(r.code_expires_at) < now
          ? "expired"
          : (r.status as RequestStatus),
      createdAt: Number(r.created_at),
      confirmedAt: r.confirmed_at === null ? null : Number(r.confirmed_at),
      deliveredAt: r.delivered_at === null ? null : Number(r.delivered_at),
    })),
  };
}

export function requestTotals() {
  const r = getDb()
    .prepare(
      `SELECT COUNT(*) AS requests, COUNT(DISTINCT email) AS people,
        COUNT(confirmed_at) AS confirmed, COUNT(delivered_at) AS delivered
       FROM document_requests`,
    )
    .get();
  return {
    requests: Number(r?.requests ?? 0),
    people: Number(r?.people ?? 0),
    confirmed: Number(r?.confirmed ?? 0),
    delivered: Number(r?.delivered ?? 0),
  };
}

export function deleteRequest(id: number) {
  const db = getDb();
  db.prepare("DELETE FROM document_requests WHERE id = ?").run(id);
  // Also clears the deleted row from the write-ahead log.
  db.exec("PRAGMA wal_checkpoint(TRUNCATE);");
}
