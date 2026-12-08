"use client";

import { type ReactNode, useRef } from "react";
import { cn } from "../cn";
import { useInView } from "../motion";

export type ArrowShape = "down-left" | "down-right" | "up-left" | "up-right" | "left" | "right" | "down";

/** Rough, hand-drawn arrow paths (Excalidraw-like: a slightly wobbly curve + two-stroke head). */
const ARROWS: Record<ArrowShape, { body: string; head: string; box: string; len: number }> = {
  "down-left": { body: "M92 6 C 86 30, 70 52, 22 70", head: "M38 58 L20 71 L40 78", box: "0 0 100 84", len: 110 },
  "down-right": { body: "M8 6 C 14 30, 30 52, 78 70", head: "M62 58 L80 71 L60 78", box: "0 0 100 84", len: 110 },
  "up-left": { body: "M92 78 C 84 52, 66 28, 20 14", head: "M36 6 L18 14 L34 26", box: "0 0 100 84", len: 110 },
  "up-right": { body: "M8 78 C 16 52, 34 28, 80 14", head: "M64 6 L82 14 L66 26", box: "0 0 100 84", len: 110 },
  left: { body: "M96 30 C 70 22, 40 40, 10 30", head: "M24 18 L8 30 L26 40", box: "0 0 104 56", len: 100 },
  right: { body: "M8 30 C 34 22, 64 40, 94 30", head: "M80 18 L96 30 L78 40", box: "0 0 104 56", len: 100 },
  down: { body: "M30 4 C 22 26, 40 46, 30 74", head: "M18 60 L30 76 L42 60", box: "0 0 60 80", len: 90 },
};

interface AnnotationProps {
  children: ReactNode;
  arrow?: ArrowShape;
  /** Where the arrow sits relative to the note. */
  arrowPlacement?: "before" | "after";
  tone?: "ink" | "peacock";
  rotate?: number;
  className?: string;
}

/**
 * A Whiteboard note: Shantell Sans (the font new Hari sheets start in) with a
 * rough arrow that draws itself once when it comes into view. Decorative: hidden
 * from screen readers, hidden below 768px.
 */
export function Annotation({ children, arrow = "down-left", arrowPlacement = "after", tone = "ink", rotate = -3, className }: AnnotationProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, threshold: 0.6 });
  const a = ARROWS[arrow];
  const horizontal = arrow === "left" || arrow === "right";
  const svg = (
    <svg
      viewBox={a.box}
      className={cn("shrink-0", horizontal ? "h-9 w-16" : "h-14 w-16")}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ ["--len" as string]: a.len }}
    >
      <path d={a.body} className="hari-draw" stroke="currentColor" strokeWidth="2.2" />
      <path d={a.head} className="hari-draw" stroke="currentColor" strokeWidth="2.2" style={{ transitionDelay: "650ms", ["--len" as string]: 40 }} />
    </svg>
  );
  return (
    <div
      ref={ref}
      aria-hidden
      data-drawn={seen ? "true" : "false"}
      className={cn(
        "pointer-events-none hidden select-none items-center gap-1 font-note text-body lg:flex",
        horizontal ? "flex-row" : "flex-col",
        tone === "ink" ? "text-ink-2" : "text-peacock",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {arrowPlacement === "before" ? svg : null}
      <span className="max-w-[16ch] text-center leading-snug">{children}</span>
      {arrowPlacement === "after" ? svg : null}
    </div>
  );
}
