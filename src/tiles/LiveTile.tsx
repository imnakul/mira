"use client";

import { type ReactNode, useRef } from "react";
import type { TileEntry } from "@/data/landing";
import { cn, PauseButton, Tile, type TileTone, type Wallpaper } from "@/ui";
import { useInViewLoop } from "@/ui/motion";
import { TILE_DEMOS } from "./registry";

const SPAN: Record<TileEntry["span"], string> = {
  2: "md:col-span-3 lg:col-span-2",
  3: "md:col-span-3 lg:col-span-3",
  4: "md:col-span-6 lg:col-span-4",
  6: "md:col-span-6 lg:col-span-6",
};

interface LiveTileProps {
  tile: TileEntry;
  tone?: TileTone;
  wall?: Wallpaper;
  className?: string;
  /** Chapter anchor for nav links (wall layout). */
  anchorId?: string;
}

/**
 * A bento tile whose demo plays only while it's on screen, with its own pause
 * button (WCAG 2.2.2). Reduced motion shows the finished frame.
 */
export function LiveTile({ tile, tone = "light", wall = "dusk", className, anchorId }: LiveTileProps): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.35);
  const Demo = TILE_DEMOS[tile.id];
  return (
    <div ref={ref} id={anchorId} className={cn(SPAN[tile.span], anchorId && "scroll-mt-24", className)}>
      <Tile title={tile.title} line={tile.line} tone={tone} wall={wall} className="h-full">
        <div data-playing={loop.playing} aria-hidden className="absolute inset-0">
          <Demo playing={loop.playing} />
        </div>
        {loop.reduced ? null : (
          <PauseButton
            paused={loop.paused}
            onToggle={loop.togglePaused}
            label={tile.title.replace(/\.$/, "")}
            className="absolute bottom-2.5 right-2.5 z-10"
          />
        )}
      </Tile>
    </div>
  );
}

/** The 6-column bento grid. `tray` puts it inside one dark rounded tray. */
export function BentoGrid({ tiles, tone = "light", wall, className }: { tiles: readonly TileEntry[]; tone?: TileTone; wall?: Wallpaper; className?: string }): ReactNode {
  return (
    <div className={cn("grid grid-cols-1 gap-3 md:grid-cols-6 md:gap-4", tone === "tray" && "hari-tray p-3 md:p-4", className)}>
      {tiles.map((t) => (
        <LiveTile key={t.id} tile={t} tone={tone} wall={wall} />
      ))}
    </div>
  );
}
