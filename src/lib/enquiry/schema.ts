import { z } from "zod";

import { enquiryCategories } from "@/data/home";

/**
 * Corporate enquiry schema: shared by the client form (instant feedback) and
 * the server action (authoritative). Keep messages short; they render inline.
 */
const categoryValues = enquiryCategories.map((c) => c.value) as [
  (typeof enquiryCategories)[number]["value"],
  ...(typeof enquiryCategories)[number]["value"][],
];

const optional = (max: number, message: string) =>
  z
    .string()
    .trim()
    .max(max, message)
    .transform((v) => (v === "" ? undefined : v))
    .optional();

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Please shorten your name."),
  company: optional(160, "Please shorten the organisation name."),
  email: z
    .string()
    .trim()
    .max(254, "Please shorten the email address.")
    .pipe(z.email("Please enter a valid email address.")),
  telephone: optional(40, "Please shorten the telephone number.").refine(
    (v) => v === undefined || /^[+()\d\s.-]{6,}$/.test(v),
    "Please use digits, spaces and + ( ) - only.",
  ),
  country: optional(80, "Please shorten the country or region."),
  category: z.enum(categoryValues, "Please choose an enquiry category."),
  /** Optional: the /contact form omits it; delivery falls back to the category. */
  subject: z
    .string()
    .trim()
    .max(160, "Please shorten the subject.")
    .refine(
      (v) => v === "" || v.length >= 3,
      "Please add a slightly longer subject.",
    )
    .transform((v) => (v === "" ? undefined : v))
    .optional(),
  message: z
    .string()
    .trim()
    .min(20, "Please share a little more detail (at least 20 characters).")
    .max(4000, "Please keep the message under 4,000 characters."),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
export type FieldErrors = Partial<Record<EnquiryField, string>>;

export const enquiryFields: readonly EnquiryField[] = [
  "name",
  "company",
  "email",
  "telephone",
  "country",
  "category",
  "subject",
  "message",
];

/** First message per field, in display order. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as EnquiryField | undefined;
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

/** Links elsewhere on the page preselect a category: <a href="/#contact" data-enquiry="partnerships">. */
export const ENQUIRY_ATTR = "data-enquiry";

/* Spam protection fields (not part of the enquiry). */
export const HONEYPOT_FIELD = "website";
export const STARTED_FIELD = "started";
/** Submissions faster than this after the form became interactive are treated as automated. */
export const MIN_FILL_MS = 3000;

export type EnquiryStatus =
  | "idle"
  | "invalid"
  | "unavailable"
  | "rate-limited"
  | "rejected"
  | "error"
  | "success";

export interface EnquiryState {
  status: EnquiryStatus;
  message?: string;
  errors?: FieldErrors;
}

export const initialEnquiryState: EnquiryState = { status: "idle" };
