"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { CHAPTERS, type ChapterId } from "@/data/landing";
import { cn } from "@/ui";
import { useActiveChapter } from "./useActiveChapter";

const FIRST = 8;
const LAST = 22;
const HOURS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i);
const pos = (hour: number): string => `${((hour - FIRST) / (LAST - FIRST)) * 100}%`;

/**
 * Workday ruler: a hairline hour scale down the left edge, like Activity's day
 * view. The marker follows the chapter on screen, and the canvas warms a little
 * from morning to evening. Wide screens only; chapters show their time inline.
 */
export function TimeRail({ preview }: { preview?: ChapterId }): ReactNode {
  const onScreen = useActiveChapter();
  const active = preview ?? onScreen;
  const chapter = CHAPTERS.find((c) => c.id === active) ?? null;

  useEffect(() => {
    const root = document.documentElement;
    const warmth = chapter ? Math.min(1, Math.max(0, (chapter.hour - 9) / 12)) : 0;
    root.style.setProperty("--day-warmth", warmth.toFixed(3));
    return () => root.style.setProperty("--day-warmth", "0");
  }, [chapter]);

  return (
    <aside
      aria-hidden
      className={cn(
        "pointer-events-none fixed left-6 top-1/2 z-30 hidden h-[56vh] -translate-y-1/2 transition-opacity duration-300 xl:block 2xl:left-10",
        chapter ? "opacity-100" : "opacity-0",
      )}
    >
      <div className="relative h-full w-12 font-code text-micro text-ink-3">
        <span className="absolute inset-y-0 left-0 w-px bg-hairline" />
        {HOURS.map((h) => (
          <span key={h} className="absolute left-0 flex -translate-y-1/2 items-center gap-1.5" style={{ top: pos(h) }}>
            <span className={cn("h-px bg-ink/20", h % 3 === 0 ? "w-2.5" : "w-1.5")} />
            {h % 3 === 0 ? <span>{String(h).padStart(2, "0")}</span> : null}
          </span>
        ))}
        {CHAPTERS.map((c) => (
          <span
            key={c.id}
            className={cn("absolute left-0 size-1.5 -translate-x-[2.5px] -translate-y-1/2 rounded-full transition-colors duration-300", c.id === active ? "bg-peacock" : "bg-ink/20")}
            style={{ top: pos(c.hour) }}
          />
        ))}
        <span
          className="absolute left-0 flex -translate-y-1/2 items-center gap-2 transition-transform duration-500 ease-[var(--ease-drawer)]"
          style={{ top: 0, transform: `translateY(calc(${chapter ? ((chapter.hour - FIRST) / (LAST - FIRST)) * 56 : 0}vh - 50%))` }}
        >
          <span className="h-px w-5 bg-peacock" />
          <span className="rounded-full bg-ink px-2 py-0.5 text-micro text-pearl">{chapter?.time ?? ""}</span>
        </span>
      </div>
    </aside>
  );
}