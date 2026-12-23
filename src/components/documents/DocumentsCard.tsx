import { cn } from "@/lib/cn";

import { RegistrationPdfButton } from "./RegistrationPdfButton";
import { RequestDocumentsButton } from "./RequestDocumentsButton";

/** Resting and hover poses of the three sheets, back to front. */
const sheets = [
  "rotate-6 group-hover/card:translate-x-3 group-hover/card:rotate-12",
  "rotate-1 group-hover/card:-translate-y-1 group-hover/card:rotate-0",
  "-rotate-4 group-hover/card:-translate-x-3 group-hover/card:-rotate-12",
] as const;

/**
 * Navy documents card: a small stack of sheets that fans out on hover, one
 * sentence, the public company registration PDF and the request for the
 * private documents. Used on the contact, about and corporate pages. Needs
 * JavaScript, like the dialog it opens.
 */
export function DocumentsCard() {
  return (
    <div
      data-tone="navy"
      data-needs-js=""
      className="group/card relative isolate flex flex-col gap-6 overflow-hidden bg-navy px-6 py-8 sm:px-9 lg:flex-row lg:items-center lg:gap-10"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_140%_at_100%_0%,rgb(161_138_80/0.16)_0%,transparent_70%)]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 bg-gold"
      />
      <span
        aria-hidden="true"
        className="relative ml-3 hidden h-20 w-16 shrink-0 sm:block"
      >
        {sheets.map((pose) => (
          <span
            key={pose}
            className={cn(
              "absolute inset-0 origin-bottom border border-silver bg-white p-2 transition-[translate,rotate] duration-500 ease-(--ease-editorial)",
              pose,
            )}
          >
            <span className="block h-px w-3.5 bg-gold" />
            <span className="mt-1.5 block h-0.5 w-8 bg-navy/80" />
            <span className="mt-1.5 block h-px w-full bg-slate/35" />
            <span className="mt-1.5 block h-px w-3/4 bg-slate/35" />
          </span>
        ))}
      </span>
      <div className="lg:mr-auto">
        <h2 className="font-serif text-[clamp(1.375rem,1.2rem+0.7vw,1.75rem)] leading-tight text-fg">
          Company <em className="text-accent-display">documents.</em>
        </h2>
        <p className="mt-2 max-w-[34rem] text-[0.9375rem] leading-relaxed text-fg-muted">
          View our company registration, or confirm your email address to
          receive our private documents directly in your inbox.
        </p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:self-start lg:self-auto">
        <RegistrationPdfButton />
        <RequestDocumentsButton />
      </div>
    </div>
  );
}
