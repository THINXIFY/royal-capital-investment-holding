"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { OPEN_DOCUMENTS_EVENT } from "@/lib/documents/shared";

const DocumentsDialog = dynamic(
  () => import("./DocumentsDialog").then((mod) => mod.DocumentsDialog),
  { ssr: false },
);

/**
 * One dialog for the whole site (root layout). It stays mounted after the
 * first opening, so a visitor who closes it to look for the code, or moves to
 * another page, continues where they left off. Nothing is stored on the device.
 */
export function DocumentsHost() {
  const [state, setState] = useState<"unused" | "open" | "closed">("unused");

  useEffect(() => {
    const open = () => setState("open");
    window.addEventListener(OPEN_DOCUMENTS_EVENT, open);
    return () => window.removeEventListener(OPEN_DOCUMENTS_EVENT, open);
  }, []);

  if (state === "unused") return null;
  return (
    <DocumentsDialog
      open={state === "open"}
      onClose={() => setState("closed")}
    />
  );
}
