"use client";

import { Crosshair, Globe, Lock, MousePointer2, Play, RotateCw, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";
import { useStepper } from "../motion";
import { StatusRing } from "../primitives/StatusRing";
import { useReveal } from "./Agent";

/* ------------------------------------------------------------------ */
/* Whiteboard: an agent sketches a flow, Excalidraw-style.            */
/* ------------------------------------------------------------------ */

const BOARD_SHAPES = [
  { x: 40, y: 60, w: 150, h: 64, label: "Visitor lands", tint: "var(--color-tint-blue)" },
  { x: 260, y: 60, w: 150, h: 64, label: "Sees one window", tint: "var(--color-tint-teal)" },
  { x: 480, y: 60, w: 150, h: 64, label: "Picks an agent", tint: "var(--color-tint-purple)" },
  { x: 260, y: 200, w: 150, h: 64, label: "Downloads", tint: "var(--color-tint-green)" },
] as const;

const BOARD_ARROWS = ["M192 92 C 214 88, 236 96, 256 92", "M412 92 C 434 88, 456 96, 476 92", "M554 126 C 540 190, 470 228, 414 230"] as const;

/** Rough rectangle path (slightly uneven corners), like a hand-drawn box. */
function roughRect(x: number, y: number, w: number, h: number): string {
  return `M${x + 3} ${y + 1} L${x + w - 2} ${y - 1} L${x + w + 1} ${y + h - 2} L${x + 1} ${y + h + 1} Z`;
}

export function WhiteboardView({ playing, className }: { playing: boolean; className?: string }): ReactNode {
  const shown = useReveal(BOARD_SHAPES.length + BOARD_ARROWS.length, playing, 650, 3000);
  return (
    <div className={cn("relative size-full overflow-hidden bg-[rgb(18_18_22/0.82)]", className)}>
      <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(255_255_255/0.35)_1px,transparent_1px)] [background-size:18px_18px]" />
      <svg viewBox="0 0 680 300" className="relative size-full" fill="none" aria-label="Whiteboard with a four-step flow">
        {BOARD_SHAPES.map((s, i) => {
          const on = shown > i * 2 || (i === 3 && shown > 5);
          return (
            <g key={s.label} className="transition-opacity duration-500" style={{ opacity: on ? 1 : 0 }}>
              <path d={roughRect(s.x, s.y, s.w, s.h)} stroke={s.tint} strokeWidth="2" fill={`color-mix(in oklab, ${s.tint} 14%, transparent)`} />
              <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 6} textAnchor="middle" className="fill-stage-ink font-note" fontSize="16">
                {s.label}
              </text>
            </g>
          );
        })}
        {BOARD_ARROWS.map((d, i) => {
          const on = shown > i * 2 + 1;
          return (
            <path
              key={d}
              d={d}
              stroke="rgb(233 235 238 / 0.75)"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              style={{ strokeDashoffset: on ? 0 : 1, transition: "stroke-dashoffset 600ms var(--ease-out)" }}
            />
          );
        })}
      </svg>
      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-black/40 px-2.5 py-1 text-ui-xs text-stage-ink-2 ring-1 ring-white/10">
        <MousePointer2 className="size-3 text-tint-coral" fill="currentColor" />
        Claude is drawing
      </span>
      <span className="absolute left-4 top-4 rounded-md bg-white/7 px-2 py-0.5 font-note text-ui text-stage-ink-2">Landing flow</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Browser: pick an element on the page, it lands in the composer.    */
/* ------------------------------------------------------------------ */

