import Image from "next/image";
import Link from "next/link";

import { legalName } from "@/config/company";
import { routes } from "@/config/navigation";
import { cn } from "@/lib/cn";

/* Both files share one canvas, so they overlay exactly when the tone changes. */
const versions = [
  {
    src: "/brand/logo-on-light.webp",
    className: "opacity-(--logo-on-light)",
  },
  {
    src: "/brand/logo-on-dark.webp",
    className: "absolute inset-0 opacity-(--logo-on-dark)",
  },
];

/**
 * Company logo linking to the homepage. The surrounding data-tone selects the
 * version (--logo-on-light / --logo-on-dark in globals.css), so it crossfades
 * together with the header. Motion (first reveal, light sweep on load and on
 * hover) lives in globals.css under "Brand logo".
 */
export function BrandMark({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={routes.home}
      onClick={onNavigate}
      className={cn(
        "brand-logo relative inline-block h-[1.875rem] shrink-0 sm:h-9 2xl:h-10",
        className,
      )}
    >
      {versions.map((v) => (
        <Image
          key={v.src}
          src={v.src}
          alt=""
          width={1120}
          height={153}
          sizes="300px"
          quality={88}
          loading="eager"
          className={cn(
            "h-full w-auto max-w-none transition-opacity duration-300 motion-reduce:transition-none",
            v.className,
          )}
        />
      ))}
      <span aria-hidden="true" className="brand-logo-sheen" />
      <span className="sr-only">{legalName}, home</span>
    </Link>
  );
}
