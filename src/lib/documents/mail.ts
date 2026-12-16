import { company, legalName, registeredAddress } from "@/config/company";
import { readResendKey, sendWithResend } from "@/lib/mail/resend";

import { CODE_MINUTES } from "./shared";

/**
 * The two emails of a private document request: the verification code and the
 * documents. Needs ENQUIRY_DELIVERY_PROVIDER=resend, RESEND_API_KEY and a
 * verified sender (DOCUMENTS_FROM_EMAIL, or ENQUIRY_FROM_EMAIL).
 */
function readConfig() {
  const apiKey = readResendKey();
  const from =
    process.env.DOCUMENTS_FROM_EMAIL?.trim() ||
    process.env.ENQUIRY_FROM_EMAIL?.trim();
  return apiKey && from
    ? { apiKey, from, replyTo: process.env.ENQUIRY_TO_EMAIL?.trim() }
    : null;
}

export const isDocumentMailConfigured = () => readConfig() !== null;

async function send(
  to: string,
  content: { subject: string; html: string; text: string },
  attachments?: { filename: string; content: Buffer }[],
) {
  const config = readConfig();
  if (!config) throw new Error("Email delivery is not configured");
  await sendWithResend(
    config.apiKey,
    { from: config.from, to, replyTo: config.replyTo, ...content, attachments },
    attachments ? 45_000 : 10_000,
  );
}

/* Templates: table layout and inline styles for email clients; palette from src/styles/tokens.css. */

const c = {
  navy: "#091b33",
  gold: "#a18a50",
  goldDeep: "#7a6638",
  pearl: "#f8f9fd",
  porcelain: "#eef1f6",
  silver: "#d8dde5",
  slate: "#5b6470",
  onDark: "#b5bec9",
};
const serif = "Georgia,'Times New Roman',serif";
const sans = "'Helvetica Neue',Helvetica,Arial,sans-serif";

const esc = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (ch) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        ch
      ] ?? ch,
  );

const signature = [
  legalName,
  registeredAddress,
  company.legal.uid ? `UID ${company.legal.uid}` : null,
].filter((l): l is string => Boolean(l));

/* Mail clients that block pictures show the styled company name instead. */
const logo = `<img src="https://${company.domain}/brand/logo-email.png" width="280" alt="${esc(company.displayName)}" style="display:block;width:280px;max-width:100%;height:auto;border:0;font-family:${serif};font-size:20px;color:#ffffff;">`;

function layout(preheader: string, title: string, rows: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${c.porcelain};font-family:${sans};color:${c.navy};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.porcelain};"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:100%;max-width:560px;background:#ffffff;">
<tr><td style="padding:26px 36px;background:${c.navy};border-top:3px solid ${c.gold};font-family:${serif};font-size:20px;color:#ffffff;">${logo}</td></tr>
<tr><td style="padding:36px 36px 0;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:${c.goldDeep};">Private documents</td></tr>
<tr><td style="padding:10px 36px 0;font-family:${serif};font-size:28px;line-height:34px;color:${c.navy};">${esc(title)}</td></tr>
${rows}
<tr><td style="padding:20px 36px;background:${c.pearl};border-top:1px solid ${c.silver};font-size:12px;line-height:19px;color:${c.slate};">${signature.map(esc).join("<br>")}</td></tr>
</table></td></tr></table></body></html>`;
}

const paragraph = (text: string, padding = "14px 36px 0") =>
  `<tr><td style="padding:${padding};font-size:15px;line-height:24px;color:${c.slate};">${text}</td></tr>`;

export async function sendCodeEmail(to: string, code: string) {
  const title = "Your verification code";
  const intro =
    "Enter this code on our website to confirm your email address. We will then send you the documents.";
  const validity = `The code is valid for ${CODE_MINUTES} minutes. If you did not request it, you can ignore this email.`;
  await send(to, {
    subject: `${title} | ${company.displayName}`,
    html: layout(
      `${code} is your ${company.displayName} verification code.`,
      title,
      `${paragraph(intro)}
<tr><td style="padding:26px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:22px 8px 22px 18px;background:${c.pearl};border:1px solid ${c.silver};border-bottom:2px solid ${c.gold};font-family:${serif};font-size:36px;letter-spacing:10px;color:${c.navy};">${code}</td></tr></table></td></tr>
${paragraph(validity, "22px 36px 36px")}`,
    ),
    text: `${title}\n\n${code}\n\n${intro}\n${validity}\n\n${signature.join("\n")}\n`,
  });
}

export async function sendDocumentsEmail(
  to: string,
  documents: { filename: string; content: Buffer }[],
) {
  const title = "Your documents";
  const intro = `Thank you for your interest in ${company.displayName}. The documents you requested are attached to this email.`;
  const note =
    "These documents are confidential and intended for you personally.";
  const rows = documents
    .map(
      (d) =>
        `<tr><td style="padding:12px 0;border-bottom:1px solid ${c.silver};font-size:14px;line-height:20px;color:${c.navy};">${esc(d.filename)}</td></tr>`,
    )
    .join("");
  await send(
    to,
    {
      subject: `${title} | ${company.displayName}`,
      html: layout(
        "The documents you requested are attached.",
        title,
        `${paragraph(intro)}
<tr><td style="padding:18px 36px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${c.gold};">${rows}</table></td></tr>
${paragraph(note, "20px 36px 36px")}`,
      ),
      text: `${title}\n\n${intro}\n\n${documents.map((d) => `- ${d.filename}`).join("\n")}\n\n${note}\n\n${signature.join("\n")}\n`,
    },
    documents,
  );
}
