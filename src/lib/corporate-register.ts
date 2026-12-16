import { company, companyLabels, registeredAddress } from "@/config/company";
import { formatDate } from "@/lib/format-date";

export interface RegisterField {
  label: string;
  value: string;
}

/**
 * Homepage corporate register (HP-11), derived solely from the central
 * company config. Unconfirmed (`null`) fields are left out. Never add share
 * capital or other capital figures.
 */
export function getCorporateRegister(): RegisterField[] {
  const { legal } = company;
  const fields: Array<{ label: string; value: string | null }> = [
    { label: companyLabels.legalName, value: legal.legalName },
    { label: companyLabels.legalForm, value: legal.legalForm },
    {
      label: companyLabels.registeredSince,
      value: legal.registeredSince ? formatDate(legal.registeredSince) : null,
    },
    { label: companyLabels.registeredOffice, value: registeredAddress },
    { label: companyLabels.registry, value: legal.registryName },
    {
      label: companyLabels.registrationNumber,
      value: legal.registrationNumber,
    },
    { label: companyLabels.uid, value: legal.uid },
  ];
  return fields.filter((f): f is RegisterField => f.value !== null);
}
