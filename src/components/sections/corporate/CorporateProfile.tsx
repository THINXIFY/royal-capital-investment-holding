import { ArrowUpRight } from "lucide-react";

import { SectionFx } from "@/components/animation/SectionFx";
import { DocumentsCard } from "@/components/documents/DocumentsCard";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { company, legalName } from "@/config/company";
import { enquiryHref } from "@/config/navigation";
import { corporateProfile, corporateSectionIds } from "@/data/corporate";
import {
  getCorporateProfile,
  MIN_PROFILE_FIELDS,
  type ProfileField,
} from "@/lib/corporate-profile";
import { cn } from "@/lib/cn";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { SectionIntro } from "../home/SectionIntro";
import { CopyValue } from "./CopyValue";

const ID = corporateSectionIds.profile;

/** Navy identity panel: brand mark, legal name, statement, fine gold frame and architectural lines. */
function IdentityPanel() {
  return (
    <div
      data-tone="navy"
      data-fx="reveal"
      className="relative isolate overflow-hidden bg-navy p-8 sm:p-10"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 border border-gold/25"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full"
        viewBox="0 0 400 400"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M400 120 L250 400"
          stroke="#a18a50"
          strokeOpacity="0.22"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M400 210 L310 400"
          stroke="#a18a50"
          strokeOpacity="0.14"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 300 L400 300"
          stroke="#ffffff"
          strokeOpacity="0.06"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative">
        <BrandMark />
        <span aria-hidden="true" className="mt-8 block h-px w-12 bg-gold" />
        <p className="mt-6 font-serif text-[clamp(1.5rem,1.2rem+1vw,1.875rem)] leading-tight text-fg">
          {legalName}
        </p>
        <p className="mt-8 font-serif text-[1.125rem] leading-snug text-fg">
          {corporateProfile.statement[0]}
          <br />
          <em className="text-accent">{corporateProfile.statement[1]}</em>
        </p>
      </div>
    </div>
  );
}

function FieldValue({ field }: { field: ProfileField }) {
  if (field.href) {
    return (
      <a
        href={field.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group/ext inline-flex items-center gap-1.5 text-fg underline-offset-4 hover:text-accent hover:underline"
      >
        {field.value}
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 text-accent"
        />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <span
      className={cn(
        field.copyable &&
          "font-sans text-[1rem] tracking-[0.02em] tabular-nums",
      )}
    >
      {field.value}
    </span>
  );
}

/** Two-column directory of confirmed details only (no empty rows). */
function Directory({ fields }: { fields: ProfileField[] }) {
  return (
    <dl
      data-fx="stagger"
      className="grid content-start gap-x-10 border-t border-line sm:grid-cols-2"
    >
      {fields.map((f) => (
        <div
          key={f.label}
          className={cn("border-b border-line py-5", f.wide && "sm:col-span-2")}
        >
          <dt className="text-[0.75rem] font-medium tracking-[0.08em] text-fg-muted uppercase">
            {f.label}
          </dt>
          <dd className="mt-2 flex items-center justify-between gap-4 font-serif text-[1.125rem] leading-snug text-fg">
            <FieldValue field={f} />
            {f.copyable ? <CopyValue value={f.value} label={f.label} /> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Links to the company's entries in official registers. */
function RegistryVerification() {
  const links = company.legal.registryLinks;
  if (!links.length) return null;
  return (
    <div data-fx="reveal" className="mt-8 border-l border-gold pl-5">
      <h3 className="font-sans text-[0.75rem] font-medium tracking-[0.08em] text-fg uppercase">
        {corporateProfile.verifyTitle}
      </h3>
      <p className="mt-2 max-w-[40rem] text-[0.9375rem] leading-relaxed text-fg-muted">
        {corporateProfile.verifyBody}
      </p>
      <ul className="mt-3 flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
        {links.map((l) => (
          <li key={l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-gold/50 underline-offset-4 hover:text-accent"
            >
              {l.label}
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-4 shrink-0 text-accent"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Shown while too few details are confirmed: a compact route to corporate enquiries instead of empty rows. */
function PendingDetails() {
  return (
    <div
      data-fx="reveal"
      className="flex flex-col justify-center border border-line bg-white p-8 sm:p-10"
    >
      <p className="text-micro tracking-micro font-medium text-accent uppercase">
        {corporateProfile.pendingTitle}
      </p>
      <p className="mt-4 max-w-[32rem] text-body text-fg-muted">
        {corporateProfile.pendingBody}
      </p>
      <div className="mt-6">
        <Button
          href={enquiryHref("corporate")}
          variant="text"
          arrow
          {...{ [ENQUIRY_ATTR]: "corporate" }}
        >
          {corporateProfile.pendingCta}
        </Button>
      </div>
    </div>
  );
}

/** CP-02 — Company information (pearl): 35:65 identity panel and confirmed-detail directory. */
export function CorporateProfile() {
  const fields = getCorporateProfile();
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={corporateProfile.label}
          title={corporateProfile.title}
          description={corporateProfile.description}
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-10">
          <IdentityPanel />
          {fields.length >= MIN_PROFILE_FIELDS ? (
            <div>
              <Directory fields={fields} />
              <RegistryVerification />
            </div>
          ) : (
            <PendingDetails />
          )}
        </div>
        <div data-fx="reveal" className="mt-10 lg:mt-14">
          <DocumentsCard />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
