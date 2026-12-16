import Image from "next/image";

import { SectionFx } from "@/components/animation/SectionFx";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EditorialHeading } from "@/components/ui/EditorialHeading";
import {
  anchors,
  enquiryHref,
  isRouteAvailable,
  routes,
} from "@/config/navigation";
import { aboutClosing, aboutSectionIds } from "@/data/about";
import { aboutImages } from "@/data/images";

const ID = aboutSectionIds.closing;

const investmentsHref = isRouteAvailable(routes.investments)
  ? routes.investments
  : anchors.investments;
const contactHref = enquiryHref("general");

/**
 * AB-07 — Closing invitation. A compact panoramic photograph (≈ 340px on
 * desktop) under obsidian/navy gradients, content left; the obsidian
 * footer follows directly.
 */
export function ClosingInvitation() {
  return (
    <section
      id={ID}
      data-tone="dark"
      aria-labelledby={`${ID}-title`}
      className="relative isolate overflow-hidden bg-obsidian py-16 md:py-20 lg:flex lg:min-h-[23rem] lg:items-center lg:py-16"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div
          data-fx="parallax"
          data-fx-speed="26"
          className="absolute inset-x-0 -inset-y-10"
        >
          <Image
            src={aboutImages.closing.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_7_11/0.95)_0%,rgb(9_27_51/0.82)_45%,rgb(9_27_51/0.35)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-obsidian" />
      </div>

      <Container className="w-full">
        <div className="max-w-[36rem]">
          <EditorialHeading id={`${ID}-title`} size="h2" data-fx="heading">
            {aboutClosing.title[0]}
            <br />
            <em>{aboutClosing.title[1]}</em>
          </EditorialHeading>
          <p
            data-fx="reveal"
            data-fx-delay="0.15"
            className="mt-5 max-w-[30rem] text-body text-fg-muted"
          >
            {aboutClosing.description}
          </p>
          <div
            data-fx="reveal"
            data-fx-delay="0.25"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <Button href={investmentsHref} arrow>
              Our sectors
            </Button>
            <Button href={contactHref} variant="outline" arrow>
              Connect with us
            </Button>
          </div>
        </div>
      </Container>
      <SectionFx targetId={ID} />
    </section>
  );
}
