import type { ReactNode } from "react";
import { cn } from "../cn";
import { WALL_CLASS, type Wallpaper } from "./Stage";

export type TileTone = "light" | "tray";

interface CaptionBarProps {
  title: string;
  line: string;
  tone?: TileTone;
  className?: string;
}

/** "Title one plain line": the only caption a tile gets. No eyebrows, no arrows. */
export function CaptionBar({ title, line, tone = "light", className }: CaptionBarProps): ReactNode {
  return (
    <p className={cn("px-5 pb-5 pt-4 text-small", tone === "light" ? "text-ink-2" : "text-stage-ink-2", className)}>
      <span className={cn("font-semibold", tone === "light" ? "text-ink" : "text-stage-ink")}>{title}</span>{" "}
      {line}
    </p>
  );
}

interface TileProps {
  title: string;
  line: string;
  children: ReactNode;
  tone?: TileTone;
  wall?: Wallpaper;
  className?: string;
  /** Height of the screen area (the demo). */
  screenClassName?: string;
  id?: string;
}

/**
 * A bento tile: a dark screen showing one working piece of Hari, then the caption.
 * Radius 20 outside, 12 for the screen inside. No hover lift.
 */
export function Tile({ title, line, children, tone = "light", wall = "dusk", className, screenClassName, id }: TileProps): ReactNode {
  return (
    <article
      id={id}
      className={cn(
        "flex flex-col overflow-hidden",
        tone === "light" ? "hari-tile" : "hari-tray-tile",
        className,
      )}
    >
      <div className="p-2 pb-0">
        <div
          className={cn(
            "relative isolate overflow-hidden rounded-inner bg-stage text-stage-ink",
            screenClassName ?? "h-56 sm:h-64",
          )}
        >
          <div aria-hidden className={cn("hari-grain absolute inset-0 -z-10 opacity-90", WALL_CLASS[wall])} />
          {children}
        </div>
      </div>
      <CaptionBar title={title} line={line} tone={tone} />
    </article>
  );
}
