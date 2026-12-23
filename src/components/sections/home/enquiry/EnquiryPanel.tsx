"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { submitEnquiry } from "@/app/actions/enquiry";
import { contactForm } from "@/data/contact";
import { enquiryCategories, type EnquiryCategory } from "@/data/home";
import {
  ENQUIRY_ATTR,
  enquiryFields,
  enquirySchema,
  HONEYPOT_FIELD,
  initialEnquiryState,
  STARTED_FIELD,
  toFieldErrors,
  type EnquiryField,
  type FieldErrors,
} from "@/lib/enquiry/schema";
import { cn } from "@/lib/cn";

type Values = Record<Exclude<EnquiryField, "category">, string>;

const emptyValues: Values = {
  name: "",
  company: "",
  email: "",
  telephone: "",
  country: "",
  subject: "",
  message: "",
};

const isCategory = (v: string | null | undefined): v is EnquiryCategory =>
  enquiryCategories.some((c) => c.value === v);

/**
 * HP-12 interactive core, on the section's navy stage: the opening, a
 * category directory and contact details (left), and the enquiry form in a
 * white card (right). Directory and form share one category state (sent via
 * a hidden field). Field values live in one controlled record, so switching
 * category never clears what was typed.
 */
export function EnquiryPanel({
  intro,
  aside,
  deliveryAvailable,
  privacyHref,
}: {
  /** Section opening, shown above the categories in the left column. */
  intro?: ReactNode;
  aside?: ReactNode;
  deliveryAvailable: boolean;
  /** Privacy policy route, once published. */
  privacyHref?: string;
}) {
  const [category, setCategory] = useState<EnquiryCategory>("investment");
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [state, formAction, pending] = useActionState(
    submitEnquiry,
    initialEnquiryState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const uid = useId();

  const active =
    enquiryCategories.find((c) => c.value === category) ?? enquiryCategories[0];

  // Arm the minimum-completion-time check once the form is interactive, and
  // re-arm after each server response (React resets uncontrolled inputs).
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, [state]);

  // Links from other pages preselect a category via the URL: /?enquiry=partnerships#contact.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("enquiry");
    if (!isCategory(value)) return;
    const frame = requestAnimationFrame(() => setCategory(value));
    return () => cancelAnimationFrame(frame);
  }, []);

  // CTAs elsewhere on the page (partnerships, corporate) preselect a category.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(`[${ENQUIRY_ATTR}]`);
      const value = link?.getAttribute(ENQUIRY_ATTR);
      if (isCategory(value)) setCategory(value);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // Server verdicts: merge field errors, then move focus to the outcome.
  const [handled, setHandled] = useState(state);
  if (handled !== state) {
    setHandled(state);
    if (state.errors) setErrors(state.errors);
    if (state.status === "success") setValues(emptyValues);
  }
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const validateField = (field: EnquiryField, next: Values = values) => {
    const result = enquirySchema.safeParse({ ...next, category });
    const message = result.success
      ? undefined
      : toFieldErrors(result.error)[field];
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const update = (field: keyof Values, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) validateField(field, next);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const result = enquirySchema.safeParse({ ...values, category });
    if (!result.success) {
      e.preventDefault();
      const next = toFieldErrors(result.error);
      setErrors(next);
      const first = enquiryFields.find((f) => next[f]);
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus();
    }
  };

  const field = (
    name: keyof Values,
    label: string,
    opts: {
      type?: string;
      optional?: boolean;
      autoComplete?: string;
      wide?: boolean;
      placeholder?: string;
    } = {},
  ) => {
    const id = `${uid}-${name}`;
    const error = errors[name];
    return (
      <div className={cn("group/field", opts.wide && "sm:col-span-2")}>
        <label htmlFor={id} className={labelClass}>
          {label}
          {opts.optional ? (
            <span className="ml-1.5 tracking-normal normal-case">
              (optional)
            </span>
          ) : null}
        </label>
        <input
          id={id}
          name={name}
          type={opts.type ?? "text"}
          autoComplete={opts.autoComplete}
          placeholder={opts.placeholder}
          required={!opts.optional}
          value={values[name]}
          onChange={(e) => update(name, e.target.value)}
          onBlur={() =>
            values[name] || error ? validateField(name) : undefined
          }
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(inputClass, error && "border-error")}
        />
        <FieldError id={`${id}-error`} message={error} />
      </div>
    );
  };

  const statusTone =
    state.status === "success"
      ? "border-gold text-fg"
      : state.status === "idle"
        ? ""
        : "border-error text-error";

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-(--grid-gap) lg:gap-y-0">
      {/* Left: opening, category directory (shares state with the form), contact. */}
      <div className="flex min-w-0 flex-col lg:col-span-5 lg:pr-6">
        {intro}
        <p
          id={`${uid}-cats`}
          data-fx="reveal"
          className="mt-10 text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase lg:mt-12"
        >
          Choose a subject
        </p>
        <ul
          aria-labelledby={`${uid}-cats`}
          data-fx="stagger"
          className="mt-4 border-t border-line"
        >
          {enquiryCategories.map((c, i) => {
            const selected = c.value === category;
            return (
              <li key={c.value} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-controls={`${uid}-form`}
                  onClick={() => setCategory(c.value)}
                  className={cn(
                    "group/cat relative flex min-h-12 w-full items-center gap-5 py-2.5 pr-3 text-left transition-colors duration-300",
                    selected
                      ? "bg-white/[0.06] text-fg"
                      : "text-fg-muted hover:bg-white/[0.03] hover:text-fg",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute top-0 -bottom-px left-0 w-0.5 origin-top bg-gold transition-transform duration-500 ease-(--ease-editorial)",
                      selected ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <span className="w-8 pl-4 font-serif text-[0.8125rem] text-accent italic tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "font-serif text-[1.0625rem] leading-snug transition-[padding] duration-500 ease-(--ease-editorial)",
                      selected ? "pl-1" : "group-hover/cat:pl-1",
                    )}
                  >
                    {c.label}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={1.25}
                    className={cn(
                      "ml-auto size-4 shrink-0 text-accent transition-all duration-300",
                      selected
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-1 opacity-0 group-hover/cat:opacity-60",
                    )}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: the form, in a white card with a gold edge and corner marks. */}
      <div
        data-tone="light"
        data-fx="reveal"
        data-fx-delay="0.1"
        className="relative min-w-0 self-start bg-white px-6 pt-8 pb-7 shadow-[0_40px_90px_-40px_rgb(0_0_0/0.55)] sm:px-9 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:px-11 lg:pt-10 lg:pb-9"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,var(--color-gold),color-mix(in_oklab,var(--color-gold)_30%,transparent))]"
        />
        {[
          "-top-1 -left-1",
          "-top-1 -right-1",
          "-bottom-1 -right-1",
          "-bottom-1 -left-1",
        ].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`absolute size-2 rotate-45 border border-gold bg-navy ${pos}`}
          />
        ))}

        <div
          key={category}
          className="motion-safe:animate-[panel-in_0.5s_var(--ease-editorial)_both]"
        >
          <p className="flex items-center gap-3 text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            {active.label}
          </p>
          <h3 aria-live="polite" className="mt-3 font-serif text-h3 text-fg">
            {active.heading}
          </h3>
          <p className="mt-2 max-w-[34rem] text-small text-fg-muted">
            {active.guidance}
          </p>
        </div>

        <form
          ref={formRef}
          id={`${uid}-form`}
          action={formAction}
          onSubmit={onSubmit}
          noValidate
          aria-describedby={
            deliveryAvailable ? undefined : `${uid}-unavailable`
          }
          className="mt-7 grid gap-x-5 gap-y-4 sm:grid-cols-2"
        >
          <input type="hidden" name="category" value={category} />
          {field("name", "Full name", {
            autoComplete: "name",
            placeholder: "Your full name",
          })}
          {field("email", "Email", {
            type: "email",
            autoComplete: "email",
            placeholder: "name@company.com",
          })}
          {field("company", "Company / organisation", {
            optional: true,
            autoComplete: "organization",
            placeholder: "Company name",
          })}
          {field("telephone", "Telephone", {
            type: "tel",
            optional: true,
            autoComplete: "tel",
            placeholder: "+41 …",
          })}
          {field("country", "Country / region", {
            optional: true,
            autoComplete: "country-name",
            placeholder: "e.g. Switzerland",
          })}
          {field("subject", "Subject", {
            optional: true,
            placeholder: "A short summary",
          })}

          <div className="sm:col-span-2">
            <label htmlFor={`${uid}-message`} className={labelClass}>
              Message
            </label>
            <textarea
              id={`${uid}-message`}
              name="message"
              required
              rows={4}
              placeholder="Tell us about your enquiry and any relevant context."
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() =>
                values.message || errors.message
                  ? validateField("message")
                  : undefined
              }
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                errors.message ? `${uid}-message-error` : undefined
              }
              className={cn(
                inputClass,
                "resize-y leading-relaxed",
                errors.message && "border-error",
              )}
            />
            <FieldError id={`${uid}-message-error`} message={errors.message} />
          </div>

          {/* Spam protection: honeypot (hidden from people and assistive tech) + fill time. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor={`${uid}-hp`}>Leave this field empty</label>
            <input
              id={`${uid}-hp`}
              name={HONEYPOT_FIELD}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              defaultValue=""
            />
          </div>
          <input
            ref={startedRef}
            type="hidden"
            name={STARTED_FIELD}
            defaultValue=""
          />

          <div className="mt-2 flex flex-col gap-5 border-t border-line pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            {deliveryAvailable ? (
              <p className="max-w-[22rem] text-[0.75rem] leading-relaxed text-fg-muted">
                All fields are required unless marked optional.{" "}
                {contactForm.privacy}{" "}
                {privacyHref ? (
                  <Link
                    href={privacyHref}
                    className="text-fg underline underline-offset-4 hover:text-accent"
                  >
                    Privacy policy
                  </Link>
                ) : null}
              </p>
            ) : (
              <p
                id={`${uid}-unavailable`}
                className="max-w-[24rem] border-l border-gold pl-4 text-[0.8125rem] leading-relaxed text-fg"
              >
                Online messages are currently unavailable, so nothing entered
                here is sent. Please write to us at our registered office.
              </p>
            )}
            <button
              type="submit"
              disabled={!deliveryAvailable || pending}
              className="group/btn relative inline-flex min-h-13 shrink-0 items-center justify-center gap-3 overflow-hidden rounded-xs bg-navy px-8 text-[0.75rem] font-medium tracking-button text-white uppercase transition-colors duration-300 hover:bg-obsidian disabled:cursor-not-allowed disabled:bg-silver disabled:text-slate-deep"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 ease-(--ease-editorial) group-hover/btn:scale-x-100"
              />
              {pending ? "Sending…" : "Send enquiry"}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-4 text-gold transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </button>
          </div>

          <p
            ref={statusRef}
            tabIndex={-1}
            role={state.status === "idle" ? undefined : "status"}
            className={cn(
              "text-[0.875rem] leading-relaxed sm:col-span-2",
              state.status === "idle" ? "sr-only" : "border-l-2 pl-4",
              statusTone,
            )}
          >
            {state.message}
          </p>
        </form>
      </div>

      {/* Contact details: below the directory on desktop, after the form on phones. */}
      {aside ? (
        <div className="min-w-0 lg:col-span-5 lg:row-start-2 lg:pr-6">
          {aside}
        </div>
      ) : null}
    </div>
  );
}

const labelClass =
  "text-[0.6875rem] font-medium tracking-[0.14em] text-fg uppercase";

const inputClass =
  "mt-2 block w-full rounded-xs border border-line bg-porcelain/70 px-4 py-2.5 text-body text-fg transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-fg-muted/70 hover:border-line-strong focus:border-gold-deep focus:bg-white focus:shadow-[0_0_0_3px_rgb(161_138_80/0.18)] focus:outline-none aria-invalid:border-error";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-[0.8125rem] text-error">
      {message}
    </p>
  ) : null;
}
