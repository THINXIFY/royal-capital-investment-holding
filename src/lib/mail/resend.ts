/**
 * Server-only email sending through Resend's REST API (no SDK). Shared by the
 * contact form (src/lib/enquiry/delivery.ts) and the private document
 * requests (src/lib/documents/mail.ts). Credentials come from the environment.
 */
export interface OutgoingMail {
  from: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html?: string;
  attachments?: ReadonlyArray<{ filename: string; content: Buffer }>;
}

/** The API key when Resend is the selected provider, otherwise null. */
export function readResendKey(): string | null {
  if (process.env.ENQUIRY_DELIVERY_PROVIDER !== "resend") return null;
  return process.env.RESEND_API_KEY?.trim() || null;
}

/** Resolves only when the provider accepted the message. */
export async function sendWithResend(
  apiKey: string,
  mail: OutgoingMail,
  timeoutMs = 10_000,
): Promise<void> {
  const endpoint =
    process.env.RESEND_API_URL?.trim() || "https://api.resend.com/emails";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: mail.from,
      to: [mail.to],
      ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      subject: mail.subject,
      text: mail.text,
      ...(mail.html ? { html: mail.html } : {}),
      ...(mail.attachments?.length
        ? {
            attachments: mail.attachments.map((a) => ({
              filename: a.filename,
              content: a.content.toString("base64"),
            })),
          }
        : {}),
    }),
    signal: AbortSignal.timeout(timeoutMs),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Delivery provider responded ${res.status}`);
}
