/** Private document requests: values and types shared by server and browser. */
export const CODE_LENGTH = 6;
export const CODE_MINUTES = 10;

/** Fired on `window` by every "Request Private Documents" button. */
export const OPEN_DOCUMENTS_EVENT = "royal-capital:request-documents";

export type Availability = "ready" | "unavailable" | "preview";

export type StartResult =
  | {
      status: "code-sent";
      requestId: string;
      cooldownSeconds: number;
      /** Development server only, while email or documents are not set up. */
      previewCode?: string;
    }
  | { status: "invalid-email" | "unavailable" | "error" }
  | { status: "rate-limited"; retryMinutes: number };

export type ResendResult =
  | { status: "code-sent"; cooldownSeconds: number; previewCode?: string }
  | { status: "wait"; cooldownSeconds: number }
  | { status: "expired" | "unavailable" | "error" }
  | { status: "rate-limited"; retryMinutes: number };

export type VerifyResult =
  /** The email provider accepted the message with the documents. */
  | { status: "sent" }
  /** Development preview: the flow is complete and nothing was sent. */
  | { status: "preview-complete" }
  | { status: "invalid-code"; attemptsLeft: number }
  | {
      status:
        "locked" | "expired" | "delivery-failed" | "unavailable" | "error";
    }
  | { status: "rate-limited"; retryMinutes: number };
