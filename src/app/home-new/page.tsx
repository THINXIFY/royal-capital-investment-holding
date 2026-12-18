import type { Metadata } from "next";

import { Connect } from "@/components/sections/home-new/Connect";
import { Defines } from "@/components/sections/home-new/Defines";
import { Difference } from "@/components/sections/home-new/Difference";
import { Explore } from "@/components/sections/home-new/Explore";
import { Future } from "@/components/sections/home-new/Future";
import { NewHero } from "@/components/sections/home-new/NewHero";
import { Purpose } from "@/components/sections/home-new/Purpose";
import { Story } from "@/components/sections/home-new/Story";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { homeSeo } from "@/data/seo";

/**
 * Proposed homepage (HP-01 → HP-08), awaiting client approval. Not linked
 * from navigation, not in the sitemap (absent from availableRoutes) and
 * never indexed. The global header and footer come from the root layout.
 */
export const metadata: Metadata = {
  title: { absolute: homeSeo.title },
  description: homeSeo.description,
  robots: { index: false, follow: false },
};

export default function HomeNewPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <NewHero />
      <Story />
      <Defines />
      <Purpose />
      <Difference />
      <Future />
      <Explore />
      <Connect />
    </main>
  );
}
