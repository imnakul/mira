"use client";

import {
  Activity,
  CheckSquare,
  Globe,
  MessagesSquare,
  Minus,
  PenLine,
  Plus,
  Settings,
  Share2,
  Square,
  X,
} from "lucide-react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { cn } from "../cn";
import { SPRING } from "../motion";
import { WALL_CLASS, type Wallpaper } from "../primitives/Stage";

export type HariView = "chats" | "whiteboard" | "browser" | "activity" | "tasks" | "share" | "settings";

export const HARI_VIEWS: ReadonlyArray<{ id: HariView; label: string; icon: ReactNode }> = [
  { id: "chats", label: "Chats", icon: <MessagesSquare /> },
  { id: "whiteboard", label: "Whiteboard", icon: <PenLine /> },
  { id: "browser", label: "Browser", icon: <Globe /> },
  { id: "activity", label: "Activity", icon: <Activity /> },
  { id: "tasks", label: "Tasks", icon: <CheckSquare /> },
  { id: "share", label: "Share", icon: <Share2 /> },
  { id: "settings", label: "Settings", icon: <Settings /> },
];

export const MOCK_PROJECTS = [
  { name: "mono-clone", tint: "var(--color-tint-teal)" },
  { name: "hari-landing", tint: "var(--color-tint-purple)" },
  { name: "rigorup-active", tint: "var(--color-tint-amber)" },
  { name: "Temptesting", tint: "var(--color-tint-rose)" },
] as const;

interface SidebarProps {
  active: HariView;
  /** Unique per instance so the highlight glides only inside this sidebar. */
  layoutId: string;
  onSelect?: (view: HariView) => void;
  /** Marks this element as the spot stickers and dock ghosts fly into. */
  flyTarget?: boolean;
  compact?: boolean;
}

/** Hari's sidebar: the views, a highlight that glides to the active one, then projects. */
export function Sidebar({ active, layoutId, onSelect, flyTarget, compact }: SidebarProps): ReactNode {
  return (
    <nav
      aria-label="Hari views"
      data-fly-target={flyTarget ? "true" : undefined}
      className={cn("flex shrink-0 flex-col gap-4 border-r border-white/6 p-2.5", compact ? "w-[52px]" : "w-[176px]")}
    >
      <ul className="flex flex-col gap-0.5">
        {HARI_VIEWS.map((view) => {
          const on = view.id === active;
          const Tag = onSelect ? "button" : "span";
          return (
            <li key={view.id}>
              <Tag
                {...(onSelect ? { type: "button" as const, onClick: () => onSelect(view.id) } : {})}
                className={cn(
                  "relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-[7px] text-ui transition-colors duration-200",
                  on ? "text-stage-ink" : "text-stage-ink-3",
                )}
              >
                {on ? (
                  <m.span
                    layoutId={layoutId}
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-lg bg-white/9 ring-1 ring-white/8"
                  />
                ) : null}
                <span className="relative inline-flex [&>svg]:size-[15px]">{view.icon}</span>
                {compact ? null : <span className="relative">{view.label}</span>}
              </Tag>
            </li>
          );
        })}
      </ul>
      {compact ? null : (
        <div className="flex flex-col gap-1 border-t border-white/6 pt-3">
          <p className="px-2.5 text-ui-xs text-stage-ink-3">Projects</p>
          {MOCK_PROJECTS.map((p) => (
            <p key={p.name} className="flex items-center gap-2 px-2.5 py-1 text-ui-sm text-stage-ink-2">
              <span className="size-2 rounded-full" style={{ background: p.tint }} />
              {p.name}
            </p>
          ))}
        </div>
      )}
    </nav>
  );
}

interface HariWindowProps {
  children: ReactNode;
  sidebar?: ReactNode;
  wall?: Wallpaper;
  /** The visitor's local time in the title bar. */
  clock?: string | null;
  className?: string;
}

/**
 * The Hari desktop window: Windows title bar, sidebar, content. Dark glass over
 * the wallpaper, Geist for UI text, Geist Mono for tool output.
 */
export function HariWindow({ children, sidebar, wall = "dusk", clock, className }: HariWindowProps): ReactNode {
  return (
    <div
      className={cn(
        "relative isolate flex size-full flex-col overflow-hidden rounded-[14px] font-ui text-stage-ink ring-1 ring-white/10",
        className,
      )}
    >
      <div aria-hidden className={cn("hari-grain absolute inset-0 -z-20", WALL_CLASS[wall])} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgb(14_12_18/0.5)]" />
      <header className="flex h-9 shrink-0 items-center gap-3 border-b border-white/6 bg-black/20 px-3">
        <div className="flex items-center gap-2 text-stage-ink-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="size-[11px] rounded-full ring-[1.5px] ring-current" />
          ))}
        </div>
        <span className="flex items-center gap-1 rounded-md bg-white/6 px-2 py-0.5 text-ui-sm text-stage-ink-2">
          <Plus className="size-3" /> New
        </span>
        <span className="text-ui-sm text-stage-ink-3">Group by project</span>
        <span className="ml-auto flex items-center gap-4 text-stage-ink-3">
          {clock ? <span className="font-code text-ui-sm tabular-nums text-stage-ink-2">{clock}</span> : null}
          <Minus className="size-3.5" />
          <Square className="size-3" />
          <X className="size-3.5" />
        </span>
      </header>
      <div className="flex min-h-0 flex-1">
        {sidebar}
        <div className="relative min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
