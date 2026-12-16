import { company, companyLabels, registeredAddress } from "@/config/company";
import { formatDate } from "@/lib/format-date";

export interface ProfileField {
  label: string;
  value: string;
  /** External link (website, registry): opens in a new tab with an indicator. */
  href?: string;
  /** Identifiers offer a copy control. */
  copyable?: boolean;
  /** Long values (addresses, activities) span both columns. */
  wide?: boolean;
}

const toUrl = (domain: string) =>
  domain.startsWith("http") ? domain : `https://${domain}`;

/**
 * /corporate company profile (CP-02), derived solely from the central company
 * configuration. Only confirmed (non-null) values are returned: nothing is
 * shown as "pending", nothing is filled with a placeholder, and capital
 * figures are never included.
 */
export function getCorporateProfile(): ProfileField[] {
  const { legal, domain } = company;
  const fields: Array<ProfileField | null> = [
    legal.legalName
      ? { label: companyLabels.legalName, value: legal.legalName }
      : null,
    legal.tradingName
      ? { label: "Trading name", value: legal.tradingName }
      : null,
    legal.legalForm
      ? { label: companyLabels.legalForm, value: legal.legalForm }
      : null,
    legal.status ? { label: "Status", value: legal.status } : null,
    legal.registeredSince
      ? {
          label: companyLabels.registeredSince,
          value: formatDate(legal.registeredSince),
        }
      : null,
    legal.registrationNumber
      ? {
          label: companyLabels.registrationNumber,
          value: legal.registrationNumber,
          copyable: true,
        }
      : null,
    legal.uid
      ? {
          label: companyLabels.uid,
          value: legal.uid,
          copyable: true,
        }
      : null,
    legal.jurisdiction
      ? { label: "Country of registration", value: legal.jurisdiction }
      : null,
    legal.seat && legal.canton
      ? {
          label: "Registered seat",
          value: `${legal.seat}, Canton of ${legal.canton}`,
        }
      : null,
    legal.vatNumber
      ? { label: "VAT number", value: legal.vatNumber, copyable: true }
      : null,
    legal.lei ? { label: "LEI", value: legal.lei, copyable: true } : null,
    domain
      ? {
          label: "Official website",
          value: domain.replace(/^https?:\/\//, ""),
          href: toUrl(domain),
        }
      : null,
    legal.registryName
      ? {
          label: companyLabels.registry,
          value: legal.registryName,
        }
      : null,
    legal.latestPublication
      ? {
          label: "Latest registry notification",
          value: `${formatDate(legal.latestPublication.date)} (${legal.latestPublication.number})`,
        }
      : null,
    registeredAddress
      ? {
          label: companyLabels.registeredOffice,
          value: registeredAddress,
          wide: true,
        }
      : null,
    legal.industryClassification
      ? { label: "Industry", value: legal.industryClassification, wide: true }
      : null,
    legal.businessActivities
      ? {
          label: companyLabels.purpose,
          value: legal.businessActivities,
          wide: true,
        }
      : null,
  ];
  return fields.filter((f): f is ProfileField => f !== null);
}

/** Below this many confirmed details the directory is replaced by a corporate-enquiries link. */
export const MIN_PROFILE_FIELDS = 2;
