"use client";

import { ArrowRight, LoaderCircle, Mail } from "lucide-react";
import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/Button";
import { company, legalName, registeredAddress } from "@/config/company";
import { enquiryHref, routes } from "@/config/navigation";
import { cn } from "@/lib/cn";
import { CODE_LENGTH, CODE_MINUTES } from "@/lib/documents/shared";
import { ENQUIRY_ATTR, enquirySchema } from "@/lib/enquiry/schema";

import { CodeField } from "./CodeField";

const textClass = "mt-3 text-[0.9375rem] leading-relaxed text-fg-muted";
const actionClass = "w-full max-sm:px-4";
const linkClass =
  "cursor-pointer text-fg underline decoration-gold/70 underline-offset-4 transition-colors hover:text-accent disabled:cursor-default disabled:opacity-50";

/** Takes focus when its step appears, so screen readers announce the step. */
function StepTitle({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <h2
      ref={ref}
      id={id}
      tabIndex={-1}
      className="font-serif text-[clamp(1.625rem,1.4rem+0.9vw,2.125rem)] leading-tight text-fg outline-none md:pr-6"
    >
      {children}
    </h2>
  );
}

function ActionLabel({
  busy,
  children,
}: {
  busy: boolean;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-3">
      {children}
      {busy ? (
        <LoaderCircle
          aria-hidden="true"
          strokeWidth={1.5}
          className="size-4 animate-spin"
        />
      ) : (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.25}
          className="size-4 transition-transform duration-(--duration-base) ease-(--ease-editorial) group-hover/btn:translate-x-1"
        />
      )}
    </span>
  );
}

/** Touch devices: opening the keyboard unasked would cover the dialog. */
const hasFinePointer = () => window.matchMedia("(pointer: fine)").matches;

