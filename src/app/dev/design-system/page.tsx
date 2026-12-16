import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DesignPreview } from "@/components/sections/design-preview/DesignPreview";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `Design System Preview · ${site.name}` },
  robots: { index: false, follow: false },
};

/** DEVELOPMENT ONLY: MB-01 design-system reference. Returns 404 in production. */
export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main
      id={MAIN_CONTENT_ID}
      tabIndex={-1}
      className="pt-(--header-h) outline-none"
    >
      <DesignPreview />
    </main>
  );
}
