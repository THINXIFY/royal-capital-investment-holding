"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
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
import { enquiryImage } from "@/data/images";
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

const enquirySteps = [
  "Select the category that best matches your enquiry.",
  "Add a clear subject and the relevant context.",
  "Leave the details we should use to reply.",
] as const;

const isCategory = (v: string | null | undefined): v is EnquiryCategory =>
  enquiryCategories.some((c) => c.value === v);

/**
 * HP-12 interactive core: one joined card. A navy category directory (left)
 * and the enquiry form (right) share one category state. Field values live in one controlled
 * record, so switching category never clears what was typed.
 */
export function EnquiryPanel({
  aside,
  deliveryAvailable,
  privacyHref,
}: {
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

  // React resets the form after an action; keep the chosen category in the DOM select.
  useEffect(() => {
    const select = formRef.current?.elements.namedItem("category");
    if (select instanceof HTMLSelectElement && select.value !== category)
      select.value = category;
  }, [state, category]);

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
    } = {},
  ) => {
    const id = `${uid}-${name}`;
    const error = errors[name];
    return (
      <div className={cn("group/field", opts.wide && "sm:col-span-2")}>
        <label
          htmlFor={id}
          className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase"
        >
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
    <div
      data-fx="reveal"
      className="grid overflow-hidden border border-line bg-white shadow-[0_40px_80px_-48px_rgb(9_27_51/0.35)] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]"
    >
      {/* Left: navy category directory (shares state with the form). */}
      <div
        data-tone="navy"
        className="relative min-w-0 overflow-hidden bg-navy px-6 pt-10 pb-9 sm:px-10 lg:px-11 lg:pt-12 lg:pb-11"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_0%_100%,rgb(154_123_68/0.14),transparent_70%)]"
        />
        <div className="relative flex h-full flex-col">
          <p
            id={`${uid}-cats`}
            className="text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase"
          >
            Enquiry categories
          </p>
          <p className="mt-3 max-w-[22rem] text-small text-fg-muted">
            Choose the subject that best describes your enquiry; the form adapts
            to it.
          </p>
          <ul
            aria-labelledby={`${uid}-cats`}
            className="mt-8 border-t border-line"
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
                      "group/cat relative flex min-h-13 w-full items-center gap-5 py-3.5 pr-3 text-left transition-colors duration-300",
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
          <div className="mt-auto pt-10">
            {/* Small architectural inset (decorative). */}
            <div
              aria-hidden="true"
              className="relative mb-9 hidden aspect-[16/10] overflow-hidden lg:block"
              style={{
                clipPath:
                  "polygon(0 0, 88% 0, 88% 22%, 100% 22%, 100% 100%, 0 100%)",
              }}
            >
              <Image
                src={enquiryImage.src}
                alt=""
                fill
                sizes="22rem"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-navy/25" />
            </div>
            <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase">
              How to enquire
            </p>
            <ol className="mt-5 grid gap-4">
              {enquirySteps.map((step, i) => (
                <li key={step} className="flex gap-4 text-small text-fg-muted">
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/50 font-serif text-[0.75rem] text-accent italic"
                  >
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
            {aside}
          </div>
        </div>
      </div>

      {/* Right: form */}
      <div className="relative min-w-0 px-6 pt-10 pb-9 sm:px-10 lg:px-14 lg:pt-12 lg:pb-12">
        <div
          key={category}
          className="motion-safe:animate-[panel-in_0.5s_var(--ease-editorial)_both]"
        >
          <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-accent uppercase">
            {active.label}
          </p>
          <h3 aria-live="polite" className="mt-3 font-serif text-h3 text-fg">
            {active.heading}
          </h3>
          <p className="mt-3 max-w-[34rem] text-body text-fg-muted">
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
          className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2"
        >
          {field("name", "Full name", { autoComplete: "name" })}
          {field("company", "Company / organisation", {
            optional: true,
            autoComplete: "organization",
          })}
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("telephone", "Telephone", {
            type: "tel",
            optional: true,
            autoComplete: "tel",
          })}
          {field("country", "Country / region", {
            optional: true,
            autoComplete: "country-name",
          })}

          <div>
            <label
              htmlFor={`${uid}-category`}
              className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase"
            >
              Enquiry category
            </label>
            <select
              id={`${uid}-category`}
              name="category"
              value={category}
              onChange={(e) =>
                isCategory(e.target.value) && setCategory(e.target.value)
              }
              className={cn(
                inputClass,
                "cursor-pointer appearance-none bg-[length:10px] bg-[right_2px_center] bg-no-repeat pr-6",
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

          {field("subject", "Subject", { wide: true, optional: true })}

          <div className="sm:col-span-2">
            <label
              htmlFor={`${uid}-message`}
              className="text-[0.6875rem] font-medium tracking-[0.16em] text-fg-muted uppercase"
            >
              Message
            </label>
            <textarea
              id={`${uid}-message`}
              name="message"
              required
              rows={5}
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

          <div className="flex flex-col gap-5 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            {deliveryAvailable ? (
              <p className="text-[0.75rem] leading-relaxed text-fg-muted">
                All fields are required unless marked optional.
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
              className="group/btn inline-flex min-h-14 shrink-0 items-center justify-center gap-3 rounded-xs border border-navy bg-navy px-9 text-[0.75rem] font-medium tracking-button text-white uppercase transition-colors duration-300 hover:bg-obsidian disabled:cursor-not-allowed disabled:border-silver disabled:bg-silver disabled:text-slate-deep"
            >
              {pending ? "Sending…" : "Submit enquiry"}
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.25}
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </button>
          </div>

          <p className="text-[0.75rem] leading-relaxed text-fg-muted sm:col-span-2">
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
    </div>
  );
}

const inputClass =
  "mt-1.5 block w-full rounded-none border-0 border-b border-line-strong bg-transparent px-0 py-2.5 text-body text-fg transition-[border-color,box-shadow] duration-300 placeholder:text-fg-muted focus:border-gold-deep focus:shadow-[0_1px_0_0_var(--color-gold-deep)] focus:outline-none aria-invalid:shadow-[0_1px_0_0_var(--color-error)]";

const chevron =
  "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%237a6638' stroke-width='1.2'/%3E%3C/svg%3E\")]";

function FieldError({ id, message }: { id: string; message?: string }) {
  return message ? (
    <p id={id} className="mt-2 text-[0.8125rem] text-error">
      {message}
    </p>
  ) : null;
}
