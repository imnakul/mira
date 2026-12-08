"use client";

import { type ReactNode, useRef } from "react";
import { cn } from "../cn";
import { useInView } from "../motion";

interface MarqueeProps {
  children: ReactNode;
  reverse?: boolean;
  /** Seconds for one full pass. */
  duration?: number;
  className?: string;
  label: string;
  paused?: boolean;
}

/**
 * An endless row (content rendered twice, the track moves -50%). Pauses on hover,
 * when off screen, and with the pause button of its section; still with reduced motion.
 */
export function Marquee({ children, reverse, duration = 48, className, label, paused }: MarqueeProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { threshold: 0 });
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      data-paused={!inView || paused ? "true" : "false"}
      className={cn(
        "hari-marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]",
        className,
      )}
    >
      <div
        className="hari-marquee-track flex w-max"
        data-reverse={reverse ? "true" : "false"}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
