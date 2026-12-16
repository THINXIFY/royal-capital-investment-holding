"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useId, useRef, useState } from "react";

import { submitEnquiry } from "@/app/actions/enquiry";
import { company } from "@/config/company";
import { contactForm } from "@/data/contact";
import { enquiryCategories, type EnquiryCategory } from "@/data/home";
import {
  ENQUIRY_ATTR,
  enquirySchema,
  HONEYPOT_FIELD,
  initialEnquiryState,
  STARTED_FIELD,
  toFieldErrors,
  type EnquiryField,
  type FieldErrors,
} from "@/lib/enquiry/schema";
import { cn } from "@/lib/cn";

type FieldName = "name" | "email" | "telephone" | "company" | "message";
type Values = Record<FieldName, string>;

const emptyValues: Values = {
  name: "",
  email: "",
  telephone: "",
  company: "",
  message: "",
};
/** Display / focus order for the first error. */
const order: readonly EnquiryField[] = [
  "name",
  "email",
  "telephone",
  "company",
  "category",
  "message",
];

const isCategory = (v: string | null | undefined): v is EnquiryCategory =>
  enquiryCategories.some((c) => c.value === v);

const labelClass = "text-[0.8125rem] font-medium text-fg";
const inputClass =
  "mt-2 block h-13 w-full rounded-xs border border-line-strong bg-white px-4 text-body text-fg transition-[border-color,box-shadow] duration-300 placeholder:text-fg-muted/70 focus:border-gold-deep focus:shadow-[0_0_0_3px_rgb(161_138_80/0.22)] focus:outline-none aria-invalid:border-error";
const chevron =
  "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%237a6638' stroke-width='1.2'/%3E%3C/svg%3E\")]";

/**
 * CT-02 form. Reuses the enquiry Server Action (spam checks, rate limit,
 * schema validation, delivery adapter) and schema. Values live in one
 * controlled record, so changing category or a server error never clears
 * them. `?enquiry=<category>` preselects a category; General is the default.
 * When delivery is not configured the form says so and cannot be sent:
 * success is only ever shown after a confirmed delivery.
 */
