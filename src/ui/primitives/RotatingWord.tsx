"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { cn } from "../cn";
import { BLUR_SWAP } from "../motion";

interface RotatingWordProps {
  /** Changes trigger the swap. */
  word: string;
  icon?: ReactNode;
  className?: string;
}

/** The headline word that follows the open card or tab: a short blur crossfade. */
export function RotatingWord({ word, icon, className }: RotatingWordProps): ReactNode {
  return (
    <span className={cn("relative inline-grid align-baseline", className)} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span key={word} {...BLUR_SWAP} className="inline-flex items-baseline gap-[0.2em] whitespace-nowrap">
          {icon ? <span className="inline-flex translate-y-[0.08em] self-center [&>svg]:size-[0.8em]">{icon}</span> : null}
          <span className="hari-sheen-text">{word}</span>
        </m.span>
      </AnimatePresence>
    </span>
  );
}
