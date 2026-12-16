"use client";

import { m } from "motion/react";
import { useState, type RefObject } from "react";

import { cn } from "@/lib/cn";
import { CODE_LENGTH } from "@/lib/documents/shared";

/**
 * Six-digit code. One real input (typing, deleting, pasting, one-time-code
 * autofill and screen readers all work natively) over six drawn boxes.
 */
export function CodeField({
  id,
  inputRef,
  value,
  onChange,
  disabled,
  invalid,
  describedBy,
}: {
  id: string;
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  invalid?: boolean;
  describedBy?: string;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <m.div
      className="relative"
      animate={{ x: invalid ? [0, -7, 6, -4, 3, 0] : 0 }}
      transition={{ duration: 0.4 }}
    >
      <input
        ref={inputRef}
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        spellCheck={false}
        value={value}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onChange={(e) =>
          onChange(e.target.value.replace(/\D/g, "").slice(0, CODE_LENGTH))
        }
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        // The boxes show the end of the code: keep the caret there too.
        onSelect={(e) => {
          const el = e.currentTarget;
          const end = el.value.length;
          if (el.selectionStart === el.selectionEnd && el.selectionEnd !== end)
            el.setSelectionRange(end, end);
        }}
        className="absolute inset-0 z-10 size-full cursor-text bg-transparent text-[1rem] text-transparent caret-transparent outline-none selection:bg-transparent selection:text-transparent focus-visible:outline-none disabled:cursor-wait"
      />
      <div aria-hidden="true" className="grid grid-cols-6 gap-1.5 sm:gap-2.5">
        {Array.from({ length: CODE_LENGTH }, (_, i) => {
          const digit = value[i];
          const active =
            focused &&
            !disabled &&
            i === Math.min(value.length, CODE_LENGTH - 1);
          return (
            <span
              key={i}
              className={cn(
                "relative grid h-14 place-items-center overflow-hidden rounded-xs border bg-white font-serif text-[1.625rem] leading-none text-fg lining-nums tabular-nums transition-[border-color,box-shadow,opacity] duration-300 sm:h-16 sm:text-[1.875rem]",
                active
                  ? "shadow-[0_0_0_3px_rgb(161_138_80/0.22)]"
                  : "shadow-none",
                invalid
                  ? "border-error"
                  : active
                    ? "border-gold-deep"
                    : digit
                      ? "border-gold"
                      : "border-line-strong",
                disabled && "opacity-60",
              )}
            >
              {digit ? (
                <m.span
                  key={digit}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  {digit}
                </m.span>
              ) : active ? (
                <span className="code-caret h-6 w-px bg-gold-deep" />
              ) : null}
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gold transition-transform duration-500 ease-(--ease-editorial)",
                  digit && !invalid ? "scale-x-100" : "scale-x-0",
                )}
              />
            </span>
          );
        })}
      </div>
    </m.div>
  );
}
