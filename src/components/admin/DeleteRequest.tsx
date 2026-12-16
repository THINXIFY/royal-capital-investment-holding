"use client";

import { Trash2 } from "lucide-react";
import { useState, useTransition } from "react";

import { removeRequest } from "@/app/actions/admin";

/** Two steps, so an entry is never deleted by a single click. */
export function DeleteRequest({ id, email }: { id: number; email: string }) {
  const [asking, setAsking] = useState(false);
  const [pending, start] = useTransition();
  if (!asking)
    return (
      <button
        type="button"
        onClick={() => setAsking(true)}
        aria-label={`Delete the request from ${email}`}
        className="grid size-10 cursor-pointer place-items-center text-fg-muted transition-colors hover:text-error"
      >
        <Trash2 aria-hidden="true" strokeWidth={1.5} className="size-4" />
      </button>
    );
  return (
    <span className="inline-flex items-center gap-4 text-[0.8125rem] whitespace-nowrap">
      <button
        type="button"
        autoFocus
        disabled={pending}
        onClick={() => start(() => removeRequest(id))}
        className="min-h-10 cursor-pointer font-semibold text-error underline underline-offset-4 disabled:opacity-50"
      >
        {pending ? "Deleting" : "Delete"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => setAsking(false)}
        className="min-h-10 cursor-pointer text-fg-muted underline-offset-4 hover:underline"
      >
        Cancel
      </button>
    </span>
  );
}
