"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

/** Copy control for registration identifiers. Announces the result politely. */
export function CopyValue({ value, label }: { value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-fg-muted transition-colors hover:border-gold hover:text-accent"
      >
        {state === "copied" ? (
          <Check
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-4 text-accent"
          />
        ) : (
          <Copy aria-hidden="true" strokeWidth={1.5} className="size-4" />
        )}
        <span className="sr-only">Copy {label}</span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied"
          ? `${label} copied`
          : state === "failed"
            ? "Copying is not available in this browser"
            : ""}
      </span>
    </>
  );
}
