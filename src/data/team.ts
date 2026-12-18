import "server-only";

import { company } from "@/config/company";
import type { ManagedImage } from "@/data/images";

/**
 * Team data: the single source for /team.
 *
 * Publication rules (enforced by `publishedTeam` below):
 * - A profile appears only with `status: "confirmed"` after the company
 *   confirms the appointment.
 * - An email address appears only with `emailStatus: "active"`: the mailbox
 *   exists and receives mail.
 * - `portrait` stays null until an authorised photograph of that person is
 *   supplied. Never use stock or generated images for a real person.
 *
 * Unconfirmed entries stay here for internal review. Pages are server
 * components and receive only the published list, so unconfirmed data is
 * never sent to the browser.
 */

export type DepartmentId =
  | "executive"
  | "investment-asset-management"
  | "investment-origination"
  | "international-brokerage";

export interface Department {
  id: DepartmentId;
  label: string;
}

export const departments: readonly Department[] = [
  { id: "executive", label: "Executive Leadership" },
  { id: "investment-asset-management", label: "Investment & Asset Management" },
  { id: "investment-origination", label: "Investment Origination" },
  { id: "international-brokerage", label: "International Brokerage" },
];

export type PublicationStatus = "confirmed" | "proposed";
export type EmailStatus = "active" | "pending";

export interface TeamMember {
  slug: string;
  name: string;
  position: string;
  department: DepartmentId;
  bio: string;
  email: string;
  emailStatus: EmailStatus;
  portrait: ManagedImage | null;
  status: PublicationStatus;
  /** Internal note on what confirms (or is still missing for) this profile. */
  review: string;
}

const PENDING =
  "Proposed roster: awaiting written confirmation of appointment and mailbox.";
const confirmed = {
  status: "confirmed",
  emailStatus: "active",
  review:
    "Appointment and mailbox confirmed by the client on 18 December 2026.",
} as const;

const slugOf = (name: string) =>
  name
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

type Entry = Pick<TeamMember, "name" | "position" | "department" | "bio"> &
  Partial<
    Pick<TeamMember, "emailStatus" | "portrait" | "status" | "review">
  > & {
    mailbox: string;
  };

const entry = ({ mailbox, ...e }: Entry): TeamMember => ({
  slug: slugOf(e.name),
  email: `${mailbox}@${company.domain}`,
  emailStatus: "pending",
  portrait: null,
  status: "proposed",
  review: PENDING,
  ...e,
});

