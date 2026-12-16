// Creates ADMIN_PASSWORD_HASH for /admin. The password is never stored.
//   node scripts/admin-password.mjs
// Type the password, press Enter, and copy the printed line to .env.local.
// Parameters must match src/lib/admin/auth.ts.
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, terminal: false });
if (process.stdin.isTTY) console.error("New admin password (12+ characters):");
rl.once("line", (password) => {
  rl.close();
  if (password.length < 12) {
    console.error("Please use at least 12 characters.");
    process.exitCode = 1;
    return;
  }
  const salt = randomBytes(16);
  const key = scryptSync(password, salt, 64, {
    N: 32768,
    r: 8,
    p: 1,
    maxmem: 64 * 1024 * 1024,
  });
  console.log(
    `ADMIN_PASSWORD_HASH=scrypt:${salt.toString("hex")}:${key.toString("hex")}`,
  );
});
