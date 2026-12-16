import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  partnerLogos,
  partnerNetwork,
  partnersSectionIds,
  type PartnerLogo,
} from "@/data/partners";

import { SectionIntro } from "../home/SectionIntro";

const ID = partnersSectionIds.logos;

/** One logo tile: monochrome at rest, full colour on hover/focus. */
function LogoTile({ partner }: { partner: PartnerLogo }) {
  const logo = (
    <Image
      src={partner.logo}
      alt={partner.name}
      width={partner.width}
      height={partner.height}
      className="max-h-14 w-auto max-w-[70%] object-contain opacity-70 grayscale transition duration-(--duration-base) group-hover/logo:opacity-100 group-hover/logo:grayscale-0 group-focus-visible/logo:opacity-100 group-focus-visible/logo:grayscale-0"
    />
  );
  const tile =
    "group/logo flex aspect-[3/2] w-full items-center justify-center transition-colors hover:bg-pearl";
  return (
    <li className="bg-surface">
      {partner.href ? (
        <a
          href={partner.href}
          target="_blank"
          rel="noopener noreferrer"
          className={tile}
        >
          {logo}
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <div className={tile}>{logo}</div>
      )}
    </li>
  );
}

/**
 * Partner network. Data-driven from `partnerLogos` (src/data/partners.ts):
 * confirmed partners with permission only. The whole section renders
 * nothing while the list is empty and appears automatically once logos
 * are added. No sample, generic or invented logos are ever shown.
 */
export function PartnerLogos() {
  if (partnerLogos.length === 0) return null;
  return (
    <Section id={ID} tone="light" aria-labelledby={`${ID}-title`}>
      <Container>
        <SectionIntro
          id={`${ID}-title`}
          label={partnerNetwork.label}
          title={partnerNetwork.title}
          description={partnerNetwork.description}
        />
        <ul
          data-fx="stagger"
          className="mt-12 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4"
        >
          {partnerLogos.map((p) => (
            <LogoTile key={p.name} partner={p} />
          ))}
        </ul>
      </Container>
      <SectionFx targetId={ID} />
    </Section>
  );
}
