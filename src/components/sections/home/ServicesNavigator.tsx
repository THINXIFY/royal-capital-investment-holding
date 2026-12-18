import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { isRouteAvailable, routes } from "@/config/navigation";
import { homeSectionIds } from "@/data/home";
import { serviceImages } from "@/data/images";
import { services } from "@/data/services";

import { SectionIntro } from "./SectionIntro";
import {
  ServicesNavigatorClient,
  type ServiceItem,
} from "./ServicesNavigatorClient";

const ID = homeSectionIds.services;

/** HP-04: three-part composition (introduction · numbered directory · framed photograph). */
export function ServicesNavigator() {
  const items: ServiceItem[] = services.map((s) => ({
    slug: s.slug,
    number: String(s.order).padStart(2, "0"),
    name: s.name,
    summary: s.summary,
    href: isRouteAvailable(routes.service(s.slug))
      ? routes.service(s.slug)
      : null,
    image: {
      src: serviceImages[s.slug].src,
      alt: serviceImages[s.slug].alt,
      placeholder: serviceImages[s.slug].placeholder,
      position: serviceImages[s.slug].position,
    },
  }));

  return (
    <Section id={ID} tone="pearl" aria-labelledby={`${ID}-title`}>
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-(--grid-gap)">
          {/* Part 1: editorial introduction (stays in view beside the directory). */}
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:col-span-4 lg:self-start">
            <SectionIntro
              id={`${ID}-title`}
              label="Our expertise"
              title={["Expertise with direction.", "Value through insight."]}
              description="A complementary range of investment and strategic business capabilities, designed around informed decisions and long-term objectives."
              layout="stack"
            />
            <div data-fx="reveal" data-fx-delay="0.2" className="mt-9">
              <Button href={routes.services} variant="text" arrow>
                Discover our services
              </Button>
            </div>
          </div>

          {/* Parts 2 + 3: numbered directory and photographic preview. */}
          <div data-fx="reveal" className="min-w-0 lg:col-span-8">
            <ServicesNavigatorClient items={items} />
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
