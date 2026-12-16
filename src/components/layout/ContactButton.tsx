import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { contactNavigation } from "@/config/navigation";
import { cn } from "@/lib/cn";

/**
 * Header / menu / footer contact action: antique-gold fill, obsidian type and
 * a diagonal arrow. On hover the fill gives way to a gold outline and the
 * text takes the surrounding tone's foreground (navy on pearl, white on dark).
 */
export function ContactButton({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={contactNavigation.href}
      onClick={onClick}
      className={cn(
        "group/cta inline-flex h-10 items-center justify-center gap-2.5 rounded-xs border border-gold bg-gold px-5 font-sans text-[0.8125rem] font-semibold tracking-[0.02em] whitespace-nowrap text-obsidian",
        "transition-[background-color,color,border-color] duration-300 ease-(--ease-editorial) hover:bg-transparent hover:text-fg",
        className,
      )}
    >
      {contactNavigation.label}
      <ArrowUpRight
        aria-hidden="true"
        strokeWidth={1.5}
        className="size-4 transition-[translate] duration-300 ease-(--ease-editorial) group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
      />
    </Link>
  );
}
