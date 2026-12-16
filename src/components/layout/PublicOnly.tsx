"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Website header, footer and scroll effects: everywhere except /admin. */
export function PublicOnly({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return pathname === "/admin" ? null : children;
}
