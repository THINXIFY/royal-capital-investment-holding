"use client";

import { Check, Lock, Mail, TriangleAlert } from "lucide-react";
import { AnimatePresence, m } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

export type SealState = "idle" | "code" | "sent" | "failed";

/** Poses of the three sheets (back to front) for each state. */
const sheets: Record<
  SealState,
  ReadonlyArray<{ x: number; y: number; rotate: number }>
> = {
  idle: [
    { x: 22, y: -12, rotate: 7 },
    { x: 8, y: -5, rotate: 2 },
    { x: -8, y: 4, rotate: -3 },
  ],
  code: [
    { x: 8, y: -9, rotate: 0 },
    { x: 4, y: -4, rotate: 0 },
    { x: 0, y: 1, rotate: 0 },
  ],
  sent: [
    { x: 46, y: -14, rotate: 14 },
    { x: 0, y: -22, rotate: 0 },
    { x: -46, y: -12, rotate: -14 },
  ],
  failed: [
    { x: 10, y: -8, rotate: 3 },
    { x: 4, y: -4, rotate: 1 },
    { x: -2, y: 2, rotate: -1 },
  ],
};

const icons = { idle: Mail, code: Lock, sent: Check, failed: TriangleAlert };

/**
 * Decorative illustration: three confidential sheets under a gold seal. The
 * sheets align for the code step, the ring closes as the digits are entered
 * (`progress`), and the sheets fan out once the documents were sent.
 */
export function SealedDocuments({
  state,
  progress,
}: {
  state: SealState;
  progress: number;
}) {
  const Icon = icons[state];
  return (
    <div aria-hidden="true" className="relative mx-auto h-50 w-60">
      <span className="absolute inset-x-2 bottom-0 h-10 rounded-[50%] bg-black/45 blur-xl" />
      {sheets[state].map((pose, i) => (
        <m.div
          key={i}
          className="absolute top-7 left-1/2 -ml-15 h-38 w-30 origin-bottom border border-silver bg-white p-3.5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)]"
          initial={{ opacity: 0, y: 40, rotate: 0 }}
          animate={{ opacity: 1, ...pose }}
          transition={{ duration: 0.8, ease, delay: i * 0.06 }}
        >
          <span className="block h-px w-6 bg-gold" />
          <span className="mt-2.5 block h-1 w-16 bg-navy/80" />
          {[100, 92, 96, 60].map((w) => (
            <span
              key={w}
              className="mt-2 block h-px bg-slate/35"
              style={{ width: `${w}%` }}
            />
          ))}
        </m.div>
      ))}

      <m.div
        className="absolute bottom-0 left-1/2 -ml-9 grid size-18 place-items-center rounded-full bg-obsidian text-gold shadow-[0_12px_28px_-8px_rgb(0_0_0/0.8)]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease, delay: 0.3 }}
      >
        <svg
          viewBox="0 0 72 72"
          fill="none"
          className="absolute inset-0 -rotate-90"
        >
          <circle
            cx="36"
            cy="36"
            r="30"
            strokeWidth="1"
            className="stroke-gold/30"
          />
          <m.circle
            cx="36"
            cy="36"
            r="30"
            strokeWidth="2.5"
            className="stroke-gold"
            initial={false}
            animate={{ pathLength: progress, opacity: progress > 0 ? 1 : 0 }}
            transition={{ duration: 0.5, ease }}
          />
        </svg>
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={state}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25 }}
          >
            <Icon strokeWidth={1.5} className="size-6" />
          </m.span>
        </AnimatePresence>
        {state === "sent" ? (
          <m.span
            className="absolute inset-0 rounded-full border border-gold"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 1.9 }}
            transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
          />
        ) : null}
      </m.div>
    </div>
  );
}
