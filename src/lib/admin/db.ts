import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * SQLite database (built into Node.js 22.13+) for the document request log
 * and admin sessions. Default .data/admin.db, excluded from git and never
 * served; ADMIN_DB_PATH moves it, e.g. to a folder that survives deployments.
 * secure_delete overwrites deleted rows.
 */
const SCHEMA = `
CREATE TABLE IF NOT EXISTS document_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  status TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  code_expires_at INTEGER NOT NULL,
  confirmed_at INTEGER,
  delivered_at INTEGER
);
CREATE INDEX IF NOT EXISTS document_requests_created ON document_requests(created_at);
CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash TEXT PRIMARY KEY,
  credentials TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
`;

const shared = globalThis as typeof globalThis & {
  __adminDb?: DatabaseSync;
};

export function getDb(): DatabaseSync {
  if (shared.__adminDb) return shared.__adminDb;
  const file = process.env.ADMIN_DB_PATH?.trim()
    ? path.resolve(/*turbopackIgnore: true*/ process.env.ADMIN_DB_PATH.trim())
    : path.join(/*turbopackIgnore: true*/ process.cwd(), ".data", "admin.db");
  mkdirSync(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(
    "PRAGMA journal_mode=WAL; PRAGMA secure_delete=ON; PRAGMA busy_timeout=5000;",
  );
  db.exec(SCHEMA);
  shared.__adminDb = db;
  return db;
}
