import { Check } from "lucide-react";
import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { enquiryHref, routes } from "@/config/navigation";
import {
  corporateEnquiries,
  corporateGovernance,
  corporateSectionIds,
} from "@/data/corporate";
import { corporateImages } from "@/data/images";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { SectionIntro } from "../home/SectionIntro";

/**
 * CP-04 — Corporate governance (pearl). Photograph with a stepped cutout and
 * a small navy statement panel; five expandable business principles (not
 * certified standards or regulatory claims). Stacks on mobile.
 */
export function CorporateGovernance() {
  const ID = corporateSectionIds.governance;
  return (
    <Section
      id={ID}
      tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="border-t border-line"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)">
          <div className="relative pb-10 lg:col-span-5 lg:pb-12">
            <div
              data-fx="image"
              data-fx-dir="up"
              className="relative aspect-[4/3] overflow-hidden bg-silver sm:aspect-[16/11] lg:aspect-[7/8]"
              style={{
                clipPath:
                  "polygon(0 0, 100% 0, 100% 86%, 72% 86%, 72% 100%, 0 100%)",
              }}
            >
              <Image
                src={corporateImages.governance.src}
                alt={corporateImages.governance.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 92vw"
                className="object-cover"
              />
            </div>
            <div
              data-tone="navy"
              data-fx="reveal"
              data-fx-delay="0.2"
              className="absolute right-0 bottom-0 w-[min(17rem,70%)] bg-navy px-6 py-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gold"
              />
              <p className="font-serif text-[1.125rem] leading-snug text-fg">
                {corporateGovernance.statement[0]}
                <br />
                <em className="text-accent">
                  {corporateGovernance.statement[1]}
                </em>
              </p>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionIntro
              id={`${ID}-title`}
              layout="stack"
              label={corporateGovernance.label}
              title={corporateGovernance.title}
              description={corporateGovernance.description}
            />
            <div data-fx="reveal" className="mt-10">
              <Accordion items={corporateGovernance.principles} />
            </div>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}

/**
 * CP-05 — Corporate enquiries (midnight navy, ≈ 20rem desktop). Three topics
 * and two CTAs; "Contact us" opens the existing contact experience with the
 * corporate category preselected. Fine ledger lines and a gold diagonal form
 * the architectural background; the obsidian footer follows directly.
 */
export function CorporateEnquiriesClosing() {
  const ID = corporateSectionIds.enquiries;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy py-16 md:py-20 lg:flex lg:min-h-[20rem] lg:items-center lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_65%,transparent)]"
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden size-full md:block"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M1040 320 L1440 40"
          stroke="#a18a50"
          strokeOpacity="0.28"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <Container className="w-full lg:grid lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)">
        <div className="lg:col-span-6">
          <div data-fx="reveal">
            <SectionLabel>{corporateEnquiries.label}</SectionLabel>
          </div>
          <EditorialHeading
            id={`${ID}-title`}
            size="h2"
            data-fx="heading"
            className="mt-5"
          >
            {corporateEnquiries.title[0]} <em>{corporateEnquiries.title[1]}</em>
          </EditorialHeading>
          <p
            data-fx="reveal"
            data-fx-delay="0.1"
            className="mt-5 max-w-[32rem] text-body text-fg-muted"
          >
            {corporateEnquiries.description}
          </p>
        </div>
        <div className="mt-10 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <ul data-fx="stagger" className="space-y-3">
            {corporateEnquiries.topics.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 border-b border-white/10 pb-3 text-body text-fg"
              >
                <Check
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4 shrink-0 text-gold"
                />
                {t}
              </li>
            ))}
          </ul>
          <div
            data-fx="reveal"
            data-fx-delay="0.2"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <Button
              href={enquiryHref("corporate")}
              arrow
              {...{ [ENQUIRY_ATTR]: "corporate" }}
            >
              Contact us
            </Button>
            <Button href={routes.about} variant="outline" arrow>
              About our company
            </Button>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
