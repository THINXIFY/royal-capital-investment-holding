import Image from "next/image";

import { initialsOf, teamMembers, type TeamMember } from "@/data/team";
import { cn } from "@/lib/cn";

/** With three columns, a single card left on the final row is centred. */
const centreLast = teamMembers.length % 3 === 1;

/**
 * Initials avatar (or the authorised portrait once supplied, same frame):
 * a porcelain circle with Playfair initials — gold italic second initial —
 * ringed in white and a fine gold hairline, overlapping the card header.
 */
function Avatar({ member }: { member: TeamMember }) {
  const initials = initialsOf(member.name);
  return (
    <div className="relative size-[5.5rem] shrink-0 rounded-full bg-white p-1 shadow-[0_10px_24px_-12px_rgb(9_27_51/0.5)]">
      <div className="relative grid size-full place-items-center overflow-hidden rounded-full bg-[radial-gradient(120%_100%_at_30%_20%,#ffffff_0%,#eef1f6_70%,#e2e7ee_100%)] ring-1 ring-gold/45 transition-shadow duration-500 group-hover/card:ring-gold">
        {member.portrait ? (
          <Image
            src={member.portrait.src}
            alt={member.portrait.alt}
            fill
            sizes="88px"
            className="object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="font-serif text-[1.875rem] leading-none text-navy"
          >
            {initials.slice(0, 1)}
            <em className="text-gold">{initials.slice(1)}</em>
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * TM-02 team directory: confirmed people in one grid with a single,
 * modern card design (3 / 2 / 1 columns, equal heights). Each card: a navy
 * header band with fine architectural lines and the member number, an
 * overlapping initials avatar, name, title pill and registered facts.
 * Hover: the card lifts, the shadow deepens and a gold line draws across.
 * No modal, nothing that depends on JavaScript.
 */
export function TeamDirectory() {
  return (
    <ul
      data-fx="stagger"
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
    >
      {teamMembers.map((m, i) => (
        <li
          key={m.slug}
          className={cn(
            centreLast && i === teamMembers.length - 1 && "lg:col-start-2",
          )}
        >
          <article className="group/card relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_0_rgb(9_27_51/0.06),0_14px_34px_-26px_rgb(9_27_51/0.35)] ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-(--ease-editorial) hover:-translate-y-1 hover:shadow-[0_1px_0_rgb(9_27_51/0.06),0_28px_56px_-30px_rgb(9_27_51/0.5)]">
            {/* Header band. */}
            <div
              aria-hidden="true"
              className="relative h-24 overflow-hidden bg-[linear-gradient(120deg,#06070b_0%,#091b33_55%,#14294a_100%)]"
            >
              <span className="absolute inset-0 opacity-[0.14] [background-image:repeating-linear-gradient(90deg,#a18a50_0_1px,transparent_1px_56px)]" />
              <span className="absolute -top-16 -right-10 size-44 rounded-full border border-gold/30 transition-transform duration-700 ease-(--ease-editorial) group-hover/card:scale-110" />
              <span className="absolute top-4 right-5 font-serif text-[0.9375rem] text-gold italic tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="relative flex flex-1 flex-col px-6 pb-6 md:px-7 md:pb-7">
              <div className="-mt-11">
                <Avatar member={m} />
              </div>
              <h3 className="mt-4 font-serif text-[1.4375rem] leading-tight text-fg">
                {m.name}
              </h3>
              <p className="mt-2.5 self-start rounded-full bg-gold/10 px-3 py-1 text-[0.8125rem] leading-snug font-medium text-[#6f5a2c] ring-1 ring-gold/25">
                {m.title}
              </p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-fg-muted">
                {m.bio}
              </p>
              <span aria-hidden="true" className="mt-auto block pt-6">
                <span className="block h-px w-10 bg-gold transition-[width] duration-700 ease-(--ease-editorial) group-hover/card:w-full" />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