export function ContactForm({
  deliveryAvailable,
  privacyHref,
}: {
  deliveryAvailable: boolean;
  privacyHref?: string;
}) {
  const [category, setCategory] = useState<EnquiryCategory>("general");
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

  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
  }, [state]);

  // Category preselection from links elsewhere on the site: /contact?enquiry=partnerships.
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("enquiry");
    if (!isCategory(value)) return;
    const frame = requestAnimationFrame(() => setCategory(value));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Same-page links carrying data-enquiry also preselect.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const value = (e.target as Element | null)
        ?.closest?.(`[${ENQUIRY_ATTR}]`)
        ?.getAttribute(ENQUIRY_ATTR);
      if (isCategory(value)) setCategory(value);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  const [handled, setHandled] = useState(state);
  if (handled !== state) {
    setHandled(state);
    if (state.errors) setErrors(state.errors);
    if (state.status === "success") setValues(emptyValues);
  }
  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  // React resets the form after an action; keep the chosen category in the DOM select.
  useEffect(() => {
    const select = formRef.current?.elements.namedItem("category");
    if (select instanceof HTMLSelectElement && select.value !== category)
      select.value = category;
  }, [state, category]);

  const validate = (field: EnquiryField, next: Values = values) => {
    const result = enquirySchema.safeParse({ ...next, category });
    const message = result.success
      ? undefined
      : toFieldErrors(result.error)[field];
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const update = (field: FieldName, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (errors[field]) validate(field, next);
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const result = enquirySchema.safeParse({ ...values, category });
    if (!result.success) {
      e.preventDefault();
      const next = toFieldErrors(result.error);
      setErrors(next);
      const first = order.find((f) => next[f]);
      if (first)
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus();
    }
  };

  const input = (
    name: Exclude<FieldName, "message">,
    label: string,
    opts: {
      type?: string;
      optional?: boolean;
      autoComplete?: string;
      inputMode?: "email" | "tel";
    } = {},
  ) => {
    const id = `${uid}-${name}`;
    const error = errors[name];
    return (
      <div>
        <label htmlFor={id} className={labelClass}>
          {label}
          {opts.optional ? (
            <span className="ml-1 font-normal text-fg-muted">(optional)</span>
          ) : (
            <span aria-hidden="true" className="ml-0.5 text-accent">
              *
            </span>
          )}
        </label>
        <input
          id={id}
          name={name}
          type={opts.type ?? "text"}
          inputMode={opts.inputMode}
          autoComplete={opts.autoComplete}
          required={!opts.optional}
          value={values[name]}
          onChange={(e) => update(name, e.target.value)}
          onBlur={() => (values[name] || error ? validate(name) : undefined)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass}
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
    <div className="border border-line bg-white px-6 py-9 shadow-[0_40px_80px_-48px_rgb(9_27_51/0.3)] sm:px-10 lg:px-12 lg:py-11">
      <h2
        id={`${uid}-title`}
        className="font-serif text-[clamp(1.75rem,1.4rem+1.2vw,2.375rem)] leading-tight text-fg"
      >
        {contactForm.title}
      </h2>
      <p className="mt-2 text-body text-fg-muted">{contactForm.description}</p>

      <form
        ref={formRef}
        action={formAction}
        onSubmit={onSubmit}
        noValidate
        aria-labelledby={`${uid}-title`}
        aria-describedby={deliveryAvailable ? undefined : `${uid}-unavailable`}
        className="mt-8 grid gap-x-6 gap-y-6 sm:grid-cols-2"
      >
        {input("name", "Full name", { autoComplete: "name" })}
        {input("email", "Email address", {
          type: "email",
          autoComplete: "email",
          inputMode: "email",
        })}
        {input("telephone", "Phone number", {
          type: "tel",
          optional: true,
          autoComplete: "tel",
          inputMode: "tel",
        })}
        {input("company", "Company name", {
          optional: true,
          autoComplete: "organization",
        })}

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-category`} className={labelClass}>
            Enquiry category
            <span aria-hidden="true" className="ml-0.5 text-accent">
              *
            </span>
          </label>
          <select
            id={`${uid}-category`}
            name="category"
            required
            value={category}
            onChange={(e) =>
              isCategory(e.target.value) && setCategory(e.target.value)
            }
            className={cn(
              inputClass,
              "cursor-pointer appearance-none bg-[length:11px] bg-[right_1rem_center] bg-no-repeat pr-10",
              chevron,
            )}
          >
            {enquiryCategories.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-message`} className={labelClass}>
            Your message
            <span aria-hidden="true" className="ml-0.5 text-accent">
              *
            </span>
          </label>
          <textarea
            id={`${uid}-message`}
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            onBlur={() =>
              values.message || errors.message ? validate("message") : undefined
            }
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={
              errors.message ? `${uid}-message-error` : `${uid}-message-hint`
            }
            className={cn(
              inputClass,
              "h-auto min-h-36 resize-y py-3 leading-relaxed",
            )}
          />
          {errors.message ? (
            <FieldError id={`${uid}-message-error`} message={errors.message} />
          ) : (
            <p
              id={`${uid}-message-hint`}
              className="mt-2 text-[0.8125rem] text-fg-muted"
            >
              At least 20 characters.
            </p>
          )}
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

        <p className="text-[0.8125rem] leading-relaxed text-fg-muted sm:col-span-2">
          {contactForm.privacy}{" "}
          {privacyHref ? (
            <Link
              href={privacyHref}
              className="text-fg underline underline-offset-4 hover:text-accent"
            >
              Read our privacy policy
            </Link>
          ) : null}
        </p>

        {!deliveryAvailable ? (
          <p
            id={`${uid}-unavailable`}
            className="border-l-2 border-gold pl-4 text-[0.875rem] leading-relaxed text-fg sm:col-span-2"
          >
            Online messages are currently unavailable, so nothing entered here
            is sent. Please{" "}
            {company.contact.email ? (
              <a
                href={`mailto:${company.contact.email}`}
                className="underline underline-offset-4 hover:text-accent"
              >
                email us
              </a>
            ) : (
              "write to us"
            )}{" "}
            instead.
          </p>
        ) : null}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={!deliveryAvailable || pending}
            className="group/btn inline-flex min-h-13 w-full items-center justify-center gap-3 rounded-xs border border-gold bg-gold px-9 text-[0.8125rem] font-semibold tracking-[0.04em] text-obsidian uppercase transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white disabled:cursor-not-allowed disabled:border-silver disabled:bg-silver disabled:text-slate-deep sm:w-auto"
          >
            {pending ? "Sending…" : contactForm.submit}
            <ArrowRight
              aria-hidden="true"
              strokeWidth={1.5}
              className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </button>
        </div>

        <p
          ref={statusRef}
          tabIndex={-1}
          role={state.status === "idle" ? undefined : "status"}
          className={cn(
            "text-[0.9375rem] leading-relaxed sm:col-span-2",
            state.status === "idle" ? "sr-only" : "border-l-2 pl-4",
            statusTone,
          )}
        >
          {state.message}
        </p>
      </form>
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-[0.8125rem] text-error">
      {message}
    </p>
  ) : null;
}
