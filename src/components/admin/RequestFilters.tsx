"use client";

import { Search } from "lucide-react";
import Form from "next/form";

import type { RequestFilters as Filters } from "@/lib/admin/request-log";

import { adminInput } from "./styles";

type Options = Readonly<Record<string, string>>;

/** Search and filters live in the URL; the selects apply at once. */
export function RequestFilters({
  filters,
  statuses,
  periods,
}: {
  filters: Filters;
  statuses: Options;
  periods: Options;
}) {
  const select = (name: "status" | "period", label: string, o: Options) => (
    <select
      name={name}
      aria-label={label}
      defaultValue={filters[name]}
      onChange={(e) => e.currentTarget.form?.requestSubmit()}
      className={`${adminInput} h-11 cursor-pointer px-3 text-[0.875rem]`}
    >
      {Object.entries(o).map(([value, text]) => (
        <option key={value} value={value}>
          {text}
        </option>
      ))}
    </select>
  );
  return (
    <Form
      action="/admin"
      scroll={false}
      role="search"
      className="grid grid-cols-2 gap-3 sm:flex"
    >
      <div className="relative col-span-2 sm:w-72">
        <input
          name="search"
          type="search"
          aria-label="Search by email address"
          placeholder="Search email address"
          defaultValue={filters.search}
          className={`${adminInput} h-11 w-full pr-11 pl-4 text-[0.875rem] placeholder:text-fg-muted`}
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute inset-y-0 right-0 grid w-11 cursor-pointer place-items-center text-accent hover:text-fg"
        >
          <Search aria-hidden="true" strokeWidth={1.5} className="size-4" />
        </button>
      </div>
      {select("status", "Status", statuses)}
      {select("period", "Period", periods)}
    </Form>
  );
}
