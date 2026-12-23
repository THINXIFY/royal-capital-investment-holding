import { Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { company, registeredAddress } from "@/config/company";
import { isRouteAvailable, routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { isDeliveryConfigured } from "@/lib/enquiry/delivery";

import { EnquiryPanel } from "./enquiry/EnquiryPanel";
import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.contact;

function Detail({
  icon: Icon,
  term,
  children,
}: {
  icon: LucideIcon;
  term: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/40 text-accent"
      >
        <Icon strokeWidth={1.25} className="size-4" />
      </span>
      <div className="min-w-0">
        <dt className="text-[0.625rem] font-medium tracking-[0.18em] text-fg-muted uppercase">
          {term}
        </dt>
        <dd className="mt-1 text-small break-words text-fg">{children}</dd>
      </div>
    </div>
  );
}

/** Contact lines appear only when confirmed in the company configuration. */
function ContactDetails() {
  const { email, telephone } = company.contact;
  if (!email && !telephone && !registeredAddress) return null;
  const link = "underline-offset-4 hover:text-accent hover:underline";
  return (
    <dl data-fx="stagger" className="grid gap-5 lg:mt-10">
      {registeredAddress ? (
        <Detail icon={MapPin} term="Registered office">
          {registeredAddress}
        </Detail>
      ) : null}
      {email ? (
        <Detail icon={Mail} term="Email">
          <a href={`mailto:${email}`} className={link}>
            {email}
          </a>
        </Detail>
      ) : null}
      {telephone ? (
        <Detail icon={Phone} term="Telephone">
          <a href={`tel:${telephone.replace(/[^+\d]/g, "")}`} className={link}>
            {telephone}
          </a>
        </Detail>
      ) : null}
    </dl>
  );
}

/**
 * HP-12 on a navy stage (fine gold grid, soft glow): the opening, subject
 * directory and contact details on the left; the enquiry form in a white
 * card on the right.
 */
export function CorporateEnquiries() {
  return (
    <Section
      id={ID}
      tone="navy"
      aria-labelledby={`${ID}-title`}
      className="isolate overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_70%_at_30%_40%,black,transparent)]"
      >
        <div className="mx-auto h-full max-w-(--container-default) bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_55%_at_80%_45%,color-mix(in_oklab,var(--color-gold)_14%,transparent),transparent)]"
      />
      <Container>
        <EnquiryPanel
          intro={
            <SectionIntro
              id={`${ID}-title`}
              label="Connect with us"
              title={["Meaningful conversations.", "New possibilities."]}
              description="Connect with us to discuss business opportunities, strategic collaboration and corporate matters."
              layout="stack"
            />
          }
          deliveryAvailable={isDeliveryConfigured()}
          privacyHref={
            isRouteAvailable(routes.privacy) ? routes.privacy : undefined
          }
          aside={<ContactDetails />}
        />
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
