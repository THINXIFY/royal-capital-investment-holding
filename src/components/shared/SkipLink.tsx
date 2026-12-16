export const MAIN_CONTENT_ID = "main-content";

/** First focusable element on every page; visible only on keyboard focus. */
export function SkipLink() {
  return (
    <a
      href={`#${MAIN_CONTENT_ID}`}
      className="text-micro tracking-micro fixed top-3 left-3 z-100 -translate-y-[200%] bg-navy px-5 py-3 font-medium text-white uppercase transition-transform focus:translate-y-0 focus-visible:outline-gold"
    >
      Skip to content
    </a>
  );
}
