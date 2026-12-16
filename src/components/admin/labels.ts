import type { ShownStatus } from "@/lib/admin/request-log";

export const statusLabels: Record<ShownStatus, string> = {
  "code-sent": "Waiting for code",
  expired: "Code expired",
  "not-sent": "Code not sent",
  locked: "Too many wrong codes",
  confirmed: "Sending documents",
  delivered: "Documents sent",
  failed: "Delivery failed",
  preview: "Preview, nothing sent",
};