export function EmailStep({
  titleId,
  email,
  onEmail,
  error,
  onError,
  busy,
  onSubmit,
  onLeave,
}: {
  titleId: string;
  email: string;
  onEmail: (value: string) => void;
  error: string | null;
  onError: (message: string) => void;
  busy: boolean;
  onSubmit: (honeypot: string) => void;
  onLeave: () => void;
}) {
  const uid = useId();
  const input = useRef<HTMLInputElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (hasFinePointer()) input.current?.focus({ preventScroll: true });
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const result = enquirySchema.shape.email.safeParse(email);
    if (!result.success) {
      onError(
        result.error.issues[0]?.message ??
          "Please enter a valid email address.",
      );
      input.current?.focus();
      return;
    }
    onSubmit(honeypot.current?.value ?? "");
  };

  return (
    <form onSubmit={submit} noValidate>
      <StepTitle id={titleId}>Where shall we send them?</StepTitle>
      <p className={textClass}>
        Enter your email address. We will send you a six-digit code, and then
        the documents.
      </p>

      <label
        htmlFor={`${uid}-email`}
        className="mt-7 block text-[0.8125rem] font-medium text-fg"
      >
        Email address
      </label>
      <div className="relative mt-2">
        <Mail
          aria-hidden="true"
          strokeWidth={1.5}
          className="pointer-events-none absolute top-1/2 left-4 size-[1.125rem] -translate-y-1/2 text-accent"
        />
        <input
          ref={input}
          id={`${uid}-email`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="name@company.com"
          value={email}
          onChange={(e) => onEmail(e.target.value)}
          readOnly={busy}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-error` : undefined}
          className="block h-14 w-full rounded-xs border border-line-strong bg-white pr-4 pl-12 text-[1rem] text-fg transition-[border-color,box-shadow] duration-300 placeholder:text-fg-muted focus:border-gold-deep focus:shadow-[0_0_0_3px_rgb(161_138_80/0.22)] focus:outline-none aria-invalid:border-error"
        />
      </div>
      <div role="alert">
        {error ? (
          <p id={`${uid}-error`} className="mt-2 text-[0.875rem] text-error">
            {error}
          </p>
        ) : null}
      </div>

      {/* Spam protection: hidden from people and assistive technology. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor={`${uid}-hp`}>Leave this field empty</label>
        <input
          ref={honeypot}
          id={`${uid}-hp`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Button type="submit" disabled={busy} className={cn(actionClass, "mt-5")}>
        <ActionLabel busy={busy}>
          {busy ? "Sending code" : "Send my code"}
        </ActionLabel>
      </Button>
      <p className="mt-5 text-[0.8125rem] leading-relaxed text-fg-muted">
        We use your address to send the code and the documents, and keep a
        record of your request.{" "}
        <Link href={routes.privacy} onClick={onLeave} className={linkClass}>
          Privacy policy
        </Link>
      </p>
    </form>
  );
}

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function ResendControl({
  resendAt,
  busy,
  onResend,
}: {
  resendAt: number;
  busy: boolean;
  onResend: () => void;
}) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Math.max(0, Math.ceil((resendAt - now) / 1000));
  return left > 0 ? (
    <span>
      New code available in{" "}
      <span className="text-fg tabular-nums">{clock(left)}</span>
    </span>
  ) : (
    <button
      type="button"
      onClick={onResend}
      disabled={busy}
      className={cn(linkClass, "min-h-6")}
    >
      Send a new code
    </button>
  );
}

export function CodeStep({
  titleId,
  email,
  code,
  onCode,
  error,
  notice,
  ended,
  previewCode,
  busy,
  resendAt,
  onSubmit,
  onResend,
  onRestart,
}: {
  titleId: string;
  email: string;
  code: string;
  onCode: (value: string) => void;
  error: string | null;
  notice: string | null;
  /** The code can no longer be used. */
  ended: boolean;
  previewCode: string | null;
  busy: "start" | "verify" | "resend" | null;
  resendAt: number;
  onSubmit: () => void;
  onResend: () => void;
  onRestart: () => void;
}) {
  const uid = useId();
  const input = useRef<HTMLInputElement>(null);
  const verifying = busy === "verify";

  // On arrival, and again after a check that left the visitor on this step.
  useEffect(() => {
    if (!verifying && !ended) input.current?.focus({ preventScroll: true });
  }, [verifying, ended]);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (code.length === CODE_LENGTH) onSubmit();
      }}
    >
      <StepTitle id={titleId}>Check your inbox.</StepTitle>
      <p className={textClass}>
        We have sent a six-digit code to{" "}
        <strong className="font-medium [overflow-wrap:anywhere] text-fg">
          {email.trim()}
        </strong>
        . It is valid for {CODE_MINUTES} minutes.
      </p>

      {previewCode && !ended ? (
        <PreviewNote>
          Email delivery is not set up yet, so no email was sent. Use the code{" "}
          <strong className="font-semibold tracking-[0.08em]">
            {previewCode}
          </strong>
          .
        </PreviewNote>
      ) : null}

      {!ended ? (
        <>
          <label
            htmlFor={`${uid}-code`}
            className="mt-7 mb-2 block text-[0.8125rem] font-medium text-fg"
          >
            Your six-digit code
          </label>
          <CodeField
            id={`${uid}-code`}
            inputRef={input}
            value={code}
            onChange={onCode}
            disabled={verifying}
            invalid={Boolean(error) && code === ""}
            describedBy={`${uid}-status`}
          />
        </>
      ) : null}

      <div
        id={`${uid}-status`}
        aria-live="polite"
        className="mt-3 min-h-6 text-[0.875rem] leading-relaxed"
      >
        {error ? (
          <p className="text-error">{error}</p>
        ) : notice ? (
          <p className="text-accent">{notice}</p>
        ) : null}
      </div>

      {ended ? (
        <Button
          key="restart"
          autoFocus
          onClick={onRestart}
          className={cn(actionClass, "mt-4")}
        >
          <ActionLabel busy={false}>Request a new code</ActionLabel>
        </Button>
      ) : (
        <>
          <Button
            key="verify"
            type="submit"
            disabled={busy !== null || code.length < CODE_LENGTH}
            className={cn(actionClass, "mt-3")}
          >
            <ActionLabel busy={verifying}>
              {verifying ? "Checking code" : "Confirm"}
            </ActionLabel>
          </Button>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.8125rem] text-fg-muted">
            <ResendControl
              resendAt={resendAt}
              busy={busy !== null}
              onResend={onResend}
            />
            <button
              type="button"
              onClick={onRestart}
              disabled={busy !== null}
              className={cn(linkClass, "min-h-6")}
            >
              Change email address
            </button>
          </div>
          <p className="mt-3 text-[0.8125rem] leading-relaxed text-fg-muted">
            No email? Please check your spam folder.
          </p>
        </>
      )}
    </form>
  );
}

/** Development server only (see src/app/actions/documents.ts). */
function PreviewNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 border-l-2 border-gold bg-gold/10 px-4 py-3 text-[0.8125rem] leading-relaxed text-fg">
      <span className="font-semibold">Local preview.</span> {children}
    </p>
  );
}

export function SentStep({
  titleId,
  email,
  preview,
  onClose,
}: {
  titleId: string;
  email: string;
  preview: boolean;
  onClose: () => void;
}) {
  return (
    <div>
      <StepTitle id={titleId}>
        {preview ? "Preview complete." : "Your documents are on their way."}
      </StepTitle>
      {preview ? (
        <PreviewNote>
          No documents were sent. Once email delivery and the PDF files are set
          up, they are emailed to the visitor at this step.
        </PreviewNote>
      ) : (
        <>
          <p className={textClass}>
            We have sent them to{" "}
            <strong className="font-medium [overflow-wrap:anywhere] text-fg">
              {email.trim()}
            </strong>
            . Please check your inbox, and your spam folder if you cannot find
            the email.
          </p>
          <p className={textClass}>
            The documents are confidential and intended for you personally.
          </p>
        </>
      )}
      <Button onClick={onClose} className={cn(actionClass, "mt-8")}>
        Done
      </Button>
    </div>
  );
}

export function FailedStep({
  titleId,
  error,
  busy,
  onRetry,
}: {
  titleId: string;
  error: string | null;
  busy: boolean;
  onRetry: () => void;
}) {
  return (
    <div>
      <StepTitle id={titleId}>The documents could not be sent.</StepTitle>
      <p className={textClass}>
        Your email address is confirmed, but the delivery did not work. Please
        try again. You will not need a new code.
      </p>
      <p aria-live="polite" className="mt-3 text-[0.875rem] text-error">
        {error}
      </p>
      <Button
        onClick={onRetry}
        disabled={busy}
        className={cn(actionClass, "mt-6")}
      >
        <ActionLabel busy={busy}>
          {busy ? "Sending documents" : "Try again"}
        </ActionLabel>
      </Button>
    </div>
  );
}

export function UnavailableStep({
  titleId,
  onLeave,
}: {
  titleId: string;
  onLeave: () => void;
}) {
  return (
    <div>
      <StepTitle id={titleId}>
        Online requests are currently unavailable.
      </StepTitle>
      <p className={textClass}>
        Please contact us to request our documents, or write to our registered
        office.
      </p>
      <address className="mt-5 border-l-2 border-gold pl-4 text-[0.9375rem] leading-relaxed text-fg not-italic">
        {legalName}
        <br />
        {registeredAddress}
        {company.contact.email ? (
          <>
            <br />
            <a
              href={`mailto:${company.contact.email}`}
              className={cn(linkClass, "[overflow-wrap:anywhere]")}
            >
              {company.contact.email}
            </a>
          </>
        ) : null}
      </address>
      <Button
        href={enquiryHref("corporate")}
        onClick={onLeave}
        arrow
        className={cn(actionClass, "mt-8")}
        {...{ [ENQUIRY_ATTR]: "corporate" }}
      >
        Contact us
      </Button>
    </div>
  );
}
