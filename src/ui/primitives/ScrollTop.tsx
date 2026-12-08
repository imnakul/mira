"use client";

import { useLenis } from "lenis/react";
import { ArrowUp } from "../icons";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "../cn";
import { useReduced } from "../motion";

/** Shows after this many screen heights of scrolling. */
const SHOW_AFTER_SCREENS = 1.5;

/**
 * Back to the top: a round glass button (the navbar's `hari-chrome`) in the bottom-right corner,
 * It fades and rises in once the visitor is 1.5 screens down, and glides to the top with the
 * page's smooth scroll (instant with reduced motion).
 */
export function ScrollTop({ className }: { className?: string }): ReactNode {
  const lenis = useLenis();
  const reduced = useReduced();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = (): void => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * SHOW_AFTER_SCREENS);
    };
    const onScroll = (): void => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const toTop = (): void => {
    if (lenis && !reduced) lenis.scrollTo(0, { duration: 1.1 });
    else window.scrollTo({ top: 0, behavior: "auto" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={cn(
        "hari-chrome hari-press fixed bottom-4 right-4 z-40 inline-flex size-10 items-center justify-center rounded-full text-ink-2 transition-[opacity,transform] duration-200 ease-out hover:text-ink",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        className,
      )}
    >
      <ArrowUp className="size-4" strokeWidth={1.75} />
    </button>
  );
}
