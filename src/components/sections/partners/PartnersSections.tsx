import { Check } from "lucide-react";
import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { enquiryHref, routes } from "@/config/navigation";
import { partnersImages } from "@/data/images";
import {
  partnershipApproach,
  partnershipInvitation,
  partnersSectionIds,
} from "@/data/partners";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { SectionIntro } from "../home/SectionIntro";
import { PartnerProcess } from "./PartnerProcess";

/** PT-03 — How we work together (pearl, compact, not pinned). */
export function PartnershipApproach() {
  const ID = partnersSectionIds.approach;
  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={partnershipApproach.label}
          title={partnershipApproach.title}
          description={partnershipApproach.description}
        />
        <div data-fx="reveal" className="mt-12">
          <PartnerProcess images={partnersImages.stages} />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}

/**
 * PT-04 — Partnership invitation (≈ 23rem desktop). "Become a partner"
 * opens the homepage enquiry form with the partnership category selected
 * (URL parameter + data attribute).
 */
export function PartnershipInvitation() {
  const ID = partnersSectionIds.invitation;
  const contact = enquiryHref("partnerships");
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-obsidian py-16 md:py-20 lg:flex lg:min-h-[23rem] lg:items-center lg:py-16"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-fx="image"
          data-fx-dir="left"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            data-fx="parallax"
            data-fx-speed="26"
            className="absolute inset-x-0 -inset-y-10"
          >
            <Image
              src={partnersImages.closing.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.95)_0%,rgb(9_27_51/0.8)_45%,rgb(9_27_51/0.35)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-obsidian" />
      </div>
      <Container className="w-full lg:grid lg:grid-cols-12 lg:items-center lg:gap-(--grid-gap)">
        <div className="max-w-[40rem] lg:col-span-7">
          <div data-fx="reveal">
            <SectionLabel>{partnershipInvitation.label}</SectionLabel>
          </div>
          <EditorialHeading
            id={`${ID}-title`}
            size="h2"
            data-fx="heading"
            className="mt-5"
          >
            {partnershipInvitation.title[0]}
            <br />
            <em>{partnershipInvitation.title[1]}</em>
          </EditorialHeading>
          <span
            aria-hidden="true"
            data-fx="rule"
            className="mt-6 block h-px w-32 bg-gold"
          />
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="mt-5 max-w-[32rem] text-body text-fg-muted"
          >
            {partnershipInvitation.description}
          </p>
          <div
            data-fx="reveal"
            data-fx-delay="0.25"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <Button
              href={contact}
              arrow
              {...{ [ENQUIRY_ATTR]: "partnerships" }}
            >
              Become a partner
            </Button>
            <Button href={routes.about} variant="outline" arrow>
              About our company
            </Button>
          </div>
        </div>
        <div
          data-fx="reveal"
          data-fx-delay="0.3"
          className="mt-12 border-l border-gold/60 bg-obsidian/75 p-7 backdrop-blur-sm lg:col-span-4 lg:col-start-9 lg:mt-0"
        >
          <h3 className="font-sans text-micro tracking-micro font-medium text-gold uppercase">
            {partnershipInvitation.checklistTitle}
          </h3>
          <ul className="mt-5 space-y-4">
            {partnershipInvitation.checklist.map((item) => (
              <li key={item} className="flex gap-3 text-body text-white/90">
                <Check
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="mt-1 size-4 shrink-0 text-gold"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
