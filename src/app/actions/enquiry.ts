"use server";

import { headers } from "next/headers";

import { clientIp } from "@/lib/client-ip";
import { getDeliveryAdapter } from "@/lib/enquiry/delivery";
import { checkRateLimit } from "@/lib/enquiry/rate-limit";
import {
  enquiryFields,
  enquirySchema,
  HONEYPOT_FIELD,
  MIN_FILL_MS,
  STARTED_FIELD,
  toFieldErrors,
  type EnquiryState,
} from "@/lib/enquiry/schema";

const REJECTED: EnquiryState = {
  status: "rejected",
  message:
    "Your enquiry could not be accepted. Please review it and try again in a moment.",
};

/**
 * Corporate enquiry Server Action. Public entry point: every input is
 * untrusted. Order: spam checks → rate limit → schema → delivery. It never
 * reports success unless the delivery adapter confirmed the send.
 */
export async function submitEnquiry(
  _prev: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
  // 1. Honeypot: a hidden field people never fill.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") return REJECTED;

  // 2. Minimum completion time (set client-side once the form is interactive;
  //    absent without JavaScript, in which case this check is skipped).
  const started = Number(formData.get(STARTED_FIELD));
  if (
    Number.isFinite(started) &&
    started > 0 &&
    Date.now() - started < MIN_FILL_MS
  )
    return REJECTED;

  // 3. Rate limit per client address.
  const limit = checkRateLimit(`enquiry:${clientIp(await headers())}`);
  if (!limit.ok) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfterMs / 60_000));
    return {
      status: "rate-limited",
      message: `Too many enquiries were sent from this connection. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
    };
  }

  // 4. Validate (authoritative; the client check is a convenience).
  const raw = Object.fromEntries(
    enquiryFields.map((k) => [k, String(formData.get(k) ?? "")]),
  );
  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "invalid",
      message: "Please review the highlighted fields.",
      errors: toFieldErrors(parsed.error),
    };
  }

  // 5. Deliver, or say plainly that online delivery is unavailable.
  const adapter = getDeliveryAdapter();
  if (!adapter) {
    return {
      status: "unavailable",
      message:
        "Online enquiries are currently unavailable. Your enquiry has not been sent.",
    };
  }
  try {
    await adapter.send(parsed.data);
  } catch (error) {
    console.error(
      "[enquiry] delivery failed:",
      error instanceof Error ? error.message : error,
    );
    return {
      status: "error",
      message:
        "Your enquiry could not be sent due to a technical issue. Please try again later.",
    };
  }
  return {
    status: "success",
    message: "Thank you. Your enquiry has been received and will be reviewed.",
  };
}
