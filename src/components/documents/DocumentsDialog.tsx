"use client";

import { X } from "lucide-react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  m,
  MotionConfig,
} from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  getDocumentsAvailability,
  requestDocuments,
  resendCode,
  verifyCode,
} from "@/app/actions/documents";
import { lockScroll, unlockScroll } from "@/components/animation/scroll";
import { company } from "@/config/company";
import { cn } from "@/lib/cn";
import { CODE_LENGTH } from "@/lib/documents/shared";

import {
  CodeStep,
  EmailStep,
  FailedStep,
  SentStep,
  UnavailableStep,
} from "./DocumentsSteps";
import { SealedDocuments, type SealState } from "./SealedDocuments";

const ease = [0.22, 1, 0.36, 1] as const;
const TITLE_ID = "documents-dialog-title";

type View = "email" | "code" | "sent" | "failed" | "unavailable";

const steps = [
  { title: "Your email", text: "Tell us where to send the documents." },
  { title: "Your code", text: "Confirm your address with a six-digit code." },
  { title: "Your documents", text: "Receive them in your inbox." },
] as const;

/** Progress step and illustration for each view. */
const scenes: Record<View, { step: number; seal: SealState }> = {
  email: { step: 0, seal: "idle" },
  unavailable: { step: 0, seal: "idle" },
  code: { step: 1, seal: "code" },
  sent: { step: 2, seal: "sent" },
  failed: { step: 2, seal: "failed" },
};

const tryAgainIn = (minutes: number) =>
  `Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`;

/** A failed network call behaves like a server-side error. */
async function call<T extends { status: string }>(
  action: Promise<T>,
): Promise<T | { status: "error" }> {
  try {
    return await action;
  } catch {
    return { status: "error" };
  }
}

/**
 * Private documents dialog: email → code → documents. A native modal <dialog>
 * (inert page, focus handling, Escape) with an obsidian progress panel and a
 * pearl step panel; on phones a bottom sheet with a compact header. "Sent" is
 * shown only when the server confirmed the delivery.
 */
