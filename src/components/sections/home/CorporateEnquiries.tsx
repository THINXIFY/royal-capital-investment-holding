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

/** Contact lines appear only when confirmed in the company configuration. */
function ContactDetails() {
  const { email, telephone } = company.contact;
  if (!email && !telephone && !registeredAddress) return null;
  return (
    <dl className="mt-10 grid gap-5 border-t border-line pt-6 text-body">
      {registeredAddress ? (
        <div>
          <dt className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
            Registered office
          </dt>
          <dd className="mt-1.5 text-fg">{registeredAddress}</dd>
        </div>
      ) : null}
      {email ? (
        <div>
          <dt className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
            Email
          </dt>
          <dd className="mt-1.5">
            <a
              href={`mailto:${email}`}
              className="text-fg underline-offset-4 hover:text-accent hover:underline"
            >
              {email}
            </a>
          </dd>
        </div>
      ) : null}
      {telephone ? (
        <div>
          <dt className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
            Telephone
          </dt>
          <dd className="mt-1.5">
            <a
              href={`tel:${telephone.replace(/[^+\d]/g, "")}`}
              className="text-fg underline-offset-4 hover:text-accent hover:underline"
            >
              {telephone}
            </a>
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

/** HP-12: split editorial introduction above one joined card (navy categories and the form). */
export function CorporateEnquiries() {
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Connect with us"
          title={["Meaningful conversations.", "New possibilities."]}
          description="Connect with us to discuss business opportunities, strategic collaboration and corporate matters."
        />
        <div className="mt-14 md:mt-16">
          <EnquiryPanel
            deliveryAvailable={isDeliveryConfigured()}
            privacyHref={
              isRouteAvailable(routes.privacy) ? routes.privacy : undefined
            }
            aside={<ContactDetails />}
          />
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
