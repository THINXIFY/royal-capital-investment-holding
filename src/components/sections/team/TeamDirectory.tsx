import { Mail } from "lucide-react";
import Image from "next/image";

import { initialsOf, publishedTeam, type PublishedMember } from "@/data/team";

function Portrait({ member }: { member: PublishedMember }) {
  const initials = initialsOf(member.name);
  return (
    <div className="relative isolate grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-navy sm:h-28 sm:w-full">
      {member.portrait ? (
        <Image
          src={member.portrait.src}
          alt={member.portrait.alt}
          fill
          sizes="(min-width: 1440px) 268px, (min-width: 1152px) 23vw, (min-width: 640px) 45vw, 56px"
          className="object-cover object-[center_30%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover/card:scale-105"
        />
      ) : (
        <div
          aria-hidden="true"
          className="grid size-full place-items-center bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--color-gold)_22%,transparent),transparent_70%)]"
        >
          <span className="grid size-10 place-items-center rounded-full border border-gold/50 font-serif text-xl leading-none text-white sm:size-16 sm:text-[1.75rem] motion-safe:transition-colors group-hover/card:border-gold">
            <span>
              {initials.slice(0, 1)}
              <em className="text-gold">{initials.slice(1)}</em>
            </span>
          </span>
        </div>
      )}
    </div>
  );
}

function MemberCard({ member }: { member: PublishedMember }) {
  return (
    <article className="group/card flex h-full flex-col rounded-xl border border-line bg-white shadow-[0_14px_36px_-28px_rgb(9_27_51/0.4)] hover:border-gold/60 focus-within:border-gold motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300 hover:shadow-[0_18px_40px_-24px_rgb(9_27_51/0.42)]">
      <div className="flex-1 p-4 sm:p-5">
        <header className="flex min-w-0 items-center gap-3 sm:flex-col sm:items-stretch sm:gap-4">
          <Portrait member={member} />
          <div className="min-w-0">
            <h4 className="font-serif text-[1.25rem] leading-tight text-fg sm:text-[1.375rem]">
              {member.name}
            </h4>
            <p className="mt-1 text-sm leading-snug font-semibold text-gold-deep">
              {member.position}
            </p>
          </div>
        </header>
        <p className="mt-3.5 text-[0.9375rem] leading-relaxed text-fg-muted">
          {member.bio}
        </p>
      </div>
      {member.email ? (
        <a
          href={`mailto:${member.email}`}
          className="flex min-h-15 min-w-0 items-center gap-2.5 rounded-b-xl border-t border-line bg-pearl px-4 py-2.5 text-sm leading-snug text-navy underline decoration-gold/45 underline-offset-4 hover:bg-porcelain hover:decoration-gold-deep focus-visible:bg-porcelain focus-visible:-outline-offset-2 motion-safe:transition-colors sm:px-5 min-[72rem]:min-h-20"
        >
          <Mail aria-hidden="true" className="size-4 shrink-0 text-gold-deep" />
          <span className="min-w-0 [overflow-wrap:anywhere]">
            <span className="sr-only">Email {member.name}: </span>
            {member.email}
          </span>
        </a>
      ) : null}
    </article>
  );
}

/** Anchor links to each department; shown only when there is more than one. */
function DepartmentNav() {
  if (publishedTeam.length < 2) return null;
  return (
    <nav aria-label="Departments" className="mt-6" data-fx="reveal">
      <ul className="flex flex-wrap gap-2.5">
        {publishedTeam.map((d) => (
          <li key={d.id}>
            <a
              href={`#team-${d.id}`}
              className="inline-flex rounded-full px-4 py-2 text-[0.8125rem] font-medium text-navy ring-1 ring-line transition-colors hover:bg-white hover:ring-gold/60 focus-visible:ring-gold"
            >
              {d.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * TM-02 team directory: confirmed people grouped by department, all visible
 * at once (no tabs or filters). Grid: 4 / 2 / 1 columns with equal-height
 * cards. Server-rendered; motion comes from SectionFx (staggered reveal).
 */
export function TeamDirectory() {
  return (
    <>
      <DepartmentNav />
      <div className="mt-9 space-y-14 md:space-y-16">
        {publishedTeam.map((d) => (
          <section
            key={d.id}
            id={`team-${d.id}`}
            aria-labelledby={`team-${d.id}-title`}
            className="scroll-mt-6"
          >
            <div data-fx="reveal" className="flex items-center gap-5">
              <h3
                id={`team-${d.id}-title`}
                className="min-w-0 text-micro tracking-micro font-medium text-[#6f5a2c] uppercase"
              >
                {d.label}
              </h3>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>
            <ul
              data-fx="stagger"
              className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-5 min-[72rem]:grid-cols-4"
            >
              {d.members.map((m) => (
                <li key={m.slug} className="min-w-0">
                  <MemberCard member={m} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
