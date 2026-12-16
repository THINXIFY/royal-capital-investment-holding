import { z } from "zod";

/**
 * Company identity schema.
 * Every legal / contact field is nullable: `null` means "not yet confirmed".
 * Never fill these with placeholder or invented values.
 */
export const companyConfigSchema = z.object({
  displayName: z.string().min(1),
  shortName: z.string().min(1),
  industry: z.string().min(1),
  /** Typographic identity used by the temporary wordmark. */
  brand: z.object({
    /** Two-letter serif monogram, rendered first letter light / second gold. */
    monogram: z.string().length(2),
    wordmark: z.string().min(1),
    descriptor: z.string().min(1),
  }),
  legal: z.object({
    legalName: z.string().min(1).nullable(),
    jurisdiction: z.string().min(1).nullable(),
    canton: z.string().min(1).nullable(),
    /** Municipality of the registered seat. */
    seat: z.string().min(1).nullable(),
    /** e.g. "Aktiengesellschaft (AG)". */
    legalForm: z.string().min(1).nullable(),
    /** Status in the commercial register, e.g. "Active". */
    status: z.string().min(1).nullable(),
    registrationNumber: z.string().min(1).nullable(),
    /** Swiss business identification number. Not a statement of VAT status. */
    uid: z.string().min(1).nullable(),
    /** Date of first entry in the commercial register. */
    registeredSince: z.iso.date().nullable(),
    address: z
      .object({
        street: z.string().min(1),
        postalCode: z.string().min(1),
        locality: z.string().min(1),
        countryCode: z.string().length(2),
      })
      .nullable(),
    /** Registered trading name, if different from the legal name. */
    tradingName: z.string().min(1).nullable(),
    /** Industry classification as listed for the company. */
    industryClassification: z.string().min(1).nullable(),
    /** English summary of the registered business purpose (not the verbatim entry). */
    businessActivities: z.string().min(1).nullable(),
    vatNumber: z.string().min(1).nullable(),
    /** Legal Entity Identifier (20 characters). */
    lei: z.string().length(20).nullable(),
    /** The company's entries in official registers, for independent verification. */
    registryLinks: z.array(
      z.object({ label: z.string().min(1), url: z.url() }),
    ),
    /** Optional name of the commercial register. */
    registryName: z.string().min(1).nullable(),
    latestPublication: z
      .object({ date: z.iso.date(), number: z.string().min(1) })
      .nullable(),
  }),
  contact: z.object({
    email: z.email().nullable(),
    telephone: z.string().min(1).nullable(),
    /** Visiting / correspondence address (may differ from the registered office). */
    address: z.string().min(1).nullable(),
    /** e.g. "Monday to Friday, 9:00–17:30 CET". */
    businessHours: z.string().min(1).nullable(),
  }),
  domain: z.string().min(1).nullable(),
  management: z
    .array(
      z.object({
        name: z.string().min(1),
        /** Executive title, only once confirmed by the company. */
        title: z.string().min(1).nullable(),
        /** Function as registered in the commercial register. */
        role: z.string().min(1),
        signingAuthority: z.string().min(1).nullable(),
      }),
    )
    .nullable(),
});

export type CompanyConfig = z.infer<typeof companyConfigSchema>;
