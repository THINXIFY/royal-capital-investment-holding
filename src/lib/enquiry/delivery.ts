import { company, legalName } from "@/config/company";
import { enquiryCategories } from "@/data/home";
import { readResendKey, sendWithResend } from "@/lib/mail/resend";

import type { Enquiry } from "./schema";

/**
 * Environment-configured email delivery for corporate enquiries.
 * Server-side only: reads non-public environment variables and is imported
 * solely by the enquiry Server Action.
 *
 *   ENQUIRY_DELIVERY_PROVIDER=resend
 *   RESEND_API_KEY=…
 *   ENQUIRY_TO_EMAIL=…      recipient inbox
 *   ENQUIRY_FROM_EMAIL=…    verified sender
 *
 * With any value missing, delivery is reported as unavailable: the form says
 * so and nothing is ever reported as sent.
 */
interface DeliveryAdapter {
  send(enquiry: Enquiry): Promise<void>;
}

interface ResendConfig {
  apiKey: string;
  to: string;
  from: string;
}

function readResendConfig(): ResendConfig | null {
  const apiKey = readResendKey();
  const to = process.env.ENQUIRY_TO_EMAIL?.trim();
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim();
  return apiKey && to && from ? { apiKey, to, from } : null;
}

function format(enquiry: Enquiry): { subject: string; text: string } {
  const category =
    enquiryCategories.find((c) => c.value === enquiry.category)?.label ??
    enquiry.category;
  const rows: Array<[string, string | undefined]> = [
    ["Category", category],
    ["Name", enquiry.name],
    ["Company / organisation", enquiry.company],
    ["Email", enquiry.email],
    ["Telephone", enquiry.telephone],
    ["Country / region", enquiry.country],
    ["Subject", enquiry.subject],
  ];
  const header = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return {
    subject:
      `[${company.shortName} enquiry · ${category}] ${enquiry.subject ?? `New message from ${enquiry.name}`}`.slice(
        0,
        200,
      ),
    text: `${header}\n\n${enquiry.message}\n\n--\nSent from the ${legalName} website\n`,
  };
}

function resendAdapter(config: ResendConfig): DeliveryAdapter {
  return {
    async send(enquiry) {
      const { subject, text } = format(enquiry);
      await sendWithResend(config.apiKey, {
        from: config.from,
        to: config.to,
        replyTo: enquiry.email,
        subject,
        text,
      });
    },
  };
}

/** The configured adapter, or null when delivery is not configured. */
export function getDeliveryAdapter(): DeliveryAdapter | null {
  const resend = readResendConfig();
  return resend ? resendAdapter(resend) : null;
}

export function isDeliveryConfigured(): boolean {
  return getDeliveryAdapter() !== null;
}
