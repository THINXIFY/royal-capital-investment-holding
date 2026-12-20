import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { approvedOrganisations } from "@/data/partner-network";
import {
  partnershipEnquiryHref,
  partnersPageHero as hero,
  partnersPageIds as ids,
} from "@/data/partners-page";

/** Logo mosaic: approved partner logos only, in white tiles, original colours and proportions. */
function LogoMosaic() {
  const logos = approvedOrganisations.filter((o) => o.logo);
  return (
    <ul
      data-fx="stagger"
      aria-label="Partner organisations"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
    >
      {logos.slice(0, 12).map((o) => (
        <li
          key={o.slug}
          className={`grid aspect-[3/2] place-items-center bg-white p-5 shadow-[0_24px_50px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10 lg:p-6`}
        >
          <Image
            src={o.logo!.src}
            alt={o.name}
            width={o.logo!.width}
            height={o.logo!.height}
            sizes="160px"
            className="max-h-12 w-auto max-w-full object-contain"
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * PT-01 — Hero (navy). A fine architectural grid behind an editorial
 * heading with gold italic emphasis; the copy and actions sit opposite.
 * No photography. Once partner logos are approved, a logo mosaic follows
 * below. No partnership counts or statistics.
 */
export function PartnersPageHero() {
  const ID = ids.hero;
  const hasNetwork = approvedOrganisations.length > 0;
  const hasLogos = approvedOrganisations.some((o) => o.logo);
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy pt-[calc(var(--header-h)+clamp(3rem,6vw,5.5rem))] pb-[clamp(3.5rem,6vw,5rem)]"
    >
      {/* Architectural grid: 12 fine columns and a horizon line, fading out. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_40%,black,transparent)]"
      >
        <div className="mx-auto h-full max-w-(--container-default) bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] px-(--gutter)" />
        <div className="absolute inset-x-0 top-[62%] h-px bg-white/6" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_60%_at_85%_30%,color-mix(in_oklab,var(--color-gold)_12%,transparent),transparent)]"
      />

      <Container>
        <p
          data-fx="reveal"
          className="flex items-center gap-4 text-micro tracking-micro font-medium text-gold uppercase"
        >
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-gold" />
          <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
          {hero.label}
        </p>
        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)">
          <h1
            id={`${ID}-title`}
            data-fx="heading"
            className="font-serif text-[clamp(2.75rem,1.6rem+4.6vw,6rem)] leading-[1] tracking-[-0.025em] text-white lg:col-span-6"
          >
            {hero.title.lead}{" "}
            <em className="block text-[#d4bf86]">{hero.title.emphasis}</em>
          </h1>
          <div className="lg:col-span-6 lg:border-l lg:border-gold/40 lg:pb-2 lg:pl-10">
            <p
              data-fx="reveal"
              data-fx-delay="0.15"
              className="max-w-[30rem] text-body-lg text-text-on-dark"
            >
              {hero.description}
            </p>
            <div
              data-fx="reveal"
              data-fx-delay="0.25"
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            >
              <Button
                href={partnershipEnquiryHref}
                arrow
                className="w-full sm:w-auto"
              >
                {hero.become}
              </Button>
              <Button
                href={`#${hasNetwork ? ids.network : ids.collaborate}`}
                variant="outline"
                className="w-full sm:w-auto"
              >
                {hasNetwork ? hero.network : hero.networkFallback}
              </Button>
            </div>
          </div>
        </div>
        <span
          aria-hidden="true"
          data-fx="rule"
          className="mt-14 block h-px w-full bg-white/15 lg:mt-20"
        />
        {hasLogos ? (
          <div className="mt-10 lg:mt-14">
            <LogoMosaic />
          </div>
        ) : null}
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
