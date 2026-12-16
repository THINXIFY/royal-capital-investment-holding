"use client";

import { FileLock2 } from "lucide-react";

import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { OPEN_DOCUMENTS_EVENT } from "@/lib/documents/shared";

const LABEL = "Request Private Documents";

/** Opens the dialog that <DocumentsHost> (root layout) owns for the whole site. */
const openDocuments = () =>
  window.dispatchEvent(new Event(OPEN_DOCUMENTS_EVENT));

/** Loads the dialog code as soon as a visitor shows interest. */
const preload = () => void import("./DocumentsDialog");

const triggerProps = {
  onClick: openDocuments,
  onPointerEnter: preload,
  onFocus: preload,
  "aria-haspopup": "dialog",
  // Hidden without JavaScript (globals.css): the dialog needs it.
  "data-needs-js": "",
} as const;

export function RequestDocumentsButton({
  variant = "primary",
  size,
  className,
}: {
  variant?: Exclude<ButtonVariant, "text">;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        "max-sm:px-4 max-sm:tracking-[0.08em] max-sm:whitespace-normal",
        className,
      )}
      {...triggerProps}
    >
      <span className="inline-flex items-center gap-3">
        <FileLock2
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-[1.125rem] shrink-0 transition-transform duration-(--duration-base) ease-(--ease-editorial) group-hover/btn:-translate-y-0.5 group-hover/btn:-rotate-6"
        />
        {LABEL}
      </span>
    </Button>
  );
}

/** Same action styled by the caller, e.g. as a footer link. */
export function RequestDocumentsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={cn("cursor-pointer text-left", className)}
      {...triggerProps}
    >
      {LABEL}
    </button>
  );
}
