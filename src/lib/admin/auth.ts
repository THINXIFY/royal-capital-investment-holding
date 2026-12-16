import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";

import { getDb } from "./db";

/**
 * Sign-in for /admin. One account from the server environment: ADMIN_EMAIL
 * and ADMIN_PASSWORD_HASH (created with scripts/admin-password.mjs; the
 * password itself is stored nowhere). The browser gets a random token in an
 * HTTP-only cookie limited to /admin; the database keeps only its hash.
 * Changing the email or password ends every session.
 */
const COOKIE = "rc_admin";
const COOKIE_PATH = "/admin";
const SESSION_MS = 8 * 60 * 60_000;

const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");
const sameText = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));

interface Account {
  email: string;
  salt: Buffer;
  key: Buffer;
  /** Changes whenever the email or password changes. */
  fingerprint: string;
}

function readAccount(): Account | null {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const stored = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  const [scheme, salt, key] = stored.split(":");
  if (!email || scheme !== "scrypt" || !salt || !key) return null;
  return {
    email,
    salt: Buffer.from(salt, "hex"),
    key: Buffer.from(key, "hex"),
    fingerprint: sha256(`${email}\n${stored}`),
  };
}

/** Same parameters as scripts/admin-password.mjs. */
const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 },
      (error, key) => (error ? reject(error) : resolve(key)),
    ),
  );

export const isAdminConfigured = () => readAccount() !== null;

/** Takes the same time whether the email or the password is wrong. */
export async function checkCredentials(email: string, password: string) {
  const account = readAccount();
  if (!account || password.length > 200) return false;
  const key = await derive(password, account.salt);
  const passwordOk =
    key.length === account.key.length && timingSafeEqual(key, account.key);
  return sameText(email.trim().toLowerCase(), account.email) && passwordOk;
}

/** Server Actions only (sets a cookie). */
export async function startSession() {
  const account = readAccount();
  if (!account) throw new Error("Admin account is not configured");
  const token = randomBytes(32).toString("base64url");
  const db = getDb();
  db.prepare("DELETE FROM admin_sessions WHERE expires_at < ?").run(Date.now());
  db.prepare(
    "INSERT INTO admin_sessions (token_hash, credentials, expires_at) VALUES (?, ?, ?)",
  ).run(sha256(token), account.fingerprint, Date.now() + SESSION_MS);
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: COOKIE_PATH,
    maxAge: SESSION_MS / 1000,
  });
}

/** Server Actions only (deletes a cookie). */
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token)
    getDb()
      .prepare("DELETE FROM admin_sessions WHERE token_hash = ?")
      .run(sha256(token));
  jar.delete({ name: COOKIE, path: COOKIE_PATH });
}

/** The signed-in admin's email, or null. Check it in every admin page, action and route. */
export async function getAdmin(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  const account = readAccount();
  if (!token || !account) return null;
  const session = getDb()
    .prepare(
      "SELECT 1 FROM admin_sessions WHERE token_hash = ? AND credentials = ? AND expires_at > ?",
    )
    .get(sha256(token), account.fingerprint, Date.now());
  return session ? account.email : null;
}
