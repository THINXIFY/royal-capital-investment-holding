import Image from "next/image";
import Link from "next/link";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  isPartnerPreview,
  visibleEntrepreneurs,
  visibleOrganisations,
} from "@/data/partner-network";
import {
  partnershipEnquiryHref,
  partnersClosing,
  partnersCollaborate,
  partnersNetworkCopy,
  partnersOpportunities,
  partnersPageIds as ids,
  partnersSpotlightCopy,
} from "@/data/partners-page";

const pad = (n: number) => String(n).padStart(2, "0");

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p
      data-fx="reveal"
      className="flex items-center gap-4 text-micro tracking-micro font-medium text-accent uppercase"
    >
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-70" />
      {children}
    </p>
  );
}

function Heading({
  id,
  lines,
  className = "",
}: {
  id: string;
  lines: readonly [string, string];
  className?: string;
}) {
  return (
    <h2
      id={id}
      data-fx="heading"
      className={`mt-6 font-serif text-[clamp(2rem,1.3rem+2.6vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-fg ${className}`}
    >
      {lines[0]} <em className="text-accent-display">{lines[1]}</em>
    </h2>
  );
}

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M1 8h13M9 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export function PartnerNetwork() {
  if (visibleOrganisations.length === 0) return null;
  const ID = ids.network;
  const c = partnersNetworkCopy;
  return (
    <section
      id={ID}
      data-tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="bg-white py-(--section-y)"
    >
      <Container>
        <div className="max-w-[50rem]">
          <Label>{c.label}</Label>
          <Heading id={`${ID}-title`} lines={c.title} />
          {isPartnerPreview && (
            <p className="mt-5 text-small text-fg-muted" data-fx="reveal">
              Development preview. Proposed listings are subject to relationship
              confirmation and logo approval.
            </p>
          )}
        </div>

        <ul
          data-fx="stagger"
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6"
        >
          {visibleOrganisations.map((o) => (
            <li
              key={o.slug}
              className="group relative flex min-w-0 flex-col border border-line bg-white p-6 hover:shadow-[0_24px_50px_-34px_rgb(9_27_51/0.4)] focus-within:border-gold/60 motion-safe:transition-[translate,box-shadow] motion-safe:duration-500 motion-safe:ease-(--ease-editorial) motion-safe:hover:-translate-y-1 lg:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-25 bg-gold/70 group-hover:scale-x-100 group-focus-within:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--ease-editorial)"
              />
              <div className="relative grid h-28 place-items-center">
                {o.logo ? (
                  <Image
                    src={o.logo.src}
                    alt=""
                    width={o.logo.width}
                    height={o.logo.height}
                    sizes="240px"
                    className="h-auto max-h-24 w-auto max-w-full object-contain"
                  />
                ) : (
                  <span className="border border-dashed border-line px-5 py-3 text-small text-fg-muted">
                    Logo pending
                  </span>
                )}
              </div>
              <span
                aria-hidden="true"
                className="mt-2 block h-px w-full bg-line"
              />
              <p className="mt-6 text-micro tracking-micro font-medium text-accent uppercase">
                {o.industry}
              </p>
              <h3 className="mt-3 font-serif text-h4 text-fg">{o.name}</h3>
              <p className="mt-4 flex-1 text-small text-fg-muted">
                {o.description}
              </p>
              {o.website ? (
                <a
                  href={o.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex min-h-11 items-center gap-2 self-start text-micro tracking-micro font-medium text-fg uppercase hover:text-accent"
                >
                  Visit website
                  <span className="sr-only">
                    {" "}
                    of {o.name} (opens in a new tab)
                  </span>
                  <Arrow />
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function EntrepreneurSpotlight() {
  if (visibleEntrepreneurs.length === 0) return null;
  const ID = ids.spotlight;
  const c = partnersSpotlightCopy;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy py-(--section-y)"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,color-mix(in_oklab,var(--color-gold)_10%,transparent),transparent)]"
      />
      <Container>
        <div className="mx-auto max-w-[44rem] text-center">
          <div className="flex justify-center">
            <Label>{c.label}</Label>
          </div>
          <Heading id={`${ID}-title`} lines={c.title} />
          {isPartnerPreview && (
            <p className="mx-auto mt-5 max-w-[34rem] text-small text-fg-muted" data-fx="reveal">
              Development preview. Proposed profiles are subject to relationship
              confirmation and portrait approval.
            </p>
          )}
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {visibleEntrepreneurs.map((e, i) => (
            <li
              key={e.slug}
              data-fx="reveal"
              data-fx-delay={String(i * 0.12)}
              className="group relative flex min-w-0 flex-col border border-white/15 bg-[linear-gradient(155deg,color-mix(in_oklab,var(--color-white)_7%,var(--color-navy)),var(--color-navy)_68%)] shadow-[0_24px_50px_-32px_rgb(0_0_0/0.55)] hover:border-gold/60 focus-within:border-gold/70 motion-safe:transition-colors motion-safe:duration-300"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-25 bg-gold group-hover:scale-x-100 group-focus-within:scale-x-100 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-(--ease-editorial)"
              />

              {e.portrait && (
                <div data-fx="image" className="relative aspect-[4/5] overflow-hidden bg-obsidian">
                  <div data-fx-zoom className="absolute inset-0">
                    <Image
                      src={e.portrait.src}
                      alt={e.portrait.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="border-b border-gold/25 pb-5">
                  <h3 className="font-serif text-h3 leading-tight text-white">{e.name}</h3>
                  <p className="mt-2 text-small leading-snug font-medium text-gold">
                    {e.focus}
                  </p>
                </div>
                <p className="mt-5 flex-1 text-body text-fg-muted">{e.bio}</p>
                <a
                  href={e.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-11 items-center gap-2 self-start text-small font-medium text-white underline decoration-gold/55 underline-offset-4 hover:text-gold focus-visible:text-gold"
                >
                  Read biography
                  <span className="sr-only">
                    {" "}
                    about {e.name} on {e.source.label} (opens in a new tab)
                  </span>
                  <Arrow />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** PT-04 — How we collaborate: five principles in a row, gold dividers. */
export function HowWeCollaborate() {
  const ID = ids.collaborate;
  const c = partnersCollaborate;
  return (
    <section
      id={ID}
      data-tone="light"
      aria-labelledby={`${ID}-title`}
      className="scroll-mt-(--header-h) bg-white py-(--section-y)"
    >
      <Container>
        <div className="max-w-[46rem]">
          <Label>{c.label}</Label>
          <Heading id={`${ID}-title`} lines={c.title} />
        </div>
        <span
          aria-hidden="true"
          data-fx="rule"
          className="mt-14 block h-px w-full bg-gold/60 lg:mt-20"
        />
        <ol data-fx="stagger" className="grid sm:grid-cols-2 lg:grid-cols-5">
          {c.principles.map((p, i) => (
            <li
              key={p.title}
              className="group relative border-b border-gold/30 py-9 sm:pr-8 lg:border-b-0 lg:border-l lg:border-gold/40 lg:px-7 lg:py-10 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-serif text-h4 text-accent-display italic">
                {pad(i + 1)}
              </span>
              <h3 className="mt-6 font-serif text-h4 text-fg">{p.title}</h3>
              <span
                aria-hidden="true"
                className="mt-5 block h-px w-8 bg-gold transition-[width] duration-500 ease-(--ease-editorial) group-hover:w-14"
              />
              <p className="mt-5 text-small text-fg-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}

/* ------------------------------------------------------------------ */

/**
 * PT-05 — Opportunities. A tall photograph panel beside five linked text
 * panels; each opens the contact form with Partnerships preselected.
 */
export function PartnershipOpportunities() {
  const ID = ids.opportunities;
  const c = partnersOpportunities;
  return (
    <section
      id={ID}
      data-tone="pearl"
      aria-labelledby={`${ID}-title`}
      className="bg-pearl py-(--section-y)"
    >
      <Container>
        <div className="max-w-[46rem]">
          <Label>{c.label}</Label>
          <Heading id={`${ID}-title`} lines={c.title} />
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          <div
            data-fx="image"
            className="relative hidden overflow-hidden bg-navy lg:col-span-4 lg:block"
          >
            <div data-fx-zoom className="absolute inset-0">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="33vw"
                className="object-cover"
                style={{ objectPosition: c.image.position }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_top,rgb(9_27_51/0.75),transparent_55%)]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-4 border border-white/25"
            />
          </div>

          <ul
            data-fx="stagger"
            className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:gap-6"
          >
            {c.panels.map((p, i) => (
              <li
                key={p.title}
                className={i === c.panels.length - 1 ? "sm:col-span-2" : ""}
              >
                <Link
                  href={partnershipEnquiryHref}
                  className="group relative flex h-full flex-col bg-white p-8 ring-1 ring-line transition-colors duration-500 ease-(--ease-editorial) hover:bg-navy focus-visible:bg-navy lg:p-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-px origin-bottom scale-y-0 bg-gold transition-transform duration-500 group-hover:scale-y-100"
                  />
                  <span className="flex items-baseline justify-between gap-6">
                    <span className="font-serif text-h4 text-navy transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
                      {p.title}
                    </span>
                    <span className="font-serif text-small text-gold-deep italic transition-colors group-hover:text-gold">
                      {pad(i + 1)}
                    </span>
                  </span>
                  <span className="mt-4 flex-1 text-small text-slate transition-colors duration-500 group-hover:text-text-on-dark group-focus-visible:text-text-on-dark">
                    {p.body}
                  </span>
                  <span className="mt-7 inline-flex items-center gap-2 text-micro tracking-micro font-medium text-navy uppercase transition-colors duration-500 group-hover:text-gold group-focus-visible:text-gold">
                    {c.cta}
                    <span className="sr-only">: {p.title}</span>
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** PT-06 — Closing invitation (navy) over a slowly breathing crown mark. */
export function PartnersClosing() {
  const ID = ids.closing;
  const c = partnersClosing;
  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-navy py-(--section-y)"
    >
      <div
        aria-hidden="true"
        data-fx="parallax"
        data-fx-speed="40"
        className="pointer-events-none absolute inset-0 -z-10 grid place-items-center"
      >
        <Image
          src="/brand/crown.webp"
          alt=""
          width={720}
          height={466}
          sizes="720px"
          className="pt-crown-breathe w-[min(90vw,46rem)] opacity-[0.06]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,transparent,rgb(9_27_51/0.85))]"
      />
      <Container>
        <div className="mx-auto max-w-[46rem] text-center">
          <span
            aria-hidden="true"
            data-fx="reveal"
            className="mx-auto block size-2 rotate-45 bg-gold"
          />
          <h2
            id={`${ID}-title`}
            data-fx="heading"
            className="mt-8 font-serif text-[clamp(2.25rem,1.4rem+3vw,4rem)] leading-[1.06] tracking-[-0.02em] text-white"
          >
            {c.title[0]} <em className="text-[#d4bf86]">{c.title[1]}</em>
          </h2>
          <span
            aria-hidden="true"
            data-fx="rule"
            className="mx-auto mt-9 block h-px w-20 bg-gold"
          />
          <p
            data-fx="reveal"
            data-fx-delay="0.1"
            className="mx-auto mt-8 max-w-[34rem] text-body-lg text-text-on-dark"
          >
            {c.description}
          </p>
          <div
            data-fx="reveal"
            data-fx-delay="0.2"
            className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-8"
          >
            <Button href={partnershipEnquiryHref} arrow>
              {c.cta}
            </Button>
            <a
              href={`mailto:${c.email}`}
              className="inline-flex min-h-11 items-center text-small break-all text-text-on-dark underline decoration-gold/60 underline-offset-[6px] hover:text-gold"
            >
              {c.email}
            </a>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
