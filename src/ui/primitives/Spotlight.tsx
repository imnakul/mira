"use client";

import Image from "next/image";
import { type ReactNode, useRef } from "react";
import { cn } from "../cn";
import { type InViewLoop, useInViewLoop } from "../motion";
import { PauseButton } from "./PauseButton";
import { ScaleFrame } from "./ScaleFrame";

/** Hari's Radha Krishna wallpapers (public/wallpapers/rk-*.webp). */
export type SpotlightWall = "moon-lake" | "rain" | "dusk-swing" | "misty-dawn" | "sunset";

/** Which side of each wallpaper Radha and Krishna sit on. The piece of Hari goes on the other side. */
const FIGURES: Record<SpotlightWall, "left" | "right"> = {
  "moon-lake": "right",
  rain: "right",
  "dusk-swing": "right",
  "misty-dawn": "left",
  sunset: "left",
};

/** The wallpapers are 16:9. */
const WALL_RATIO = 16 / 9;

interface SpotlightProps {
  /** Which wallpaper the piece of Hari sits on. Shown whole, as in the app. */
  wall: SpotlightWall;
  /** The design size the demo is drawn at (it scales to fit). */
  width?: number;
  height?: number;
  /** What the demo shows, for the pause button ("the agent switch"). */
  label: string;
  /** The demo. Gets the loop state: animate only while `playing`. */
  children: (loop: InViewLoop) => ReactNode;
  /** Inside a BentoCard: smaller radius, hairline ring, no shadow. */
  inset?: boolean;
  className?: string;
}

/**
 * One feature, one motion: a piece of Hari over a whole Radha Krishna wallpaper, the way
 * the app looks. The demo sits on the open side so the figures stay in view. It plays only
 * while on screen, stops when the tab is hidden or paused, and shows a still frame with
 * reduced motion.
 */
export function Spotlight({ wall, width = 620, height = 440, label, children, inset, className }: SpotlightProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.35);
  const frameWidth = Math.round(height * WALL_RATIO);
  return (
    <div ref={ref} className={cn(
        "group relative overflow-hidden ring-1",
        inset ? "rounded-inner ring-hairline" : "rounded-tile shadow-tile ring-hairline",
        className,
      )}>
      <ScaleFrame width={frameWidth} height={height} max={1.2}>
        <div className="relative isolate size-full">
          <Image
            src={`/wallpapers/rk-${wall}.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 760px, 100vw"
            className="-z-10 object-cover"
          />
          <div className={cn("absolute inset-y-0", FIGURES[wall] === "right" ? "left-0" : "right-0")} style={{ width }}>
            {children(loop)}
          </div>
        </div>
      </ScaleFrame>
      {loop.reduced ? null : (
        <PauseButton
          paused={loop.paused}
          onToggle={loop.togglePaused}
          label={label}
          tone="light"
          className="absolute bottom-2 right-2 opacity-0 transition-opacity duration-200 focus-visible:opacity-100 group-hover:opacity-100"
        />
      )}
    </div>
  );
}
