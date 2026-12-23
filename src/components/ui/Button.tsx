import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { isRouteAvailable } from "@/config/navigation";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "outline" | "text";

const base =
  "group/btn inline-flex items-center justify-center gap-3 font-sans font-medium uppercase leading-none tracking-button whitespace-nowrap transition-colors duration-(--duration-base) ease-(--ease-editorial) disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, { rest: string; hover: string }> = {
  primary: {
    rest: "rounded-xs border border-(--btn-primary-bg) bg-(--btn-primary-bg) text-(--btn-primary-fg)",
    hover:
      "hover:border-(--btn-primary-hover-bg) hover:bg-(--btn-primary-hover-bg) hover:text-(--btn-primary-hover-fg)",
  },
  outline: {
    rest: "rounded-xs border border-(--btn-outline-border) bg-transparent text-(--btn-outline-fg)",
    hover:
      "hover:border-(--btn-outline-hover-fg) hover:bg-(--btn-outline-hover-bg) hover:text-(--btn-outline-hover-fg)",
  },
  text: {
    rest: "min-h-11 px-0 text-[0.75rem] text-fg [background:linear-gradient(currentColor,currentColor)_0_100%/100%_1px_no-repeat] [transition-property:color,background-size]",
    hover: "hover:text-accent hover:[background-size:0_1px]",
  },
};

/** Box sizes for primary/outline. The text variant is always 44px tall, unpadded. */
const sizes = {
  md: "min-h-12 px-7 text-[0.75rem]",
  sm: "min-h-10 px-5 text-[0.6875rem]",
} as const;

export type ButtonSize = keyof typeof sizes;

export const PENDING_LABEL = "In development";

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    keyof SharedProps
  >;
type ButtonAsLink = SharedProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    keyof SharedProps | "href"
  >;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function Content({
  children,
  arrow,
}: {
  children: ReactNode;
  arrow?: boolean;
}) {
  return (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.25}
          className="size-4 shrink-0 transition-transform duration-(--duration-base) ease-(--ease-editorial) group-hover/btn:translate-x-1"
        />
      ) : null}
    </>
  );
}

/** Button styling for elements Button does not render, e.g. a link to a file. */
export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
) {
  const v = variants[variant];
  return cn(base, v.rest, variant === "text" ? "" : sizes[size], v.hover);
}

/**
 * Rectangular uppercase action. Renders <Link> with `href`, otherwise <button>.
 * An `href` to a route that is not built yet renders a non-interactive,
 * explicitly unavailable element (no broken links during development).
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const {
      variant = "primary",
      size = "md",
      arrow,
      children,
      className,
      href,
      ...rest
    } = props;
    const v = variants[variant];
    const box = variant === "text" ? "" : sizes[size];

    if (!isRouteAvailable(href)) {
      return (
        <span
          role="link"
          aria-disabled="true"
          data-pending=""
          title={`${PENDING_LABEL}: available in a later phase`}
          className={cn(base, v.rest, box, "cursor-not-allowed", className)}
        >
          <Content arrow={arrow}>{children}</Content>
          <span className="sr-only">({PENDING_LABEL.toLowerCase()})</span>
        </span>
      );
    }

    return (
      <Link
        href={href}
        className={cn(base, v.rest, box, v.hover, className)}
        {...rest}
      >
        <Content arrow={arrow}>{children}</Content>
      </Link>
    );
  }

  const {
    variant = "primary",
    size = "md",
    arrow,
    children,
    className,
    type = "button",
    ...rest
  } = props;
  const v = variants[variant];
  const box = variant === "text" ? "" : sizes[size];
  return (
    <button
      type={type}
      className={cn(base, v.rest, box, v.hover, className)}
      {...rest}
    >
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}
