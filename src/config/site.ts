import { company, companyDescription, legalName } from "@/config/company";

/**
 * Site-level metadata. The origin is the company domain; a test server can
 * set NEXT_PUBLIC_SITE_URL instead.
 */
function resolveSiteUrl(): URL | undefined {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (company.domain ? `https://${company.domain}` : "");
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

export const site = {
  name: company.displayName,
  shortName: company.shortName,
  legalName,
  titleTemplate: `%s · ${company.displayName}`,
  description: companyDescription,
  locale: "en",
  url: resolveSiteUrl(),
  /** Indexing is opt-in; false until launch is approved. */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  themeColor: "#091B33",
} as const;
