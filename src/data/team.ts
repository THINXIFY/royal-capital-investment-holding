import { company, legalName } from "@/config/company";
import type { ManagedImage } from "@/data/images";

/**
 * Team data. Derived from the registered persons in src/config/company.ts:
 * only confirmed names, titles and registered functions are published.
 *
 * - No executive titles, biographies, qualifications or portraits without
 *   written confirmation.
 * - Deliberately no email addresses, phone numbers or social links.
 * - No structured Person data is generated.
 * - `portrait` stays null until an authorised photograph is supplied; the
 *   card then shows it in place of the initials without layout changes.
 */
export interface TeamMember {
  slug: string;
  name: string;
  title: string;
  /** Registered facts only. */
  bio: string;
  portrait: ManagedImage | null;
}

const slugOf = (name: string) =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

export const teamMembers: readonly TeamMember[] = (
  company.management ?? []
).map((person) => ({
  slug: slugOf(person.name),
  name: person.name,
  title: person.title ?? person.role,
  bio: `${person.title ? `${person.title} of ${legalName}. ` : ""}Registered in the commercial register as a board member${
    person.signingAuthority
      ? `, with signing authority by ${person.signingAuthority.toLowerCase()}`
      : ""
  }.`,
  portrait: null,
}));

/** Initials from the first and last name parts (accents preserved). */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export const teamSectionIds = {
  hero: "team-hero",
  directory: "team-directory",
  closing: "team-closing",
} as const;

export const teamHero = {
  label: "Our people",
  title: ["Meet our", "leadership."] as const,
  description:
    "The people responsible for the direction and representation of our company.",
} as const;

export const teamDirectory = {
  label: "Leadership",
  /** Second line completes with the centralised short company name. */
  titleStart: "The people",
  description: "The leadership of our company.",
} as const;

export const teamClosing = {
  title: "Let's connect.",
  description:
    "Get in touch to discuss business opportunities and learn more about our company.",
} as const;