export const teamRoster: readonly TeamMember[] = [
  // ── Executive Leadership ──
  entry({
    name: "Rolf Schmied",
    position: "Chief Executive Officer (CEO)",
    department: "executive",
    mailbox: "r.schmied",
    bio: "Responsible for strategic leadership, corporate development, investment direction and long-term business growth, with a focus on disciplined decision-making and corporate governance.",
    ...confirmed,
  }),
  entry({
    name: "Bern Henrick",
    position: "Chief Financial Officer (CFO)",
    department: "executive",
    mailbox: "b.henrick",
    bio: "Responsible for financial strategy, capital management, financial planning, regulatory compliance and risk management across investment activities.",
    ...confirmed,
  }),
  entry({
    name: "Thomas Weber",
    position: "Director",
    department: "executive",
    mailbox: "t.weber",
    bio: "Provides strategic oversight of corporate operations, investment initiatives, organisational development and corporate governance.",
    ...confirmed,
  }),
  entry({
    name: "Arthur Khayat",
    position: "Chief Management Officer",
    department: "executive",
    mailbox: "a.khayat",
    bio: "Responsible for corporate operations, strategic management, organisational efficiency and coordination across business departments.",
    ...confirmed,
  }),

  // ── Investment & Asset Management ──
  entry({
    name: "Tomas Finge",
    position: "Investment Partner",
    department: "investment-asset-management",
    mailbox: "t.finge",
    bio: "Evaluates strategic investment opportunities, contributing market insights, capital allocation expertise and long-term investment perspectives.",
    ...confirmed,
  }),
  entry({
    name: "Michel Mistry",
    position: "Asset Manager",
    department: "investment-asset-management",
    mailbox: "m.mistry",
    bio: "Responsible for asset management strategies, portfolio analysis, investment planning and long-term value creation across diverse asset classes.",
    ...confirmed,
  }),

  // ── Investment Origination ──
  entry({
    name: "Mikael Goodwin",
    position: "Investment Origination Manager",
    department: "investment-origination",
    mailbox: "m.goodwin",
    bio: "Focuses on identifying investment opportunities, coordinating due diligence and developing strategic relationships with prospective investors and business partners.",
    ...confirmed,
  }),
  entry({
    name: "Illia Pavlushyn",
    position: "Investment Origination Manager",
    department: "investment-origination",
    mailbox: "i.pavlushyn",
    bio: "Responsible for investment analysis, market research, opportunity assessment and transaction coordination.",
    ...confirmed,
  }),
  entry({
    name: "Alexandre Richardson",
    position: "Investment Origination Associate",
    department: "investment-origination",
    mailbox: "a.richardson",
    bio: "Supports investment origination through market research, opportunity evaluation, preliminary assessments and prospective partner engagement.",
    ...confirmed,
  }),
  entry({
    name: "Marinel Matalog",
    position: "Investment Origination Associate",
    department: "investment-origination",
    mailbox: "m.matalog",
    bio: "Supports opportunity identification, market research, investment coordination and relationship development with prospective investors and stakeholders.",
    ...confirmed,
  }),

  // ── International Brokerage ──
  entry({
    name: "Leo Mistry",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "l.mistry",
    bio: "Focuses on international investor relationships, investment opportunity identification and cross-border transaction coordination.",
    ...confirmed,
  }),
  entry({
    name: "Rina Breininger",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "r.breininger",
    bio: "Supports international clients through market research, personalised communication and long-term professional relationship management.",
    ...confirmed,
  }),
  entry({
    name: "Stéphanie Koch",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "s.koch",
    bio: "Supports international investment transactions through market insights, client communication and transaction coordination.",
    ...confirmed,
  }),
  entry({
    name: "Rafaela Aponte",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "r.aponte",
    bio: "Focuses on international investor engagement, client relationships and the development of cross-border business opportunities.",
    ...confirmed,
  }),
  entry({
    name: "Victor Jabran",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "v.jabran",
    bio: "Supports cross-border investment opportunities, international client communication and transaction coordination.",
    ...confirmed,
  }),
  entry({
    name: "Richard Miller",
    position: "International Broker",
    department: "international-brokerage",
    mailbox: "r.miller",
    bio: "Focuses on global opportunity sourcing, investor relationships, business development and long-term international partnerships.",
    ...confirmed,
  }),
];

/** What a visitor may see: confirmed profiles; email only when active. */
export interface PublishedMember {
  slug: string;
  name: string;
  position: string;
  bio: string;
  email: string | null;
  portrait: ManagedImage | null;
  department: string;
}

/**
 * Every confirmed person in one list, in department order (leadership first),
 * each carrying their department label for display on the card.
 */
export const publishedMembers: readonly PublishedMember[] = departments.flatMap(
  (d) =>
    teamRoster
      .filter((m) => m.department === d.id && m.status === "confirmed")
      .map(({ slug, name, position, bio, email, emailStatus, portrait }) => ({
        slug,
        name,
        position,
        bio,
        email: emailStatus === "active" ? email : null,
        portrait,
        department: d.label,
      })),
);

/** Labels of departments that have at least one published member, in order. */
export const publishedDepartments: readonly string[] = [
  ...new Set(publishedMembers.map((m) => m.department)),
];

export const teamIntro = {
  text: "Our team brings together executive leadership, investment expertise and international reach. Each member can be contacted directly using the details on their profile.",
  enquiriesLabel: "General enquiries",
  enquiriesText:
    "Not sure who to contact? Send us your enquiry and we will direct it to the right person.",
} as const;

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
  title: ["The people behind", "our vision."] as const,
  description:
    "Leadership, expertise and international perspectives united by a commitment to long-term value.",
} as const;

export const teamClosing = {
  title: ["Let’s build", "meaningful relationships."] as const,
  description:
    "Connect with our team to discuss business opportunities, investments and strategic partnerships.",
  cta: "Contact our team",
} as const;
