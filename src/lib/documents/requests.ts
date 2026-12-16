import {
  createHmac,
  randomBytes,
  randomInt,
  timingSafeEqual,
} from "node:crypto";

import { CODE_LENGTH, CODE_MINUTES } from "./shared";

/**
 * Open document requests and their codes, held in this server process's memory
 * only and removed when they expire. The lasting record for /admin, without
 * codes, is src/lib/admin/request-log.ts.
 * A restart simply means a visitor asks for a new code. With several server
 * instances, put a shared store behind the functions below.
 *
 * Codes are kept as an HMAC keyed with a random per-process secret.
 */
export interface DocumentRequest {
  id: string;
  /** Entry in the request log, if it could be written. */
  logId: number | null;
  email: string;
  codeHash: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
  verified: boolean;
  delivery: "none" | "sending" | "sent" | "failed";
}

const CODE_MS = CODE_MINUTES * 60_000;
/** Time left to retry a failed delivery once the address is verified. */
const VERIFIED_MS = 30 * 60_000;
const MAX_OPEN = 5000;
export const MAX_ATTEMPTS = 5;
export const COOLDOWN_MS = 60_000;

// On globalThis so every bundle and dev reload shares one store.
const shared = globalThis as typeof globalThis & {
  __documentRequests?: { key: Buffer; open: Map<string, DocumentRequest> };
};
const store = (shared.__documentRequests ??= {
  key: randomBytes(32),
  open: new Map(),
});

const hmac = (value: string) =>
  createHmac("sha256", store.key).update(value).digest("hex");

/** One-way form of an address, for rate-limit keys. */
export const hashEmail = (email: string) => hmac(`email:${email}`);

export const createCode = () =>
  randomInt(0, 10 ** CODE_LENGTH)
    .toString()
    .padStart(CODE_LENGTH, "0");

const hashCode = (id: string, code: string) => hmac(`code:${id}:${code}`);

/** Removes the request at its (possibly extended) expiry. */
function scheduleRemoval(request: DocumentRequest) {
  setTimeout(
    () => {
      if (store.open.get(request.id) !== request) return;
      if (request.expiresAt <= Date.now()) store.open.delete(request.id);
      else scheduleRemoval(request);
    },
    Math.max(1000, request.expiresAt - Date.now() + 50),
  ).unref();
}

export function openRequest(
  email: string,
  code: string,
): DocumentRequest | null {
  if (store.open.size >= MAX_OPEN) return null;
  const now = Date.now();
  const id = randomBytes(18).toString("base64url");
  const request: DocumentRequest = {
    id,
    logId: null,
    email,
    codeHash: hashCode(id, code),
    expiresAt: now + CODE_MS,
    attempts: 0,
    lastSentAt: now,
    verified: false,
    delivery: "none",
  };
  store.open.set(id, request);
  scheduleRemoval(request);
  return request;
}

export function findRequest(id: string): DocumentRequest | null {
  const request = store.open.get(id);
  return request && request.expiresAt > Date.now() ? request : null;
}

export function closeRequest(id: string) {
  store.open.delete(id);
}

/** A new code replaces the old one and restarts its lifetime and attempts. */
export function replaceCode(request: DocumentRequest, code: string) {
  request.codeHash = hashCode(request.id, code);
  request.expiresAt = Date.now() + CODE_MS;
  request.attempts = 0;
}

/** Counts the attempt before comparing, without yielding in between. */
export function tryCode(request: DocumentRequest, code: string): boolean {
  request.attempts += 1;
  const given = Buffer.from(hashCode(request.id, code), "hex");
  if (!timingSafeEqual(given, Buffer.from(request.codeHash, "hex")))
    return false;
  request.verified = true;
  request.expiresAt = Date.now() + VERIFIED_MS;
  return true;
}
