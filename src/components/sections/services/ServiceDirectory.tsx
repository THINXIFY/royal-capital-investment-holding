import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { isRouteAvailable, routes } from "@/config/navigation";
import { serviceImages } from "@/data/images";
import { serviceDirectory, servicesSectionIds } from "@/data/services-page";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";

import { SectionIntro } from "../home/SectionIntro";
import { ServicePanel } from "./ServicePanel";

const ID = servicesSectionIds.directory;
/** Navy surfaces on a diagonal: row 1 right, row 3 left. */
const NAVY = new Set([1, 4]);

/**
 * SV-03 — Professional services directory (signature). Six horizontal
 * photographic panels in two columns × three rows, separated by fine
 * shared rules. Image position alternates between rows; two panels carry
 * navy surfaces for rhythm. All six are visible; each expands on demand.
 */
export function ServiceDirectory() {
  return (
    <Section id={ID} tone="porcelain" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={serviceDirectory.label}
          title={serviceDirectory.title}
          description={serviceDirectory.description}
        />

        <ul
          data-fx="stagger"
          className="mt-12 grid border-b border-line md:mt-14 lg:grid-cols-2 lg:items-start"
        >
          {services.map((s, i) => {
            const row = Math.floor(i / 2);
            const href = routes.service(s.slug);
            return (
              <li
                key={s.slug}
                className={cn(
                  "border-t border-line py-7 md:py-8",
                  i % 2 === 0 ? "lg:border-r lg:pr-8" : "lg:pl-8",
                )}
              >
                <ServicePanel
                  number={String(s.order).padStart(2, "0")}
                  name={s.name}
                  subtitle={s.subtitle}
                  description={s.description}
                  summary={s.summary}
                  areas={s.areas}
                  image={serviceImages[s.slug]}
                  imageRight={row % 2 === 1}
                  navy={NAVY.has(i)}
                  href={isRouteAvailable(href) ? href : null}
                />
              </li>
            );
          })}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
