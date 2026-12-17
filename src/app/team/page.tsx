import type { Metadata } from "next";

import { SectorHero } from "@/components/sections/sector/SectorHero";
import {
  TeamClosing,
  TeamDirectorySection,
} from "@/components/sections/team/TeamSections";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { company } from "@/config/company";
import { teamImages } from "@/data/images";
import { teamHero, teamSectionIds } from "@/data/team";

/** Indexing rules are inherited from the root layout (noindex until launch). No Person structured data. */
export const metadata: Metadata = {
  title: "Our team",
  description: `Meet the people of ${company.legal.legalName ?? company.displayName}, a Swiss investment holding company based in Zug.`,
};

/** /team (MB-12R): compact hero, directory by department (confirmed profiles only), compact closing. */
export default function TeamPage() {
  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <SectorHero
        id={teamSectionIds.hero}
        label={teamHero.label}
        title={teamHero.title}
        intro={teamHero.description}
        image={teamImages.hero}
      />
      <TeamDirectorySection />
      <TeamClosing />
    </main>
  );
}