export function BrowserView({ playing, className }: { playing: boolean; className?: string }): ReactNode {
  const [step] = useStepper(4, 1300, playing);
  const picking = playing ? step >= 1 : true;
  const picked = playing ? step >= 2 : true;
  return (
    <div className={cn("flex size-full flex-col overflow-hidden bg-[rgb(18_18_22/0.82)]", className)}>
      <div className="flex h-9 shrink-0 items-center gap-2 border-b border-white/6 px-3 text-stage-ink-3">
        <RotateCw className="size-3" />
        <span className="flex flex-1 items-center gap-1.5 rounded-md bg-white/6 px-2.5 py-1 text-ui-sm text-stage-ink-2">
          <Lock className="size-2.5" /> localhost:3000
        </span>
        <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-1 text-ui-xs transition-colors duration-200", picking ? "bg-peacock-glow/20 text-peacock-glow" : "bg-white/6")}>
          <Crosshair className="size-3" /> Pick
        </span>
      </div>
      <div className="relative flex-1 bg-pearl p-6 text-ink">
        <div className="mx-auto flex max-w-[440px] flex-col items-center gap-3 text-center">
          <span className="h-2.5 w-24 rounded-xs bg-ink/10" />
          <span className="text-[22px] font-semibold leading-tight tracking-tight">Plan your week in one place</span>
          <span className="h-2 w-64 rounded-xs bg-ink/8" />
          <span className="h-2 w-52 rounded-xs bg-ink/8" />
          <span
            className={cn(
              "relative mt-2 rounded-lg bg-ink px-4 py-2 text-[12px] font-medium text-pearl transition-[box-shadow] duration-200",
              picking && "shadow-[0_0_0_2px_var(--color-peacock-glow),0_0_0_6px_rgb(59_179_172/0.25)]",
            )}
          >
            Get started
            {picking ? (
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-peacock px-1.5 py-0.5 font-code text-[9px] text-white">
                button.cta
              </span>
            ) : null}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3 rounded-[10px] bg-stage p-2.5 text-stage-ink-3 ring-1 ring-white/10">
          <div className="mb-1.5 flex gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-sm bg-peacock-glow/15 px-1.5 py-0.5 font-code text-[10px] text-peacock-glow ring-1 ring-peacock-glow/30 transition-[opacity,transform] duration-300",
                picked ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              <Crosshair className="size-2.5" /> button.cta
            </span>
          </div>
          <p className="text-ui-sm">{picked ? "Make this button match the brand colour" : "Ask, build, / for commands…"}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Activity: the day, from the computer and the phone, with AI notes. */
/* ------------------------------------------------------------------ */

const ACTIVITY_ROWS = [
  { app: "Hari", tint: "var(--color-tint-teal)", blocks: [[0.02, 0.18], [0.24, 0.42], [0.55, 0.78]] },
  { app: "Browser", tint: "var(--color-tint-blue)", blocks: [[0.18, 0.24], [0.42, 0.5], [0.78, 0.86]] },
  { app: "Terminal", tint: "var(--color-tint-slate)", blocks: [[0.3, 0.36], [0.62, 0.7]] },
  { app: "Phone", tint: "var(--color-tint-purple)", blocks: [[0.12, 0.14], [0.5, 0.55], [0.88, 0.94]] },
] as const;

const ACTIVITY_NOTES = [
  { time: "09:00", text: "Planned the landing page; four agents on the hero." },
  { time: "11:00", text: "Reviewed the bento tiles, approved two runs from the phone." },
  { time: "14:00", text: "Fixed the marquee seam; read the motion guides." },
] as const;

export function ActivityView({ playing, className }: { playing: boolean; className?: string }): ReactNode {
  const shown = useReveal(ACTIVITY_NOTES.length, playing, 1100, 2800);
  return (
    <div className={cn("flex size-full flex-col gap-4 overflow-hidden bg-[rgb(18_18_22/0.82)] p-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-ui font-medium text-stage-ink">Today</p>
        <p className="font-code text-ui-xs text-stage-ink-3">7h 42m active · 3 devices</p>
      </div>
      <div className="flex flex-col gap-2">
        <div className="ml-[72px] flex justify-between font-code text-ui-xs text-stage-ink-3">
          {["09", "11", "13", "15", "17"].map((h) => (
            <span key={h}>{h}:00</span>
          ))}
        </div>
        {ACTIVITY_ROWS.map((row) => (
          <div key={row.app} className="flex items-center gap-2">
            <span className="w-16 shrink-0 text-right text-ui-xs text-stage-ink-2">{row.app}</span>
            <div className="relative h-5 flex-1 rounded-md bg-white/4">
              {row.blocks.map(([a, b]) => (
                <span
                  key={a}
                  className="absolute inset-y-0.5 rounded-[4px]"
                  style={{ left: `${a * 100}%`, width: `${(b - a) * 100}%`, background: `color-mix(in oklab, ${row.tint} 70%, transparent)` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2 border-t border-white/6 pt-3">
        <p className="flex items-center gap-1.5 text-ui-xs text-stage-ink-3">
          <Sparkles className="size-3 text-peacock-glow" /> Hourly notes
        </p>
        {ACTIVITY_NOTES.map((note, i) => (
          <p
            key={note.time}
            className="flex gap-3 text-ui-sm transition-[opacity,transform] duration-500"
            style={{ opacity: i < shown ? 1 : 0, transform: i < shown ? "none" : "translateY(4px)" }}
          >
            <span className="shrink-0 font-code text-stage-ink-3">{note.time}</span>
            <span className="text-stage-ink-2">{note.text}</span>
          </p>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tasks: a ClickUp board; a task moves and starts a session.         */
/* ------------------------------------------------------------------ */

const TASK_COLUMNS = ["To do", "In progress", "Done"] as const;

export function TasksView({ playing, className }: { playing: boolean; className?: string }): ReactNode {
  const [step] = useStepper(4, 1500, playing);
  const moved = playing ? step >= 1 : true;
  const started = playing ? step >= 2 : true;
  const cards: Record<(typeof TASK_COLUMNS)[number], ReactNode[]> = {
    "To do": [
      <TaskCard key="a" id="CU-418" title="Share panel: resumable uploads" tint="var(--color-tint-amber)" />,
      ...(moved ? [] : [<TaskCard key="m" id="CU-421" title="Hero: four agents loop" tint="var(--color-tint-purple)" highlight />]),
    ],
    "In progress": [
      ...(moved ? [<TaskCard key="m" id="CU-421" title="Hero: four agents loop" tint="var(--color-tint-purple)" highlight running={started} />] : []),
      <TaskCard key="b" id="CU-409" title="Marquee pauses on hover" tint="var(--color-tint-teal)" />,
    ],
    Done: [<TaskCard key="c" id="CU-402" title="Wake-on-LAN from the phone" tint="var(--color-tint-green)" done />],
  };
  return (
    <div className={cn("grid size-full grid-cols-3 gap-3 overflow-hidden bg-[rgb(18_18_22/0.82)] p-4", className)}>
      {TASK_COLUMNS.map((col) => (
        <div key={col} className="flex flex-col gap-2 rounded-[10px] bg-white/3 p-2">
          <p className="flex items-center justify-between px-1 text-ui-xs text-stage-ink-3">
            {col} <span className="font-code">{cards[col].length}</span>
          </p>
          {cards[col]}
        </div>
      ))}
    </div>
  );
}

function TaskCard({ id, title, tint, highlight, running, done }: { id: string; title: string; tint: string; highlight?: boolean; running?: boolean; done?: boolean }): ReactNode {
  return (
    <div className={cn("hari-enter flex flex-col gap-1.5 rounded-[8px] bg-white/6 p-2.5 ring-1", highlight ? "ring-peacock-glow/40" : "ring-white/6")}>
      <p className="flex items-center gap-1.5 font-code text-ui-xs text-stage-ink-3">
        <span className="size-1.5 rounded-full" style={{ background: tint }} />
        {id}
      </p>
      <p className={cn("text-ui-sm leading-snug", done ? "text-stage-ink-3 line-through" : "text-stage-ink")}>{title}</p>
      {highlight ? (
        <span className={cn("inline-flex w-fit items-center gap-1 rounded-md px-1.5 py-0.5 text-ui-xs", running ? "bg-working/15 text-working" : "bg-white/8 text-stage-ink-2")}>
          {running ? <StatusRing status="working" size={10} decorative /> : <Play className="size-2.5" />}
          {running ? "Session running" : "Start session"}
        </span>
      ) : null}
    </div>
  );
}

/** A plain browser page frame (for Aside/Browser tiles). */
export function BrowserChrome({ url, children, className }: { url: string; children: ReactNode; className?: string }): ReactNode {
  return (
    <div className={cn("flex size-full flex-col overflow-hidden rounded-[10px] bg-[rgb(18_18_22/0.85)] ring-1 ring-white/8", className)}>
      <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-white/6 px-2.5 text-stage-ink-3">
        <Globe className="size-3" />
        <span className="truncate text-ui-xs">{url}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}
