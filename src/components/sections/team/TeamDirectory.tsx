import { ArrowUpRight, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { routes } from "@/config/navigation";

import {
  initialsOf,
  publishedDepartments,
  publishedMembers,
  teamIntro,
  type PublishedMember,
} from "@/data/team";

/**
 * Portrait panel. Until an authorised photograph is supplied, it shows an
 * engraved monogram on midnight navy: a fine guilloché ring pattern, a gold
 * halo and the initials set in the display serif.
 */
function Portrait({ member }: { member: PublishedMember }) {
  const initials = initialsOf(member.name);
  return (
    <div className="relative isolate aspect-[5/4] overflow-hidden rounded-t-[0.875rem] bg-navy">
      {member.portrait ? (
        <Image
          src={member.portrait.src}
          alt={member.portrait.alt}
          fill
          sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"
          className="object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover/card:scale-[1.04]"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0">
          {/* Concentric rings, like an engraved banknote rosette */}
          <div className="absolute inset-0 bg-[repeating-radial-gradient(circle_at_50%_55%,transparent_0,transparent_11px,rgb(255_255_255/0.045)_12px,transparent_13px)]" />
          {/* Gold halo that warms on hover */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,color-mix(in_oklab,var(--color-gold)_26%,transparent),transparent_58%)] opacity-70 motion-safe:transition-opacity motion-safe:duration-500 group-hover/card:opacity-100" />
          {/* Fade into the card at the bottom */}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy to-transparent" />
          <div className="absolute inset-0 grid place-items-center pt-[6%]">
            <span className="grid size-[5.5rem] place-items-center rounded-full border border-gold/45 bg-navy/60 shadow-[0_0_0_6px_rgb(255_255_255/0.03),0_0_0_7px_color-mix(in_oklab,var(--color-gold)_20%,transparent)] backdrop-blur-[2px] motion-safe:transition-[border-color,transform] motion-safe:duration-500 group-hover/card:scale-105 group-hover/card:border-gold">
              <span className="font-serif text-[2.125rem] leading-none tracking-wide text-white">
                {initials.slice(0, 1)}
                <em className="text-gold">{initials.slice(1)}</em>
              </span>
            </span>
          </div>
        </div>
      )}
      <p className="absolute top-3.5 left-4 z-10 rounded-full bg-navy/70 px-2.5 py-1 text-[0.6875rem] font-medium tracking-[0.14em] text-gold uppercase ring-1 ring-gold/30 backdrop-blur-sm">
        {member.department}
      </p>
      {/* Gold rule that draws across on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left scale-x-0 bg-gold motion-safe:transition-transform motion-safe:duration-500 group-hover/card:scale-x-100 group-focus-within/card:scale-x-100"
      />
    </div>
  );
}

function MemberCard({ member }: { member: PublishedMember }) {
  return (
    <article className="group/card flex h-full flex-col rounded-[0.875rem] bg-white shadow-[0_1px_0_rgb(9_27_51/0.04),0_18px_40px_-30px_rgb(9_27_51/0.45)] ring-1 ring-line motion-safe:transition-[box-shadow,transform] motion-safe:duration-500 hover:shadow-[0_1px_0_rgb(9_27_51/0.04),0_28px_50px_-28px_rgb(9_27_51/0.5)] focus-within:ring-gold motion-safe:hover:-translate-y-1">
      <Portrait member={member} />
      <div className="flex flex-1 flex-col px-5 pt-5 pb-4">
        <h3 className="font-serif text-[1.375rem] leading-tight text-fg">
          {member.name}
        </h3>
        <p className="mt-1.5 text-sm leading-snug font-semibold text-gold-deep">
          {member.position}
        </p>
        <span aria-hidden="true" className="mt-4 h-px w-10 bg-gold/60" />
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-muted">
          {member.bio}
        </p>
      </div>
      {member.email ? (
        <a
          href={`mailto:${member.email}`}
          className="group/mail mx-5 mb-5 flex min-w-0 items-center gap-3 rounded-lg bg-pearl px-3.5 py-3 text-sm leading-snug text-navy ring-1 ring-line hover:bg-navy hover:text-white hover:ring-navy focus-visible:bg-navy focus-visible:text-white motion-safe:transition-colors motion-safe:duration-300"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-gold/40 motion-safe:transition-colors group-hover/mail:bg-gold group-hover/mail:ring-gold">
            <Mail
              aria-hidden="true"
              className="size-3.5 text-gold-deep group-hover/mail:text-navy"
            />
          </span>
          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            <span className="sr-only">Email {member.name}: </span>
            {member.email}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 shrink-0 text-gold-deep opacity-60 group-hover/mail:text-gold group-hover/mail:opacity-100"
          />
        </a>
      ) : null}
    </article>
  );
}

/**
 * TM-02 team directory: every confirmed person in a single grid (leadership
 * first), each card labelled with its department. 3 / 2 / 1 columns with
 * equal-height cards. Server-rendered; motion comes from SectionFx.
 */
export function TeamDirectory() {
  return (
    <>
      <div
        data-fx="reveal"
        className="mt-8 grid gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:items-start lg:gap-(--grid-gap)"
      >
        <div className="lg:col-span-7">
          <p className="max-w-[38rem] text-body-lg text-fg-muted">
            {teamIntro.text}
          </p>
          <ul
            aria-label="Our disciplines"
            className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            {publishedDepartments.map((label, i) => (
              <li
                key={label}
                className="flex items-center gap-4 text-[0.75rem] font-medium tracking-[0.14em] text-[#6f5a2c] uppercase"
              >
                {i > 0 ? (
                  <span
                    aria-hidden="true"
                    className="size-1 rotate-45 bg-gold"
                  />
                ) : null}
                {label}
              </li>
            ))}
          </ul>
        </div>
        <Link
          href={routes.contact}
          className="group/enq flex items-start gap-4 rounded-xl bg-navy p-5 text-white ring-1 ring-navy hover:ring-gold focus-visible:ring-gold motion-safe:transition-shadow sm:p-6 lg:col-span-5"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/50 text-gold motion-safe:transition-colors group-hover/enq:bg-gold group-hover/enq:text-navy">
            <Mail aria-hidden="true" className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-serif text-[1.375rem] leading-tight">
              {teamIntro.enquiriesLabel}
            </span>
            <span className="mt-1.5 block text-sm leading-relaxed text-white/75">
              {teamIntro.enquiriesText}
            </span>
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-gold motion-safe:transition-transform group-hover/enq:translate-x-0.5 group-hover/enq:-translate-y-0.5"
          />
        </Link>
      </div>
      <ul
        data-fx="stagger"
        className="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
      >
        {publishedMembers.map((m) => (
          <li key={m.slug} className="min-w-0">
            <MemberCard member={m} />
          </li>
        ))}
      </ul>
    </>
  );
}