export function DocumentsDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [view, setView] = useState<View>("email");
  const [busy, setBusy] = useState<"start" | "verify" | "resend" | null>(null);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [requestId, setRequestId] = useState("");
  const [resendAt, setResendAt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  /** The code can no longer be used: only a new request helps. */
  const [ended, setEnded] = useState(false);
  const [previewCode, setPreviewCode] = useState<string | null>(null);

  const go = (next: View) => {
    setError(null);
    setNotice(null);
    setView(next);
  };

  const restart = () => {
    setRequestId("");
    setCode("");
    setEnded(false);
    setPreviewCode(null);
    go("email");
  };

  // Say at once when online requests are not possible, before asking for anything.
  useEffect(() => {
    if (!open) return;
    let active = true;
    getDocumentsAvailability()
      .then((status) => {
        if (!active) return;
        if (status === "unavailable") setView("unavailable");
        else setView((v) => (v === "unavailable" ? "email" : v));
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [open]);

  const start = async (honeypot: string) => {
    setBusy("start");
    setError(null);
    const r = await call(requestDocuments(email, honeypot));
    setBusy(null);
    switch (r.status) {
      case "code-sent":
        setRequestId(r.requestId);
        setResendAt(Date.now() + r.cooldownSeconds * 1000);
        setPreviewCode(r.previewCode ?? null);
        setCode("");
        setEnded(false);
        return go("code");
      case "unavailable":
        return go("unavailable");
      case "invalid-email":
        return setError("Please enter a valid email address.");
      case "rate-limited":
        return setError(
          `Too many codes were requested. ${tryAgainIn(r.retryMinutes)}`,
        );
      default:
        return setError("We could not send the code. Please try again.");
    }
  };

  const verify = async (value: string) => {
    if (busy || !requestId) return;
    setBusy("verify");
    setError(null);
    setNotice(null);
    const r = await call(verifyCode(requestId, value));
    setBusy(null);
    switch (r.status) {
      case "sent":
      case "preview-complete":
        return go("sent");
      case "delivery-failed":
        return go("failed");
      case "unavailable":
        return go("unavailable");
      case "invalid-code":
        setCode("");
        return setError(
          `This code is not correct. You have ${r.attemptsLeft} ${r.attemptsLeft === 1 ? "attempt" : "attempts"} left.`,
        );
      case "locked":
      case "expired":
        setCode("");
        setEnded(true);
        // Also reached from the delivery retry, once its time is over.
        setView("code");
        return setError(
          r.status === "locked"
            ? "Too many incorrect attempts. Please request a new code."
            : "This code is no longer valid. Please request a new one.",
        );
      case "rate-limited":
        return setError(`Too many attempts. ${tryAgainIn(r.retryMinutes)}`);
      default:
        return setError("Something went wrong. Please try again.");
    }
  };

  const resend = async () => {
    if (busy) return;
    setBusy("resend");
    setError(null);
    setNotice(null);
    const r = await call(resendCode(requestId));
    setBusy(null);
    switch (r.status) {
      case "code-sent":
        setCode("");
        setPreviewCode(r.previewCode ?? null);
        setResendAt(Date.now() + r.cooldownSeconds * 1000);
        return setNotice(
          "A new code is on its way. Please use the latest one.",
        );
      case "wait":
        return setResendAt(Date.now() + r.cooldownSeconds * 1000);
      case "expired":
        setCode("");
        setEnded(true);
        return setError(
          "This code is no longer valid. Please request a new one.",
        );
      case "unavailable":
        return go("unavailable");
      case "rate-limited":
        return setError(
          `Too many codes were requested. ${tryAgainIn(r.retryMinutes)}`,
        );
      default:
        return setError("We could not send a new code. Please try again.");
    }
  };

  const renderStep = () => {
    switch (view) {
      case "email":
        return (
          <EmailStep
            titleId={TITLE_ID}
            email={email}
            onEmail={(v) => {
              setEmail(v);
              setError(null);
            }}
            error={error}
            onError={setError}
            busy={busy === "start"}
            onSubmit={(honeypot) => void start(honeypot)}
            onLeave={onClose}
          />
        );
      case "code":
        return (
          <CodeStep
            titleId={TITLE_ID}
            email={email}
            code={code}
            onCode={(v) => {
              setCode(v);
              if (v) setError(null);
              if (v.length === CODE_LENGTH && v !== code) void verify(v);
            }}
            error={error}
            notice={notice}
            ended={ended}
            previewCode={previewCode}
            busy={busy}
            resendAt={resendAt}
            onSubmit={() => void verify(code)}
            onResend={() => void resend()}
            onRestart={restart}
          />
        );
      case "sent":
        return (
          <SentStep
            titleId={TITLE_ID}
            email={email}
            preview={previewCode !== null}
            onClose={onClose}
          />
        );
      case "failed":
        return (
          <FailedStep
            titleId={TITLE_ID}
            error={error}
            busy={busy === "verify"}
            onRetry={() => void verify("")}
          />
        );
      case "unavailable":
        return <UnavailableStep titleId={TITLE_ID} onLeave={onClose} />;
    }
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence
          // A finished request starts afresh next time; an open one is kept.
          onExitComplete={() => {
            if (view !== "sent") return;
            setEmail("");
            restart();
          }}
        >
          {open ? (
            <Modal key="documents" onClose={onClose}>
              <ProgressPanel
                step={scenes[view].step}
                done={view === "sent"}
                seal={scenes[view].seal}
                progress={
                  view === "sent"
                    ? 1
                    : view === "code"
                      ? code.length / CODE_LENGTH
                      : 0
                }
              />
              <div
                data-tone="pearl"
                className="relative min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain bg-pearl px-5 pt-7 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-10 md:flex md:flex-col md:px-11 md:py-12"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={view}
                    className="md:my-auto"
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -28 }}
                    transition={{ duration: 0.32, ease }}
                  >
                    {renderStep()}
                  </m.div>
                </AnimatePresence>
              </div>
            </Modal>
          ) : null}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}

/** Native modal dialog filling the viewport: backdrop, card and close button. */
function Modal({
  onClose,
  children,
}: {
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: runs before the steps move focus, so the opener is still known.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    lockScroll();
    return () => {
      unlockScroll();
      dialog?.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={TITLE_ID}
      data-lenis-prevent=""
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 flex h-dvh max-h-none w-full max-w-none items-end justify-center overflow-hidden bg-transparent backdrop:bg-transparent sm:items-center sm:p-6"
    >
      <m.div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-obsidian/75 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      />
      <m.div
        className="relative grid max-h-[94dvh] w-full grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-pearl shadow-[0_50px_120px_-30px_rgb(0_0_0/0.7)] sm:max-w-[34rem] md:min-h-[min(36rem,94dvh)] md:max-w-[58rem] md:grid-cols-[21rem_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)]"
        initial={{ opacity: 0, y: 48 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 32 }}
        transition={{ duration: 0.5, ease }}
      >
        <m.span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
        />
        {children}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3.5 right-2 z-20 grid size-11 cursor-pointer place-items-center text-white/80 transition-colors duration-300 hover:text-gold sm:right-6 md:top-3 md:right-3 md:text-navy/70 md:hover:text-gold-deep"
        >
          <X aria-hidden="true" strokeWidth={1.5} className="size-5" />
        </button>
      </m.div>
    </dialog>
  );
}

/** Obsidian side: illustration and the three steps (phones: title and progress bar). */
function ProgressPanel({
  step,
  done,
  seal,
  progress,
}: {
  step: number;
  done: boolean;
  seal: SealState;
  progress: number;
}) {
  return (
    <div
      data-tone="dark"
      className="relative isolate overflow-hidden bg-obsidian px-5 py-5 text-fg sm:px-10 md:flex md:flex-col md:overflow-y-auto md:px-9 md:py-9"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_60%_at_70%_15%,rgb(9_27_51)_0%,transparent_75%)]"
      />
      <p className="pr-12 text-[0.8125rem] leading-snug text-fg-muted md:pr-0">
        {company.displayName}
      </p>
      <p className="mt-0.5 font-serif text-[1.375rem] leading-tight md:text-[1.75rem]">
        Private <em className="text-accent-display">documents.</em>
      </p>

      <div className="hidden md:my-auto md:block md:py-6">
        <SealedDocuments state={seal} progress={progress} />
      </div>

      <ol
        aria-label="Progress"
        className="mt-4 grid grid-cols-3 gap-2 md:mt-0 md:block"
      >
        {steps.map((s, i) => {
          const complete = i < step || done;
          const current = i === step && !done;
          return (
            <li
              key={s.title}
              aria-current={current ? "step" : undefined}
              className={cn("relative md:flex md:gap-4 md:pb-5 md:last:pb-0")}
            >
              {/* Phones: one segment per step. */}
              <span
                aria-hidden="true"
                className="block h-0.5 overflow-hidden bg-white/15 md:hidden"
              >
                <span
                  className={cn(
                    "block h-full origin-left bg-gold transition-transform duration-700 ease-(--ease-editorial)",
                    complete
                      ? "scale-x-100"
                      : current
                        ? "scale-x-50"
                        : "scale-x-0",
                  )}
                />
              </span>
              {/* Desktop: a rail with dots. */}
              {i < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-3 -bottom-2 left-[0.28125rem] hidden w-px bg-white/15 md:block"
                >
                  <span
                    className={cn(
                      "block size-full origin-top bg-gold transition-transform duration-700 ease-(--ease-editorial)",
                      complete ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                </span>
              ) : null}
              <span
                aria-hidden="true"
                className={cn(
                  "relative mt-1.5 hidden size-2.5 shrink-0 rounded-full border transition-[background-color,border-color,box-shadow] duration-500 md:block",
                  complete || current
                    ? "border-gold bg-gold"
                    : "border-white/40 bg-obsidian",
                  current
                    ? "shadow-[0_0_0_4px_rgb(161_138_80/0.25)]"
                    : "shadow-none",
                )}
              />
              <span className="block">
                <span
                  className={cn(
                    "mt-2 block text-[0.75rem] leading-snug font-medium transition-colors duration-500 md:mt-0 md:text-[0.9375rem]",
                    complete || current ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {s.title}
                  {complete ? <span className="sr-only"> (done)</span> : null}
                </span>
                <span className="mt-0.5 hidden text-[0.8125rem] leading-snug text-fg-muted md:block">
                  {s.text}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
