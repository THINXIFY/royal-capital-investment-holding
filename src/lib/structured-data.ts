import { company, companyDescription, legalName } from "@/config/company";
import { site } from "@/config/site";

/**
 * Structured data (schema.org) for search and answer engines. Confirmed facts
 * that are also visible on the website only. Never add capital figures,
 * unconfirmed contact details, ratings or regulatory claims.
 */
const { legal } = company;
const origin = site.url?.origin ?? "";
const absolute = (path: string) => new URL(path, `${origin}/`).href;
const organization = { "@id": `${origin}/#organization` };

/** On every page: who runs this website. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...organization,
      name: company.displayName,
      legalName,
      description: companyDescription,
      url: absolute("/"),
      logo: absolute("/brand/logo.png"),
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
        {
          name: "Commercial register number",
          value: legal.registrationNumber,
        },
      ]
        .filter((i) => i.value)
        .map((i) => ({
          "@type": "PropertyValue",
          propertyID: i.name,
          value: i.value,
        })),
      // Official register entries confirm which company this is.
      sameAs: legal.registryLinks.map((l) => l.url),
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: company.displayName,
      alternateName: legalName,
      url: absolute("/"),
      inLanguage: "en",
      publisher: organization,
    },
  ],
};

/** Path from the homepage to a page, for the line above a search result. */
export const breadcrumbJsonLd = (
  trail: ReadonlyArray<{ name: string; path: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: absolute(t.path),
  })),
});

export const serviceJsonLd = (service: {
  name: string;
  description: string;
  path: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: service.name,
  description: service.description,
  url: absolute(service.path),
  provider: organization,
});

/** Same questions and answers as on the page. */
export const faqJsonLd = (items: ReadonlyArray<{ q: string; a: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});
