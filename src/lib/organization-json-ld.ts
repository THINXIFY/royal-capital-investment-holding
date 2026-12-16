import { company, legalName } from "@/config/company";
import { site } from "@/config/site";

const { legal } = company;

/**
 * Organization structured data: confirmed registration facts only. Never add
 * capital figures, unconfirmed contact details or a logo that is not final.
 */
export const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.displayName,
  legalName,
  ...(site.url ? { url: site.url.origin } : {}),
  ...(company.contact.email ? { email: company.contact.email } : {}),
  ...(legal.address
    ? {
        address: {
          "@type": "PostalAddress",
          streetAddress: legal.address.street,
          postalCode: legal.address.postalCode,
          addressLocality: legal.address.locality,
          addressCountry: legal.address.countryCode,
        },
      }
    : {}),
  identifier: [
    { name: "UID", value: legal.uid },
    { name: "Commercial register number", value: legal.registrationNumber },
  ]
    .filter((i) => i.value)
    .map((i) => ({
      "@type": "PropertyValue",
      propertyID: i.name,
      value: i.value,
    })),
}).replace(/</g, "\\u003c");
