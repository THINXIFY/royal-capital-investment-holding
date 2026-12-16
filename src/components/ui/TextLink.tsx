import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type TextLinkProps = {
  href: string;
  /** Opens in a new tab with safe rel attributes and an external marker. */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href">;

/** Inline body-copy link: thin underline, accent on hover. */
export function TextLink({
  href,
  external = false,
  className,
  children,
  ...props
}: TextLinkProps) {
  const classes = cn(
    "inline-flex items-baseline gap-1 text-fg underline decoration-line-strong decoration-1 underline-offset-[0.25em] transition-colors duration-(--duration-fast) hover:text-accent hover:decoration-current",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-[0.85em] self-center"
        />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
