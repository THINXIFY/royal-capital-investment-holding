"use server";

import { headers } from "next/headers";

import { logNewCode, logRequest, logStatus } from "@/lib/admin/request-log";
import { clientIp } from "@/lib/client-ip";
import { documentsAvailable, loadDocuments } from "@/lib/documents/files";
import {
  isDocumentMailConfigured,
  sendCodeEmail,
  sendDocumentsEmail,
} from "@/lib/documents/mail";
import {
  closeRequest,
  COOLDOWN_MS,
  createCode,
  findRequest,
  hashEmail,
  MAX_ATTEMPTS,
  openRequest,
  replaceCode,
  tryCode,
  type DocumentRequest,
} from "@/lib/documents/requests";
import type {
  Availability,
  ResendResult,
  StartResult,
  VerifyResult,
} from "@/lib/documents/shared";
import { checkRateLimit } from "@/lib/enquiry/rate-limit";
import { enquirySchema } from "@/lib/enquiry/schema";

/**
 * Private document requests: email address → six-digit code → documents by
 * email. Public entry points, so every argument is untrusted. The documents
 * go only to the address that received the code, and "sent" is returned only
 * after the email provider accepted the message.
 */

const HOUR_MS = 60 * 60_000;
const COOLDOWN_SECONDS = COOLDOWN_MS / 1000;

/**
 * "preview" exists on the development server only, while email or documents
 * are not set up: the dialog can be tried out, the code is shown on screen
 * and nothing is sent. A production build reports "unavailable" instead.
 */
async function availability(): Promise<Availability> {
  if (isDocumentMailConfigured() && (await documentsAvailable()))
    return "ready";
  return process.env.NODE_ENV === "development" ? "preview" : "unavailable";
}

export async function getDocumentsAvailability(): Promise<Availability> {
  return availability();
}

const minutes = (ms: number) => Math.max(1, Math.ceil(ms / 60_000));

/** Limits code emails per connection and per address. */
async function sendLimit(email: string): Promise<number | null> {
  const ip = checkRateLimit(`documents-send:${clientIp(await headers())}`, {
    max: 10,
  });
  if (!ip.ok) return minutes(ip.retryAfterMs);
  const address = checkRateLimit(`documents-email:${hashEmail(email)}`, {
    max: 5,
    windowMs: HOUR_MS,
  });
  return address.ok ? null : minutes(address.retryAfterMs);
}

const logFailure = (what: string, error: unknown) =>
  console.error(
    `[documents] ${what} failed:`,
    error instanceof Error ? error.message : error,
  );

export async function requestDocuments(
  emailInput: string,
  honeypot: string,
): Promise<StartResult> {
  if (honeypot) return { status: "error" };
  const parsed = enquirySchema.shape.email.safeParse(emailInput);
  if (!parsed.success) return { status: "invalid-email" };
  const email = parsed.data.toLowerCase();

  // Never ask for a code when the documents could not be delivered afterwards.
  const mode = await availability();
  if (mode === "unavailable") return { status: "unavailable" };

  const retryMinutes = await sendLimit(email);
  if (retryMinutes) return { status: "rate-limited", retryMinutes };

  const code = createCode();
  const request = openRequest(email, code);
  if (!request) return { status: "error" };
  request.logId = logRequest(email, request.expiresAt);
  if (mode === "ready") {
    try {
      await sendCodeEmail(email, code);
    } catch (error) {
      logFailure("code email", error);
      closeRequest(request.id);
      logStatus(request.logId, "not-sent");
      return { status: "error" };
    }
  }
  return {
    status: "code-sent",
    requestId: request.id,
    cooldownSeconds: COOLDOWN_SECONDS,
    ...(mode === "preview" ? { previewCode: code } : {}),
  };
}

export async function resendCode(requestId: string): Promise<ResendResult> {
  const mode = await availability();
  if (mode === "unavailable") return { status: "unavailable" };
  const request = findRequest(String(requestId));
  if (!request || request.verified) return { status: "expired" };

  const wait = request.lastSentAt + COOLDOWN_MS - Date.now();
  if (wait > 0)
    return { status: "wait", cooldownSeconds: Math.ceil(wait / 1000) };
  // Claimed before the first await, so parallel calls cannot send twice.
  const previous = request.lastSentAt;
  request.lastSentAt = Date.now();

  const retryMinutes = await sendLimit(request.email);
  if (retryMinutes) return { status: "rate-limited", retryMinutes };

  const code = createCode();
  if (mode === "ready") {
    try {
      await sendCodeEmail(request.email, code);
    } catch (error) {
      logFailure("code email", error);
      // The earlier code stays valid.
      request.lastSentAt = previous;
      return { status: "error" };
    }
  }
  replaceCode(request, code);
  logNewCode(request.logId, request.expiresAt);
  return {
    status: "code-sent",
    cooldownSeconds: COOLDOWN_SECONDS,
    ...(mode === "preview" ? { previewCode: code } : {}),
  };
}

/** Sends the documents once; a failed delivery can be tried again. */
async function deliver(request: DocumentRequest): Promise<VerifyResult> {
  if (request.delivery === "sent") return { status: "sent" };
  if (request.delivery === "sending") return { status: "error" };
  request.delivery = "sending";
  logStatus(request.logId, "confirmed");
  try {
    await sendDocumentsEmail(request.email, await loadDocuments());
    request.delivery = "sent";
    logStatus(request.logId, "delivered");
    return { status: "sent" };
  } catch (error) {
    logFailure("document delivery", error);
    request.delivery = "failed";
    logStatus(request.logId, "failed");
    return { status: "delivery-failed" };
  }
}

/** Checks the code and delivers. Once verified, calling again retries a failed delivery. */
export async function verifyCode(
  requestId: string,
  code: string,
): Promise<VerifyResult> {
  const limit = checkRateLimit(
    `documents-verify:${clientIp(await headers())}`,
    { max: 30 },
  );
  if (!limit.ok)
    return {
      status: "rate-limited",
      retryMinutes: minutes(limit.retryAfterMs),
    };

  const mode = await availability();
  const request = findRequest(String(requestId));
  if (!request) return { status: "expired" };

  if (!request.verified && !tryCode(request, String(code))) {
    const attemptsLeft = MAX_ATTEMPTS - request.attempts;
    if (attemptsLeft > 0) return { status: "invalid-code", attemptsLeft };
    closeRequest(request.id);
    logStatus(request.logId, "locked");
    return { status: "locked" };
  }

  if (mode === "preview") {
    closeRequest(request.id);
    logStatus(request.logId, "preview");
    return { status: "preview-complete" };
  }
  return mode === "ready" ? deliver(request) : { status: "delivery-failed" };
}
