"use client";

import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "../../cn";
import { useReduced } from "../../motion";
import type { CropMotion } from "../../primitives/CropView";
import { PHONE_SIZE } from "./PhoneShell";

interface PhoneStageProps {
  /** One phone screen (`PhShare`, `PhComputer` …). */
  children: ReactNode;
  /** still: as is. moment (and glide): the phone rises in and its marked parts play once. */
  motion?: CropMotion;
  /** Share of the stage width the phone may take (default 0.62). */
  fit?: number;
  /** Largest scale (default 0.7). */
  max?: number;
  /** Where the phone's top sits, from the stage's top, in px (default 112: under a top caption). */
  top?: number;
  /** `edge`: fades into the card bottom (caption on top). `caption`: fades out above a bottom caption. */
  fade?: "edge" | "caption";
  className?: string;
}

/**
 * Places a phone screen in a tile: centred, scaled to the tile width, rising from the
 * bottom edge, where it fades into the tile (mask, like the harness crops). Plays when seen.
 */
export function PhoneStage({ children, motion = "moment", fit = 0.62, max = 0.7, top = 112, fade = "edge", className }: PhoneStageProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const [width, setWidth] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setWidth(node.clientWidth));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const still = motion === "still" || reduced;
  /* Narrow stages (one card per row on phones) use one size, so wide-card phones do not shrink. */
  const narrow = width !== null && width > 0 && width < 480;
  const scale = width ? Math.min(max, (width * (narrow ? Math.max(fit, 0.66) : fit)) / PHONE_SIZE.width) : 0;
  const y = narrow && fade === "edge" ? Math.max(top, 128) : top;
  const x = width ? (width - PHONE_SIZE.width * scale) / 2 : 0;
  const risen = still || seen;

  return (
    <div
      ref={ref}
      aria-hidden
      data-hx-motion={still ? "still" : "moment"}
      data-hx-play={seen || still ? "" : undefined}
      className={cn(fade === "caption" ? "hari-fade-phone-cap" : "hari-fade-phone", "absolute inset-0 overflow-hidden", className)}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          transform: `translate3d(${x}px, ${y + (risen ? 0 : 48)}px, 0) scale(${scale})`,
          opacity: width === null ? 0 : risen ? 1 : 0,
          transition: still ? undefined : "transform 900ms var(--ease-out), opacity 600ms var(--ease-out)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
