"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { CHAPTERS, type ChapterId } from "@/data/landing";
import { cn } from "@/ui";
import { SPRING } from "@/ui/motion";
import { HARI_VIEWS } from "@/ui/mock";
import { useScrollToId } from "../scroll";
import { useActiveChapter } from "./useActiveChapter";

const ICON = Object.fromEntries(HARI_VIEWS.map((v) => [v.id, v.icon]));

/**
 * Page is a Hari window: Hari's own sidebar as the page navigation. The
 * highlight glides to the chapter on screen; clicking jumps there. On narrow
 * screens it becomes a bar along the bottom.
 */
export function SideRail({ preview }: { preview?: ChapterId }): ReactNode {
  const onScreen = useActiveChapter();
  const active = preview ?? onScreen;
  const scrollToId = useScrollToId();

  const items = CHAPTERS.map((c) => {
    const on = c.id === active;
    return (
      <li key={c.id}>
        <button
          type="button"
          onClick={() => scrollToId(c.id)}
          aria-current={on ? "true" : undefined}
          aria-label={c.label}
          title={c.label}
          className={cn(
            "hari-press relative flex size-10 items-center justify-center rounded-inner transition-colors duration-200 [&_svg]:size-[18px]",
            on ? "text-stage-ink" : "text-stage-ink-3 hover:text-stage-ink-2",
          )}
        >
          {on ? <m.span layoutId="side-rail-highlight" transition={SPRING.soft} className="absolute inset-0 rounded-inner bg-white/12 ring-1 ring-white/10" /> : null}
          <span className="relative">{ICON[c.view]}</span>
        </button>
      </li>
    );
  });

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        "fixed z-40 transition-opacity duration-300 ease-out",
        "bottom-4 left-1/2 -translate-x-1/2 xl:bottom-auto xl:left-6 xl:top-1/2 xl:translate-x-0 xl:-translate-y-1/2",
        active ? "opacity-100" : "pointer-events-none opacity-0",
      )}
    >
      <ul className="hari-glass-blur flex gap-1 rounded-chrome bg-stage/80 p-1.5 ring-1 ring-white/10 xl:flex-col">{items}</ul>
    </nav>
  );
}
