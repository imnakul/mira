"use client";

import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

/** The navbar's working ring: fills with how far down the page you are. */
export function ScrollRing({ size = 22 }: { size?: number }): ReactNode {
  const { scrollYProgress } = useScroll();
  const r = size / 2 - 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} strokeWidth="2" className="fill-none stroke-ink/10" />
      <m.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        strokeWidth="2"
        strokeLinecap="round"
        className="hari-sheen-ring fill-none stroke-peacock"
        style={{ pathLength: scrollYProgress }}
      />
    </svg>
  );
}
