import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { enquiryHref, routes } from "@/config/navigation";
import { serviceImages } from "@/data/images";
import { serviceDetailSectionIds } from "@/data/service-details";
import { services, type ServiceSlug } from "@/data/services";

import { SectionIntro } from "../home/SectionIntro";

const ID = serviceDetailSectionIds.related;
const contactHref = enquiryHref("services");
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * SP-04 — Related services and enquiry (midnight navy). Two landscape
 * service panels with caption cutouts and arrows, then a compact enquiry
 * strip.
 */
export function ServiceRelated({
  related,
}: {
  related: readonly ServiceSlug[];
}) {
  const items = related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is (typeof services)[number] => Boolean(s));

  return (
    <section
      id={ID}
      data-tone="navy"
      aria-labelledby={`${ID}-title`}
      className="relative bg-navy py-(--section-y)"
    >
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label="Related expertise"
          title={["Explore our", "other services."]}
        />

        <ul
          data-fx="stagger"
          className="mt-10 grid gap-x-5 gap-y-10 md:mt-12 md:grid-cols-2"
        >
          {items.map((s) => (
            <li key={s.slug}>
              <Link
                href={routes.service(s.slug)}
                className="group/card block outline-offset-4 focus-visible:outline-2 focus-visible:outline-gold"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <Image
                    src={serviceImages[s.slug].src}
                    alt=""
                    fill
                    style={{ objectPosition: serviceImages[s.slug].position }}
                    sizes="(min-width: 1024px) 38rem, (min-width: 768px) 46vw, 92vw"
                    className="object-cover transition-transform duration-[1400ms] ease-(--ease-editorial) group-hover/card:scale-[1.05] group-focus-visible/card:scale-[1.05]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-navy/55 via-transparent to-transparent"
                  />
                  <span className="absolute top-0 left-0 bg-navy py-2 pr-3.5 font-serif text-[0.9375rem] text-gold italic tabular-nums">
                    {pad(s.order)}
                  </span>
                </div>
                <div className="relative -mt-14 mr-[22%] bg-navy pt-5 pr-5">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full group-focus-visible/card:w-full"
                  />
                  <h3 className="flex items-start justify-between gap-3 font-serif text-[1.5rem] leading-[1.2] text-white">
                    {s.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-1.5 size-4 shrink-0 text-gold transition-transform duration-500 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                    />
                  </h3>
                  <p className="mt-1.5 font-serif text-[1rem] text-gold italic">
                    {s.subtitle}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        {/* Enquiry strip. */}
        <div
          data-fx="reveal"
          className="mt-14 grid gap-6 border-t border-white/15 pt-10 md:mt-16 lg:grid-cols-12 lg:items-end lg:gap-(--grid-gap)"
        >
          <div className="lg:col-span-7">
            <h3 className="font-serif text-[clamp(1.75rem,1.35rem+1.4vw,2.5rem)] leading-[1.15] text-white">
              Let&rsquo;s discuss your{" "}
              <em className="text-gold">objectives.</em>
            </h3>
            <p className="mt-3 max-w-[32rem] text-body text-fg-muted">
              Connect with us to discuss your business needs and explore
              relevant opportunities.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button href={contactHref} arrow>
              Contact us
            </Button>
            <Button href={routes.services} variant="outline" arrow>
              View all services
            </Button>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
