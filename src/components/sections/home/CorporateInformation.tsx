import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { company, legalName } from "@/config/company";
import { enquiryHref, routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { getCorporateRegister } from "@/lib/corporate-register";
import { ENQUIRY_ATTR } from "@/lib/enquiry/schema";

import { SectionIntro } from "./SectionIntro";

const ID = homeSectionIds.corporate;

/** Large serif monogram (first letter light, second antique-gold italic), from brand config. */
function Monogram() {
  const [first, second] = company.brand.monogram.split("");
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 44 40"
      className="h-24 w-auto overflow-visible sm:h-32"
    >
      <text x="1" y="29" fontSize="27" className="fill-white font-serif">
        {first}
      </text>
      <text
        x="21.5"
        y="33"
        fontSize="25"
        fontStyle="italic"
        className="fill-gold font-serif"
      >
        {second}
      </text>
      <line
        x1="2"
        y1="37.5"
        x2="42"
        y2="37.5"
        strokeWidth="0.4"
        className="stroke-gold"
        opacity="0.6"
      />
    </svg>
  );
}

/**
 * HP-11 — annual-report style corporate register. Every value comes from the
 * company configuration; unconfirmed fields are hidden, never filled.
 */
export function CorporateInformation() {
  const fields = getCorporateRegister();

  return (
    <Section
      id={ID}
      tone="navy"
      spacing="compact"
      aria-labelledby={`${ID}-title`}
      className="overflow-hidden"
    >
      {/* Oversized monogram watermark (generated content: decorative, outside the text tree). */}
      <span
        aria-hidden="true"
        data-mark={company.brand.monogram}
        className="pointer-events-none absolute -right-[4vw] -bottom-[0.18em] font-serif text-[clamp(16rem,38vw,34rem)] leading-none text-white/[0.018] italic select-none before:content-[attr(data-mark)]"
      />
      {/* Ledger detailing: fine vertical rules, fading toward the edges. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />
      <Container className="relative">
        <SectionIntro
          id={`${ID}-title`}
          label="Corporate information"
          title={["Clarity in our identity.", "Confidence in our purpose."]}
        />

        <div className="relative mt-12 grid border-t border-gold/35 lg:mt-14 lg:grid-cols-[minmax(0,32fr)_minmax(0,68fr)]">
          <span
            aria-hidden="true"
            data-fx="rule"
            className="absolute -top-px left-0 h-px w-1/3 bg-gold"
          />
          {/* Identity */}
          <div data-fx="reveal" className="py-10 lg:py-12 lg:pr-12">
            <Monogram />
            <span aria-hidden="true" className="mt-8 block h-px w-12 bg-gold" />
            <p className="mt-6 font-serif text-h3 text-fg">{legalName}</p>
            <p className="mt-2 text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
              {company.industry}
            </p>
            <p className="mt-6 max-w-[24rem] text-body text-fg-muted">
              An officially registered Swiss investment holding company, entered
              in the Commercial Register of the Canton of Zug.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Button href={routes.corporate} variant="text" arrow>
                Corporate information
              </Button>
              <Button
                href={enquiryHref("corporate")}
                variant="text"
                arrow
                {...{ [ENQUIRY_ATTR]: "corporate" }}
              >
                Corporate enquiries
              </Button>
            </div>
          </div>

          {/* Register */}
          <div className="border-t border-line pb-2 lg:border-t-0 lg:border-l lg:pl-12">
            <dl data-fx="stagger">
              {fields.map((f, i) => (
                <div
                  key={f.label}
                  className="grid gap-1 border-b border-line py-5 sm:grid-cols-[15rem_1fr] sm:gap-6 lg:py-6"
                >
                  <dt className="flex items-baseline gap-4 text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase sm:pt-1.5">
                    <span
                      aria-hidden="true"
                      className="w-6 font-serif text-[0.8125rem] tracking-normal text-accent normal-case italic tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.label}
                  </dt>
                  <dd className="font-serif text-[1.25rem] leading-snug text-fg">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
