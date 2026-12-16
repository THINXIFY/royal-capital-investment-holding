import Link from "next/link";

import { company } from "@/config/company";
import { routes } from "@/config/navigation";
import { cn } from "@/lib/cn";

/**
 * Typographic identity (temporary until a final logo is supplied): a serif monogram (first letter in the tone's
 * foreground, second in antique gold) beside a tracked uppercase wordmark.
 * Colours follow the surrounding data-tone, so it works on dark and porcelain.
 */
export function BrandMark({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const [first, second] = company.brand.monogram.split("");

  return (
    <Link
      href={routes.home}
      onClick={onNavigate}
      className={cn(
        "group/brand inline-flex shrink-0 items-center gap-3 text-fg sm:gap-3.5",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 44 40"
        className="h-8 w-auto overflow-visible sm:h-9 2xl:h-10"
        focusable="false"
      >
        <text x="1" y="29" fontSize="27" className="fill-current font-serif">
          {first}
        </text>
        <text
          x="21.5"
          y="33"
          fontSize="25"
          fontStyle="italic"
          className="fill-accent-display font-serif"
        >
          {second}
        </text>
        <line
          x1="2"
          y1="37.5"
          x2="42"
          y2="37.5"
          strokeWidth="0.75"
          className="stroke-accent-display"
          opacity="0.55"
        />
      </svg>
      <span aria-hidden="true" className="h-7 w-px bg-current opacity-25" />
      {/* Visible wordmark doubles as the accessible name. */}
      <span className="flex flex-col leading-none">
        <span className="font-sans text-[0.8125rem] font-semibold tracking-[0.18em] whitespace-nowrap uppercase sm:text-[0.9375rem]">
          {company.brand.wordmark}
        </span>{" "}
        <span className="mt-1.5 font-sans text-[0.53125rem] font-medium tracking-[0.26em] whitespace-nowrap sm:text-[0.59375rem] sm:tracking-[0.3em] text-accent uppercase">
          {company.brand.descriptor}
        </span>
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}
