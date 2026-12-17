import Image from "next/image";

import { initialsOf, publishedTeam, type PublishedMember } from "@/data/team";

/**
 * Portrait frame: the authorised photograph once supplied, otherwise a
 * porcelain panel with Playfair initials (gold italic second initial).
 * Same 4:3 frame either way, so cards keep equal proportions. On hover the
 * contents settle in slightly (zoom) and the hairline turns gold.
 */
function Portrait({ member }: { member: PublishedMember }) {
  const initials = initialsOf(member.name);
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-[radial-gradient(120%_100%_at_30%_20%,#ffffff_0%,#eef1f6_70%,#e2e7ee_100%)]">
      <div className="absolute inset-0 transition-transform duration-700 ease-(--ease-editorial) group-hover/card:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100">
        {member.portrait ? (
          <Image
            src={member.portrait.src}
            alt={member.portrait.alt}
            fill
            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover object-top"
          />
        ) : (
          <div aria-hidden="true" className="grid size-full place-items-center">
            <span className="grid size-24 place-items-center rounded-full bg-white ring-1 ring-gold/40 shadow-[0_10px_24px_-14px_rgb(9_27_51/0.45)] transition-shadow duration-500 group-hover/card:ring-gold">
              <span className="font-serif text-[2rem] leading-none text-navy">
                {initials.slice(0, 1)}
                <em className="text-gold">{initials.slice(1)}</em>
              </span>
            </span>
          </div>
        )}
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-line transition-colors duration-500 group-hover/card:bg-gold/60"
      />
    </div>
  );
}

function MemberCard({ member }: { member: PublishedMember }) {
  return (
    <article className="group/card relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_0_rgb(9_27_51/0.06),0_14px_34px_-26px_rgb(9_27_51/0.35)] ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-(--ease-editorial) hover:-translate-y-1 hover:shadow-[0_1px_0_rgb(9_27_51/0.06),0_28px_56px_-30px_rgb(9_27_51/0.5)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Portrait member={member} />
      <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
        <h4 className="font-serif text-[1.3125rem] leading-tight text-fg">
          {member.name}
        </h4>
        <p className="mt-1.5 text-[0.75rem] leading-snug font-medium tracking-[0.08em] text-[#6f5a2c] uppercase">
          {member.position}
        </p>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-muted">
          {member.bio}
        </p>
        <div className="mt-auto pt-5">
          <span
            aria-hidden="true"
            className="block h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full motion-reduce:transition-none"
          />
          {member.email ? (
            <a
              href={`mailto:${member.email}`}
              className="mt-4 block text-[0.875rem] leading-snug text-navy underline decoration-gold/40 underline-offset-4 [overflow-wrap:anywhere] transition-colors hover:decoration-gold focus-visible:decoration-gold"
            >
              <span className="sr-only">Email {member.name}: </span>
              {member.email}
            </a>
          ) : null}
        </div>
      </div>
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
              className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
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
