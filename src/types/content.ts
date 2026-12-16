/** Lifecycle of a business area while the offering is being confirmed. */
export type BusinessAreaStatus = "proposed" | "confirmed";

export interface BusinessArea {
  /** Display order, 1-based. */
  order: number;
  /** URL-safe identifier, used for future routes. */
  slug: string;
  name: string;
  status: BusinessAreaStatus;
  /** One-line description of the area of interest (no claims or figures). */
  summary: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: readonly NavItem[];
  /** Homepage section ids that mark this item active while in view (scroll spy). */
  sectionIds?: readonly string[];
}
