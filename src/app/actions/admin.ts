"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import {
  checkCredentials,
  endSession,
  getAdmin,
  startSession,
} from "@/lib/admin/auth";
import { deleteRequest } from "@/lib/admin/request-log";
import { clientIp } from "@/lib/client-ip";
import { checkRateLimit } from "@/lib/enquiry/rate-limit";

export interface SignInState {
  email: string;
  error: string | null;
}

/** Every argument is untrusted. Attempts are limited per connection and overall. */
export async function signIn(
  _prev: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").slice(0, 254);
  const password = String(formData.get("password") ?? "");

  const limits = [
    checkRateLimit(`admin:${clientIp(await headers())}`, { max: 8 }),
    checkRateLimit("admin", { max: 100 }),
  ];
  const blocked = limits.find((l) => !l.ok);
  if (blocked) {
    const minutes = Math.max(1, Math.ceil(blocked.retryAfterMs / 60_000));
    return {
      email,
      error: `Too many attempts. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
    };
  }
  if (!(await checkCredentials(email, password)))
    return { email, error: "The email address or password is not correct." };

  await startSession();
  redirect("/admin");
}

export async function signOut() {
  await endSession();
  redirect("/admin");
}

export async function removeRequest(id: number) {
  if (!(await getAdmin())) redirect("/admin");
  if (Number.isSafeInteger(id)) deleteRequest(id);
  refresh();
}
