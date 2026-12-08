"use client";

import {
  Activity,
  Bell,
  Bot,
  Globe,
  Inbox,
  LayoutGrid,
  ListChecks,
  MessagesSquare,
  Minus,
  Moon,
  NotebookPen,
  PenLine,
  Plus,
  Search,
  Settings,
  Smartphone,
  Square,
  SquareTerminal,
  Workflow,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { HariEmblem } from "../../primitives/HariEmblem";
import { ProviderMark } from "../../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../../primitives/StatusRing";
import { WALL_CLASS, type Wallpaper } from "../../primitives/Stage";

/** The size the harness is drawn at. CropView scales it down to the tile. */
export const HARNESS_SIZE = { width: 1440, height: 900 } as const;

export type HarnessNav =
  | "inbox"
  | "notes"
  | "activity"
  | "tasks"
  | "automations"
  | "whiteboard"
  | "browser"
  | "monos"
  | "none";
export type HarnessTint =
  "teal" | "blue" | "purple" | "amber" | "rose" | "coral" | "green" | "slate";

/** Static class names per tint, so Tailwind sees every one. */
export const HX_TINT: Record<
  HarnessTint,
  { dot: string; soft: string; card: string; text: string }
> = {
  teal: {
    dot: "bg-tint-teal",
    soft: "bg-tint-teal/16",
    card: "from-tint-teal/30 to-tint-teal/8",
    text: "text-tint-teal",
  },
  blue: {
    dot: "bg-tint-blue",
    soft: "bg-tint-blue/16",
    card: "from-tint-blue/30 to-tint-blue/8",
    text: "text-tint-blue",
  },
  purple: {
    dot: "bg-tint-purple",
    soft: "bg-tint-purple/16",
    card: "from-tint-purple/32 to-tint-purple/8",
    text: "text-tint-purple",
  },
  amber: {
    dot: "bg-tint-amber",
    soft: "bg-tint-amber/18",
    card: "from-tint-amber/30 to-tint-amber/8",
    text: "text-tint-amber",
  },
  rose: {
    dot: "bg-tint-rose",
    soft: "bg-tint-rose/16",
    card: "from-tint-rose/30 to-tint-rose/8",
    text: "text-tint-rose",
  },
  coral: {
    dot: "bg-tint-coral",
    soft: "bg-tint-coral/16",
    card: "from-tint-coral/30 to-tint-coral/8",
    text: "text-tint-coral",
  },
  green: {
    dot: "bg-tint-green",
    soft: "bg-tint-green/16",
    card: "from-tint-green/30 to-tint-green/8",
    text: "text-tint-green",
  },
  slate: {
    dot: "bg-tint-slate",
    soft: "bg-tint-slate/16",
    card: "from-tint-slate/30 to-tint-slate/8",
    text: "text-tint-slate",
  },
};

export interface HarnessChat {
  id: string;
  provider: ProviderGlyphId;
  providerName: string;
  title: string;
  meta: string;
  status: AgentStatus;
}

/** The chats every harness view shares, so the sidebar reads as one real workspace. */
export const HX_CHATS: readonly HarnessChat[] = [
  {
    id: "redirect",
    provider: "codex",
    providerName: "Codex",
    title: "Fix the login redirect",
    meta: "Codex · now",
    status: "working",
  },
  {
    id: "export",
    provider: "claude",
    providerName: "Claude",
    title: "Write the export spec",
    meta: "Claude · 12m",
    status: "needs",
  },
  {
    id: "landing",
    provider: "cursor",
    providerName: "Cursor",
    title: "Landing page hero",
    meta: "Cursor · 40m",
    status: "done",
  },
  {
    id: "tests",
    provider: "opencode",
    providerName: "OpenCode",
    title: "Flaky upload tests",
    meta: "OpenCode · 1h",
    status: "idle",
  },
];

const NAV: ReadonlyArray<{ id: HarnessNav; label: string; icon: ReactNode }> = [
  { id: "inbox", label: "Inbox", icon: <Inbox /> },
  { id: "notes", label: "Notes", icon: <NotebookPen /> },
  { id: "activity", label: "Activity", icon: <Activity /> },
  { id: "tasks", label: "Task Manager", icon: <ListChecks /> },
  { id: "automations", label: "Automations", icon: <Workflow /> },
  { id: "whiteboard", label: "Whiteboard", icon: <PenLine /> },
  { id: "browser", label: "Browser", icon: <Globe /> },
];

const MONOS: ReadonlyArray<{
  name: string;
  tint: HarnessTint;
  letter: string;
}> = [
  { name: "Morning scan", tint: "amber", letter: "M" },
  { name: "PR reviewer", tint: "teal", letter: "P" },
];

const GROUPS: ReadonlyArray<{
  name: string;
  tint: HarnessTint;
  projects: readonly string[];
}> = [
  {
    name: "Rigorup",
    tint: "purple",
    projects: ["rigorup-active", "teacher-portal", "student_dash"],
  },
  { name: "Personal", tint: "green", projects: ["hari-landing"] },
];

/** Small round icon slot with the app's icon size (15px, 1.75 stroke). */
function Ico({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}): ReactNode {
  return (
    <span
      className={cn(
        "grid size-[18px] shrink-0 -translate-y-px place-items-center [&_svg]:size-[15px] [&_svg]:stroke-[1.75]",
        className,
      )}
    >
      {children}
    </span>
  );
}

function SideHeader({ children }: { children: ReactNode }): ReactNode {
  return (
    <div className="flex items-center justify-between px-2.5 pb-1 pt-3 text-[11.5px] font-medium text-hx-ink-3">
      {children}
      <Plus className="size-3.5" />
    </div>
  );
}

interface SidebarProps {
  nav: HarnessNav;
  activeChat?: string;
  /** Override the shared chat list (the agents view shows the switched provider). */
  chats?: readonly HarnessChat[];
}

/** Hari's full sidebar (classic layout), as in the real app. */
function HarnessSidebar({
  nav,
  activeChat,
  chats = HX_CHATS,
}: SidebarProps): ReactNode {
  return (
    <nav
      aria-hidden
      className="flex w-[256px] shrink-0 flex-col px-2 pb-2 text-[13px] text-hx-ink-2"
    >
      <div className="mb-1.5 flex h-8 items-center gap-2 rounded-[9px] bg-hx-raise px-2.5 text-hx-ink-3 ring-1 ring-hx-stroke">
        <Search className="size-3.5 -translate-y-px" />
        <span className="flex-1">Search</span>
        <span className="rounded-[5px] bg-hx-select px-1.5 text-[10.5px]">
          Ctrl K
        </span>
      </div>
      <ul className="flex flex-col gap-px">
        {NAV.map((item) => (
          <li
            key={item.id}
            className={cn(
              "flex h-[30px] items-center gap-2.5 rounded-[8px] px-2.5",
              item.id === nav && "bg-hx-select font-medium text-hx-ink",
            )}
          >
            <Ico>{item.icon}</Ico>
            <span className="flex-1">{item.label}</span>
            {item.id === "inbox" ? (
              <span className="size-1.5 rounded-full bg-hx-accent" />
            ) : null}
          </li>
        ))}
      </ul>

      <SideHeader>Sakhas</SideHeader>
      <ul className="flex flex-col gap-px">
        {MONOS.map((mono) => (
          <li
            key={mono.name}
            className={cn(
              "flex h-[30px] items-center gap-2.5 rounded-[8px] px-2.5",
              nav === "monos" &&
                mono.name === "Morning scan" &&
                "bg-hx-select font-medium text-hx-ink",
            )}
          >
            <span
              className={cn(
                "grid size-[18px] -translate-y-px place-items-center rounded-full text-[10px] font-semibold text-white",
                HX_TINT[mono.tint].dot,
              )}
            >
              {mono.letter}
            </span>
            <span className="flex-1">{mono.name}</span>
          </li>
        ))}
      </ul>

      <SideHeader>Groups</SideHeader>
      <div className="flex flex-col gap-1.5">
        {GROUPS.map((group) => (
          <div
            key={group.name}
            className={cn(
              "rounded-[10px] bg-linear-to-br px-2.5 py-2 ring-1 ring-hx-stroke",
              HX_TINT[group.tint].card,
            )}
          >
            <div className="text-[12.5px] font-medium text-hx-ink">
              {group.name}
            </div>
            <ul className="mt-1 flex flex-col gap-0.5 text-[12px]">
              {group.projects.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      HX_TINT[group.tint].dot,
                    )}
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SideHeader>Chats</SideHeader>
      <ul className="flex flex-col gap-px">
        {chats.map((chat) => (
          <li
            key={chat.id}
            className={cn(
              "flex items-center gap-2.5 rounded-[8px] px-2.5 py-1.5",
              chat.id === activeChat && "bg-hx-select",
            )}
          >
            <span className="relative grid size-[18px] shrink-0 place-items-center text-hx-ink">
              <ProviderMark
                id={chat.provider}
                name={chat.providerName}
                size={15}
              />
            </span>
            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  "block truncate",
                  chat.id === activeChat
                    ? "font-medium text-hx-ink"
                    : "text-hx-ink-2",
                )}
              >
                {chat.title}
              </span>
              <span className="block text-[11px] text-hx-ink-3">
                {chat.meta}
              </span>
            </span>
            <StatusRing status={chat.status} size={12} decorative />
          </li>
        ))}
      </ul>

      <div className="mt-auto flex h-[30px] items-center gap-2.5 rounded-[8px] px-2.5">
        <Ico>
          <Settings />
        </Ico>
        <span className="flex-1">Settings</span>
        <span className="text-[11px] text-hx-ink-3">Ctrl ,</span>
      </div>
    </nav>
  );
}

const RAIL: ReadonlyArray<{
  id: HarnessNav | "chats" | "focus";
  icon: ReactNode;
}> = [
  { id: "chats", icon: <MessagesSquare /> },
  { id: "focus", icon: <LayoutGrid /> },
  { id: "tasks", icon: <ListChecks /> },
  { id: "activity", icon: <Activity /> },
  { id: "whiteboard", icon: <PenLine /> },
  { id: "browser", icon: <Globe /> },
  { id: "monos", icon: <Bot /> },
];

/** The inset layout's icon rail. */
function HarnessRail({ active }: { active: string }): ReactNode {
  return (
    <nav
      aria-hidden
      className="flex w-[52px] shrink-0 flex-col items-center gap-1 pb-2 pt-1 text-hx-ink-3"
    >
      {RAIL.map((item) => (
        <span
          key={item.id}
          className={cn(
            "grid size-9 place-items-center rounded-[9px] [&_svg]:size-[17px] [&_svg]:stroke-[1.75]",
            item.id === active && "bg-hx-select text-hx-ink",
          )}
        >
          {item.icon}
        </span>
      ))}
      <span className="mt-auto grid size-9 place-items-center [&_svg]:size-[17px]">
        <Settings />
      </span>
    </nav>
  );
}

function Usage({
  name,
  left,
  time,
  fill,
  className,
}: {
  name: string;
  left: string;
  time: string;
  fill: string;
  className?: string;
}): ReactNode {
  return (
    <span
      className={cn(
        "flex items-center gap-2 rounded-[6px] bg-hx-raise px-2 py-0.5 ring-1 ring-hx-stroke",
        className,
      )}
    >
      <span className="text-hx-ink-2">{name}</span>
      <span className="relative h-1 w-10 overflow-hidden rounded-full bg-hx-select">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-hx-accent"
          style={{ width: fill }}
        />
      </span>
      <span>{left}</span>
      {time ? <span className="text-hx-ink-3">{time}</span> : null}
    </span>
  );
}

interface HarnessShellProps {
  children: ReactNode;
  wall: Wallpaper;
  /** CSS background-position, so Radha Krishna land inside the visible crop. */
  wallPosition?: string;
  /** classic: full sidebar. inset: icon rail (Task Manager, Focus). */
  layout?: "classic" | "inset";
  nav?: HarnessNav;
  rail?: string;
  activeChat?: string;
  chats?: readonly HarnessChat[];
  /** The tab title in the title bar. */
  title: string;
  /** clear: the wallpaper as is. frost: Hari's "blur behind" setting. */
  glass?: "clear" | "frost";
  className?: string;
}

/**
 * The full Hari desktop window, rebuilt with mock data at 1440×900: wallpaper, glass
 * shell, title bar, sidebar (or rail), the inset card and the status bar. Light Hari on
 * the pearl page, dark Hari on the dark page (the --color-hx-* tokens). No backdrop
 * blur: the glass is translucent tints, and "frost" is one blurred copy of the wallpaper.
 */
export function HarnessShell({
  children,
  wall,
  wallPosition,
  layout = "classic",
  nav = "none",
  rail = "chats",
  activeChat,
  chats,
  title,
  glass = "clear",
  className,
}: HarnessShellProps): ReactNode {
  return (
    <div
      className={cn(
        "hari-hx relative isolate flex flex-col overflow-hidden rounded-[14px] bg-hx-base font-app text-hx-ink shadow-float ring-1 ring-hx-stroke",
        className,
      )}
      style={{ width: HARNESS_SIZE.width, height: HARNESS_SIZE.height }}
    >
      <div
        aria-hidden
        className="hari-hx-wall absolute inset-0 -z-20 overflow-hidden"
      >
        <div
          className={cn(
            "absolute inset-0",
            WALL_CLASS[wall],
            glass === "frost" && "hari-hx-frost",
          )}
          style={
            wallPosition ? { backgroundPosition: wallPosition } : undefined
          }
        />
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-hx-shell" />

      {/* Title bar */}
      <header
        aria-hidden
        className="flex h-10 shrink-0 items-center gap-3 pl-3.5 text-[12.5px]"
      >
        <HariEmblem size={18} />
        <span className="font-medium">{title}</span>
        <span className="ml-auto flex items-center gap-1.5 rounded-[7px] bg-hx-raise px-2 py-0.5 text-[11.5px] text-hx-ink-2 ring-1 ring-hx-stroke">
          <span className="size-1.5 rounded-full bg-done" />
          rigorup-active
        </span>
        <span className="flex items-center gap-3 px-2 text-hx-ink-2 [&_svg]:size-[15px]">
          <Smartphone />
          <Bell />
        </span>
        <span className="flex h-full items-center text-hx-ink-2 [&_svg]:size-[14px]">
          <span className="grid h-full w-11 place-items-center">
            <Minus />
          </span>
          <span className="grid h-full w-11 place-items-center">
            <Square className="!size-[11px]" />
          </span>
          <span className="grid h-full w-11 place-items-center">
            <X />
          </span>
        </span>
      </header>

      {/* One frosted body: sidebar, inset card and status bar share a single sheet of glass. */}
      <div className="hari-hx-body flex min-h-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1">
          {layout === "classic" ? (
            <HarnessSidebar nav={nav} activeChat={activeChat} chats={chats} />
          ) : (
            <HarnessRail active={rail} />
          )}
          <main className="relative mr-2 min-w-0 flex-1 overflow-hidden rounded-[12px] bg-hx-card ring-1 ring-hx-stroke">
            {children}
          </main>
        </div>

        {/* Status bar */}
        <footer
          aria-hidden
          className="flex h-8 shrink-0 items-center gap-3 px-3.5 text-[11px] text-hx-ink-2"
        >
          <span className="tabular-nums">CPU 5.1% · 4.1 GiB · GPU 0.7%</span>
          <span className="ml-auto flex items-center gap-2 tabular-nums">
            <Usage name="Claude" left="72% left" time="3h 48m" fill="72%" />
            <Usage name="Codex" left="91% left" time="5d" fill="91%" />
            <Usage
              name="Antigravity"
              left="64% left"
              time="2h 10m"
              fill="64%"
              className="max-xl:hidden"
            />
            <Usage
              name="Cursor"
              left="80% left"
              time="12d"
              fill="80%"
              className="max-lg:hidden"
            />
            <Usage
              name="OpenCode"
              left="Free"
              time=""
              fill="100%"
              className="max-xl:hidden"
            />
          </span>
          <Moon className="size-3.5" />
          <span className="flex items-center gap-1.5">
            <SquareTerminal className="size-3.5" />
            Terminal
          </span>
        </footer>
      </div>
    </div>
  );
}
