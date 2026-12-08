"use client";

import type { ReactNode } from "react";
import { FlyIn } from "@/ui";

/**
 * "Everything docks in": faint outlines of the separate apps Hari replaces,
 * floating behind the hero. Each one flies into Hari's sidebar as you scroll.
 */
const GHOSTS = [
  { id: "chat", label: "Chat tab", w: 220, h: 150, at: "left-[3%] top-[120px]", stagger: 0 },
  { id: "terminal", label: "Terminal", w: 200, h: 130, at: "left-[9%] top-[360px]", stagger: 0.06 },
  { id: "tasks", label: "Task app", w: 210, h: 160, at: "right-[4%] top-[110px]", stagger: 0.03 },
  { id: "browser", label: "Browser", w: 240, h: 150, at: "right-[8%] top-[350px]", stagger: 0.1 },
  { id: "notes", label: "Notes", w: 150, h: 120, at: "left-[20%] top-[40px] hidden xl:block", stagger: 0.14 },
  { id: "phone", label: "Phone", w: 90, h: 170, at: "right-[21%] top-[30px] hidden xl:block", stagger: 0.18 },
] as const;

export function DockGhosts(): ReactNode {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[620px] md:block">
      {GHOSTS.map((g) => (
        <FlyIn key={g.id} className={`absolute ${g.at}`} stagger={g.stagger}>
          <div
            className="rounded-inner border border-dashed border-ink/15 bg-white/30"
            style={{ width: g.w, height: g.h }}
          >
            <div className="flex h-7 items-center gap-1.5 border-b border-dashed border-ink/10 px-2.5">
              <span className="size-1.5 rounded-full bg-ink/15" />
              <span className="size-1.5 rounded-full bg-ink/15" />
              <span className="ml-1 font-ui text-ui-sm text-ink-3">{g.label}</span>
            </div>
          </div>
        </FlyIn>
      ))}
    </div>
  );
}
