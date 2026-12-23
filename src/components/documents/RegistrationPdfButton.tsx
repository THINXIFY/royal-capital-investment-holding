import { FileDown } from "lucide-react";

import { buttonClassName, type ButtonSize } from "@/components/ui/Button";
import { registrationDocument } from "@/data/corporate-documents";
import { cn } from "@/lib/cn";

const sizeLabel = `${Math.round(registrationDocument.sizeBytes / 1024)} KB`;

/**
 * Opens the company registration dossier (PDF) in a new tab. Plain link, so
 * it works without JavaScript; colours follow the surrounding data-tone.
 */
export function RegistrationPdfButton({
  size = "md",
  className,
}: {
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <a
      href={registrationDocument.file}
      target="_blank"
      rel="noopener"
      type="application/pdf"
      className={cn(buttonClassName("outline", size), className)}
    >
      <FileDown
        aria-hidden="true"
        strokeWidth={1.5}
        className="size-4 shrink-0"
      />
      <span>{registrationDocument.label}</span>
      <span className="hidden text-[0.625rem] tracking-normal normal-case opacity-70 sm:inline">
        {registrationDocument.format} · {sizeLabel}
      </span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
