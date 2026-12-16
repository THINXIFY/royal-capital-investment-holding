import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  FileText,
  Fingerprint,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Scale,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { DocumentsCard } from "@/components/documents/DocumentsCard";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  company,
  companyLabels,
  legalName,
  registeredAddress,
} from "@/config/company";
import { isRouteAvailable, routes } from "@/config/navigation";
import { contactFaq, contactPanel, contactSectionIds } from "@/data/contact";
import { contactImages } from "@/data/images";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format-date";
import { isDeliveryConfigured } from "@/lib/enquiry/delivery";

import { SectionIntro } from "../home/SectionIntro";
import { ContactForm } from "./ContactForm";

function Detail({
  icon: Icon,
  label,
  wide,
  children,
}: {
  icon: LucideIcon;
  label: string;
  /** Spans both columns. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "border-t border-gold/30 py-4",
        wide && "@[19.75rem]:col-span-2",
      )}
    >
      <dt className="flex items-start gap-2.5 text-[0.75rem] leading-snug font-medium text-fg-muted">
        <Icon
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 shrink-0 text-gold"
        />
        {label}
      </dt>
      <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg">
        {children}
      </dd>
    </div>
  );
}

const directionsUrl = (address: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

const panelLink =
  "inline-flex min-h-9 items-center gap-1.5 text-[0.875rem] font-semibold text-gold underline-offset-4 hover:underline";

/**
 * Navy panel: welcome, legal identity and a compact two-column grid of
 * confirmed company details. Every value comes from the company
 * configuration and is hidden while unknown. The photograph is decorative.
 */
function ContactPanel() {
  const { contact, legal } = company;
  const { email, telephone, businessHours } = contact;
  const registryPlace = [
    legal.canton ? `Canton of ${legal.canton.replace(/ \(.*\)$/, "")}` : null,
    legal.jurisdiction,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <div
      data-tone="navy"
      className="relative flex w-full flex-col overflow-hidden bg-navy px-6 py-9 sm:px-9 lg:px-6 lg:py-10 xl:px-9"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gold"
      />
      <h2 className="font-serif text-[clamp(1.625rem,1.35rem+1vw,2.125rem)] leading-tight text-fg">
        {contactPanel.title}
      </h2>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">
        {email || telephone
          ? contactPanel.description
          : isDeliveryConfigured()
            ? contactPanel.formOnly
            : contactPanel.postOnly}
      </p>

      <h3 className="mt-7 font-serif text-[1.25rem] leading-snug text-fg">
        {legalName}
      </h3>
      <div className="@container mt-4">
        <dl className="grid gap-x-4 border-b border-gold/30 @[19.75rem]:grid-cols-2">
          {registeredAddress ? (
            <Detail icon={MapPin} label={companyLabels.registeredOffice} wide>
              <address className="not-italic">{registeredAddress}</address>
              <a
                href={directionsUrl(registeredAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className={panelLink}
              >
                Get directions
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Detail>
          ) : null}
          {contact.address ? (
            <Detail icon={MapPin} label="Visiting address" wide>
              <span className="whitespace-pre-line">{contact.address}</span>
            </Detail>
          ) : null}
          {email ? (
            <Detail icon={Mail} label="Email" wide>
              <a
                href={`mailto:${email}`}
                className="break-words underline-offset-4 hover:text-gold hover:underline"
              >
                {email}
              </a>
            </Detail>
          ) : null}
          {telephone ? (
            <Detail icon={Phone} label="Telephone" wide>
              <a
                href={`tel:${telephone.replace(/[^+\d]/g, "")}`}
                className="underline-offset-4 hover:text-gold hover:underline"
              >
                {telephone}
              </a>
            </Detail>
          ) : null}
          {businessHours ? (
            <Detail icon={Clock} label="Business hours" wide>
              {businessHours}
            </Detail>
          ) : null}
          {legal.registrationNumber ? (
            <Detail icon={FileText} label={companyLabels.registrationNumber}>
              <span className="text-[0.875rem] whitespace-nowrap tabular-nums">
                {legal.registrationNumber}
              </span>
            </Detail>
          ) : null}
          {legal.uid ? (
            <Detail icon={Fingerprint} label={companyLabels.uid}>
              <span className="text-[0.875rem] whitespace-nowrap tabular-nums">
                {legal.uid}
              </span>
            </Detail>
          ) : null}
          {legal.registeredSince ? (
            <Detail icon={CalendarDays} label={companyLabels.registeredSince}>
              {formatDate(legal.registeredSince)}
            </Detail>
          ) : null}
          {legal.legalForm ? (
            <Detail icon={Scale} label={companyLabels.legalForm}>
              {legal.legalForm}
            </Detail>
          ) : null}
          {legal.registryName && registryPlace ? (
            <Detail icon={Landmark} label={companyLabels.registry} wide>
              {registryPlace}
            </Detail>
          ) : null}
        </dl>
      </div>
      <Link
        href={routes.corporate}
        className={cn(panelLink, "mt-4 self-start")}
      >
        {contactPanel.corporateLink}
        <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4" />
      </Link>

      {/* Fills whatever height the form leaves (decorative; not the company's premises). */}
      <div
        aria-hidden="true"
        className="relative mt-5 hidden min-h-20 flex-1 overflow-hidden lg:block"
      >
        <Image
          src={contactImages.panel.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 28rem, 1px"
          className="object-cover"
        />
        <span className="absolute inset-0 bg-navy/20" />
      </div>
    </div>
  );
}

/**
 * CT-02 — Contact & enquiry (pearl). 40:60: navy contact panel and the white
 * form card, then the private documents card. On small screens the form
 * comes first.
 */
export function ContactEnquiry() {
  const ID = contactSectionIds.enquiry;
  const privacyHref = isRouteAvailable(routes.privacy)
    ? routes.privacy
    : undefined;
  return (
    <Section
      id={ID}
      tone="pearl"
      spacing="compact"
      aria-label="Contact details and enquiry form"
    >
      <Container>
        <div
          data-fx="reveal"
          className="grid gap-6 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-0"
        >
          <div className="order-2 flex lg:order-1">
            <div className="flex w-full">
              <ContactPanel />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <ContactForm
              deliveryAvailable={isDeliveryConfigured()}
              privacyHref={privacyHref}
            />
          </div>
        </div>
        <div data-fx="reveal" className="mt-6 lg:mt-8">
          <DocumentsCard />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}

/** CT-03 — FAQ (porcelain): heading left, accordion right; the footer follows directly. */
export function ContactFaq() {
  const ID = contactSectionIds.faq;
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-16">
          <SectionIntro
            id={`${ID}-title`}
            layout="stack"
            label={contactFaq.label}
            title={contactFaq.title}
          />
          <div data-fx="reveal">
            <Accordion items={contactFaq.items} />
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
