import type { Metadata } from "next";

import { SectionFx } from "@/components/animation/SectionFx";
import { FaqDirectory } from "@/components/sections/faq/FaqDirectory";
import { LegalHero } from "@/components/sections/legal/LegalHero";
import { JsonLd } from "@/components/shared/JsonLd";
import { MAIN_CONTENT_ID } from "@/components/shared/SkipLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { company } from "@/config/company";
import { enquiryHref, isRouteAvailable } from "@/config/navigation";
import { faqCategories, faqContact, faqHero, faqSectionIds } from "@/data/faq";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";
import { faqJsonLd } from "@/lib/structured-data";

/** Indexing rules are inherited from the root layout (noindex until launch). */
export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: `Answers to common questions about ${company.displayName}: our company, investment sectors, professional services, partnerships and enquiries.`,
};

/** /faq (MB-16): dark hero · FAQ directory · contact invitation. */
export default function FaqPage() {
  const directoryId = faqSectionIds.directory;
  const contactId = faqSectionIds.contact;
  // Links to pages that are not published are dropped on the server.
  const categories = faqCategories.map((c) => ({
    ...c,
    items: c.items.map((item) => ({
      ...item,
      links: item.links?.filter((l) => isRouteAvailable(l.href)),
    })),
  }));

  return (
    <main id={MAIN_CONTENT_ID} tabIndex={-1} className="outline-none">
      <JsonLd data={faqJsonLd(faqCategories.flatMap((c) => c.items))} />
      <LegalHero
        id={faqSectionIds.hero}
        label={faqHero.label}
        title={faqHero.title}
        intro={faqHero.description}
      />

      <section
        id={directoryId}
        data-tone="pearl"
        aria-label="Questions by topic"
        className="bg-pearl py-12 md:py-16 lg:py-20"
      >
        <Container>
          <div data-fx="reveal">
            <FaqDirectory categories={categories} />
          </div>
        </Container>
        <SectionFx targetId={directoryId} />
      </section>

      <section
        id={contactId}
        data-tone="navy"
        aria-labelledby={`${contactId}-title`}
        className="relative isolate overflow-hidden bg-navy py-14 md:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)]"
        />
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-[38rem]">
            <div data-fx="reveal">
              <SectionLabel>{faqContact.label}</SectionLabel>
            </div>
            <EditorialHeading
              id={`${contactId}-title`}
              size="h2"
              data-fx="heading"
              className="mt-5"
            >
              {faqContact.title[0]} <em>{faqContact.title[1]}</em>
            </EditorialHeading>
            <p
              data-fx="reveal"
              data-fx-delay="0.1"
              className="mt-4 text-body text-fg-muted"
            >
              {faqContact.description}
            </p>
          </div>
          <div data-fx="reveal" data-fx-delay="0.2" className="shrink-0">
            <Button
              href={enquiryHref("general")}
              arrow
              {...{ [ENQUIRY_ATTR]: "general" }}
            >
              {faqContact.cta}
            </Button>
          </div>
        </Container>
        <SectionFx targetId={contactId} />
      </section>
    </main>
  );
}
