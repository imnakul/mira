"use client";

import {
  ArrowUp,
  Check,
  ChevronDown,
  Clipboard,
  Diamond,
  Download,
  FileText,
  Globe,
  Hand,
  Minus,
  MousePointer2,
  Pencil,
  Square,
  SquareDashedMousePointer,
  Type,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../cn";
import { EASE, type InViewLoop, useStepper } from "../motion";
import { ProviderMark } from "../primitives/ProviderMark";
import { StatusRing } from "../primitives/StatusRing";

/*
 * Five focused demos, one feature and one motion each. All drawn at 620×440 inside a
 * Spotlight (which scales them). They animate only transform, opacity, clip-path and
 * stroke, and show their final frame with reduced motion.
 */

const ease = (curve: readonly number[]) => `cubic-bezier(${curve.join(",")})`;
export const OUT = ease(EASE.out);
export const IN_OUT = ease(EASE.inOut);

/** Transform + opacity transition, ease-out by default (entering), ease-in-out for moves. */
export function tx(ms = 240, delay = 0, curve = OUT): CSSProperties {
  return { transition: `transform ${ms}ms ${curve} ${delay}ms, opacity ${ms}ms ${curve} ${delay}ms` };
}

/** Shown: at rest. Hidden: 6px lower, transparent. */
export function rise(shown: boolean, ms = 320, delay = 0): CSSProperties {
  return { ...tx(ms, shown ? delay : 0), opacity: shown ? 1 : 0, transform: shown ? "translateY(0)" : "translateY(6px)" };
}

/** Pick the step: the live one, or the final frame for reduced motion. */
export function useScene(loop: InViewLoop, durations: readonly number[]): number {
  const [step] = useStepper(durations.length, 2000, loop.playing, durations);
  return loop.reduced ? durations.length - 1 : step;
}

export function Pane({ className, children, style }: { className?: string; children: ReactNode; style?: CSSProperties }): ReactNode {
  return (
    <div className={cn("hari-pane absolute overflow-hidden font-ui", className)} style={style}>
      {children}
    </div>
  );
}

/* ---------- 1. Agents: switch to another agent mid-chat ---------- */

const PICKER: { id: ProviderGlyphId; name: string; model: string }[] = [
  { id: "claude", name: "Claude Code", model: "Opus 5.5" },
  { id: "codex", name: "Codex CLI", model: "GPT-5.5" },
  { id: "cursor", name: "Cursor", model: "Composer" },
  { id: "grok", name: "Grok Build", model: "Grok 5" },
  { id: "opencode", name: "OpenCode", model: "Any model" },
];

const CLAUDE_REPLY = [
  "The redirect reads the old session cookie,",
  "so a fresh login still looks signed out.",
  "I'd clear it in auth/callback.ts.",
];

/** Steps: you ask · Claude answers · the picker opens · highlight moves to Codex · Codex carries on. */
export function AgentSwitchDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [500, 2300, 1000, 900, 3400]);
  const open = step === 2 || step === 3;
  const onCodex = step >= 3;
  const switched = step === 4;
  const current = switched ? PICKER[1] : PICKER[0];
  return (
    <Pane className="inset-x-[52px] top-[34px] bottom-[34px] flex flex-col">
      <div className="flex h-10 shrink-0 items-center gap-2 border-b border-white/8 px-4 text-ui-sm">
        <StatusRing status={switched ? "working" : "done"} size={12} decorative />
        <span className="font-medium">Fix the login redirect</span>
        <span className="ml-auto text-ui-xs text-stage-ink-3">acme-web</span>
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-4 pt-4 text-ui">
        <p className="ml-auto max-w-[72%] rounded-[10px] bg-white/10 px-3 py-2 text-stage-ink">Why does login send me back to /home?</p>
        <div className="flex gap-2.5">
          <ProviderMark id="claude" name="" size={16} />
          <div className="flex flex-col gap-0.5 text-stage-ink-2">
            {CLAUDE_REPLY.map((line, i) => (
              <span key={line} style={rise(step >= 1, 360, i * 420)}>
                {line}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 text-ui-xs text-stage-ink-3" style={rise(switched, 300)}>
          <span className="h-px flex-1 bg-white/10" />
          Continued with Codex · whole thread kept
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="flex gap-2.5" style={rise(switched, 360, 380)}>
          <ProviderMark id="codex" name="" size={16} />
          <span className="text-stage-ink-2">Clearing the cookie in callback.ts and adding a test.</span>
        </div>
      </div>
      <div className="relative m-3 mt-0 rounded-[12px] bg-[rgb(22_18_26/0.85)] p-2.5 ring-1 ring-white/9">
        <p className="px-1 text-ui text-stage-ink-3">Ask, build, / for commands, @ for references…</p>
        <div className="mt-2.5 flex items-center gap-1.5 text-ui-xs text-stage-ink-2">
          <span className="relative inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-1">
            <span className="grid">
              {PICKER.slice(0, 2).map((p) => (
                <span
                  key={p.id}
                  className="col-start-1 row-start-1 inline-flex items-center gap-1"
                  style={{
                    transition: `opacity 200ms ${OUT}, filter 200ms ${OUT}`,
                    opacity: current.id === p.id ? 1 : 0,
                    filter: current.id === p.id ? "blur(0)" : "blur(3px)",
                  }}
                >
                  <ProviderMark id={p.id} name="" size={11} />
                  {p.model} · {p.name.split(" ")[0]}
                </span>
              ))}
            </span>
            <ChevronDown className="size-2.5" />
          </span>
          <span className="rounded-md bg-white/6 px-1.5 py-1">Medium</span>
          <span className="rounded-md bg-white/6 px-1.5 py-1">Full access</span>
          <span className="ml-auto inline-flex size-6 items-center justify-center rounded-md bg-stage-ink text-stage">
            <ArrowUp className="size-3.5" />
          </span>
        </div>
        {/* The picker grows out of the model chip (origin-aware). */}
        <div
          className="absolute bottom-[46px] left-2.5 w-[210px] rounded-[10px] bg-[rgb(30_26_36/0.97)] p-1 shadow-float ring-1 ring-white/10"
          style={{
            ...tx(open ? 200 : 150),
            transformOrigin: "bottom left",
            opacity: open ? 1 : 0,
            transform: open ? "scale(1)" : "scale(0.96)",
          }}
        >
          <div className="relative">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-7 rounded-md bg-white/10"
              style={{ transition: `transform 320ms ${IN_OUT}`, transform: `translateY(${onCodex ? 28 : 0}px)` }}
            />
            {PICKER.map((p) => (
              <div key={p.id} className="relative flex h-7 items-center gap-2 px-2 text-ui-sm text-stage-ink">
                <ProviderMark id={p.id} name="" size={12} />
                {p.name}
                <span className="ml-auto text-ui-xs text-stage-ink-3">{p.model}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Pane>
  );
}

/* ---------- 2. Whiteboard: the agent draws the flow ---------- */

// Slightly wobbly, hand-drawn shapes (as the Whiteboard draws them).
const BOX = (x: number, y: number, w: number, h: number) =>
  `M${x + 3} ${y + 1} C${x + w * 0.4} ${y - 1} ${x + w * 0.7} ${y + 2} ${x + w - 2} ${y} C${x + w + 1} ${y + h * 0.4} ${x + w - 1} ${y + h * 0.7} ${x + w + 1} ${y + h - 2} C${x + w * 0.6} ${y + h + 1} ${x + w * 0.3} ${y + h - 1} ${x + 1} ${y + h + 1} C${x - 1} ${y + h * 0.6} ${x + 1} ${y + h * 0.3} ${x + 3} ${y + 1}`;
const ARROW = (x1: number, y: number, x2: number) =>
  `M${x1} ${y} C${x1 + 14} ${y - 4} ${x2 - 16} ${y + 3} ${x2} ${y} M${x2 - 8} ${y - 6} L${x2} ${y} L${x2 - 9} ${y + 5}`;

const SHAPES = [
  { d: BOX(24, 96, 92, 52), label: "Idea", at: [70, 128] as const, step: 1 },
  { d: ARROW(122, 122, 160), step: 2 },
  { d: BOX(166, 96, 92, 52), label: "Spec", at: [212, 128] as const, step: 2 },
  { d: ARROW(264, 122, 302), step: 3 },
  { d: BOX(308, 96, 92, 52), label: "Build", at: [354, 128] as const, step: 3 },
];

const TOOLS = [Hand, MousePointer2, Square, Diamond, Minus, Pencil, Type];

/** Steps: you ask · Idea · Spec · Build · a note lands. */
export function WhiteboardDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [1300, 800, 800, 800, 3200]);
  return (
    <Pane className="inset-x-[30px] top-[40px] bottom-[40px] flex">
      <div className="relative min-w-0 flex-1">
        <div className="absolute left-1/2 top-3 flex -translate-x-1/2 items-center gap-0.5 rounded-[9px] bg-white/8 p-1 ring-1 ring-white/8">
          {TOOLS.map((Icon, i) => (
            <span key={i} className={cn("inline-flex size-6 items-center justify-center rounded-md text-stage-ink-2", i === 2 && "bg-peacock-glow/20 text-peacock-glow")}>
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-white/8 px-2 py-1 text-ui-xs text-stage-ink-2">
          <Download className="size-3" />
          Export
        </span>
        <svg viewBox="0 0 424 280" className="absolute inset-x-0 bottom-0 h-[300px] w-full" fill="none" aria-hidden>
          {SHAPES.map((s, i) => (
            <g key={i}>
              <path
                d={s.d}
                pathLength={1}
                stroke="var(--color-stage-ink)"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: step >= s.step ? 0 : 1,
                  transition: step >= s.step ? `stroke-dashoffset 620ms ${OUT}` : "none",
                }}
              />
              {s.label ? (
                <text
                  x={s.at[0]}
                  y={s.at[1]}
                  textAnchor="middle"
                  className="font-note"
                  fontSize={17}
                  fill="var(--color-stage-ink)"
                  style={{ transition: `opacity 260ms ${OUT} 360ms`, opacity: step >= s.step ? 1 : 0 }}
                >
                  {s.label}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
        <div
          className="absolute bottom-[42px] left-[150px] w-[132px] -rotate-2 rounded-[4px] bg-[hsl(48_96%_80%)] px-2.5 py-2 font-note text-ui text-ink shadow-float"
          style={{ ...tx(260), transformOrigin: "top left", opacity: step >= 4 ? 1 : 0, transform: `rotate(-2deg) scale(${step >= 4 ? 1 : 0.94})` }}
        >
          Ship the first cut Friday
        </div>
      </div>
      <div className="flex w-[176px] shrink-0 flex-col gap-2.5 border-l border-white/8 p-3 text-ui-sm">
        <span className="text-ui-xs font-medium text-stage-ink-3">Agent</span>
        <p className="rounded-[8px] bg-white/10 px-2.5 py-1.5 text-stage-ink">Sketch the flow: idea, spec, build</p>
        <div className="flex items-center gap-1.5 text-stage-ink-2" style={rise(step >= 1, 280)}>
          <StatusRing status={step >= 4 ? "done" : "working"} size={11} decorative />
          <span className="grid">
            <span className="col-start-1 row-start-1" style={{ transition: `opacity 200ms ${OUT}`, opacity: step >= 4 ? 0 : 1 }}>
              Drawing the flow…
            </span>
            <span className="col-start-1 row-start-1" style={{ transition: `opacity 200ms ${OUT}`, opacity: step >= 4 ? 1 : 0 }}>
              3 boxes, 2 arrows, 1 note
            </span>
          </span>
        </div>
      </div>
    </Pane>
  );
}

/* ---------- 3. Browser: your dev servers, one click away ---------- */

const SERVERS = [
  { url: "localhost:5173", meta: "Running · vite" },
  { url: "localhost:3000", meta: "Running · node" },
  { url: "localhost:8080", meta: "Stopped" },
];

/** Steps: the address menu opens · highlight moves to :3000 · the page loads · pick the button · it lands in the chat. */
export function BrowserDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [900, 900, 900, 1100, 900, 3000]);
  const open = step === 1 || step === 2;
  const loaded = step >= 3;
  const picked = step >= 4;
  const landed = step === 5;
  return (
    <Pane className="inset-x-[44px] top-[30px] bottom-[30px] flex flex-col">
      <div className="relative flex h-10 shrink-0 items-center gap-2 border-b border-white/8 px-3">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
        </span>
        <span className={cn("ml-2 inline-flex h-6 w-[230px] items-center gap-1.5 rounded-md px-2 text-ui-xs text-stage-ink-2", open ? "bg-white/14" : "bg-white/8")}>
          <Globe className="size-3" />
          <span className="grid">
            {[SERVERS[0].url, SERVERS[1].url].map((u, i) => (
              <span key={u} className="col-start-1 row-start-1" style={{ transition: `opacity 200ms ${OUT}`, opacity: (loaded ? 1 : 0) === i ? 1 : 0 }}>
                {u}
              </span>
            ))}
          </span>
          <ChevronDown className="ml-auto size-3" />
        </span>
        <SquareDashedMousePointer className={cn("ml-auto size-4", picked ? "text-peacock-glow" : "text-stage-ink-3")} />
        <div
          className="absolute left-[78px] top-[36px] z-10 w-[260px] rounded-[10px] bg-[rgb(30_26_36/0.97)] p-1 shadow-float ring-1 ring-white/10"
          style={{ ...tx(open ? 200 : 150), transformOrigin: "top left", opacity: open ? 1 : 0, transform: open ? "scale(1)" : "scale(0.96)" }}
        >
          <div className="relative">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-8 rounded-md bg-white/10"
              style={{ transition: `transform 320ms ${IN_OUT}`, transform: `translateY(${step >= 2 ? 32 : 0}px)` }}
            />
            {SERVERS.map((s) => (
              <div key={s.url} className="relative flex h-8 items-center gap-2 px-2 text-ui-sm">
                <span className={cn("size-1.5 rounded-full", s.meta === "Stopped" ? "bg-white/25" : "bg-tint-green")} />
                <span className="font-code text-stage-ink">{s.url}</span>
                <span className="ml-auto text-ui-xs text-stage-ink-3">{s.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative min-h-0 flex-1">
        {/* :5173: a plain starter page. */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-stage-ink-3" style={{ transition: `opacity 240ms ${OUT}`, opacity: loaded ? 0 : 1 }}>
          <span className="text-ui">Vite + React</span>
          <span className="h-2 w-28 rounded-xs bg-white/8" />
        </div>
        {/* :3000: the app you're building. */}
        <div className="absolute inset-0 flex flex-col items-start gap-3 px-10 pt-9" style={rise(loaded, 320)}>
          <span className="h-2 w-16 rounded-xs bg-peacock-glow/50" />
          <span className="text-[22px] font-semibold leading-tight tracking-tight text-stage-ink">Plan your week in minutes</span>
          <span className="h-2 w-64 rounded-xs bg-white/10" />
          <span className="h-2 w-48 rounded-xs bg-white/10" />
          <span className="relative mt-2">
            <span className="inline-flex h-8 items-center rounded-md bg-stage-ink px-4 text-ui-sm font-medium text-stage">Start free</span>
            <span
              aria-hidden
              className="absolute -inset-1.5 rounded-[9px] ring-2 ring-peacock-glow"
              style={{ ...tx(200), opacity: picked ? 1 : 0, transform: picked ? "scale(1)" : "scale(1.06)" }}
            />
            <span
              className="absolute -top-6 left-0 rounded bg-peacock-glow px-1.5 py-0.5 font-code text-ui-xs text-stage"
              style={rise(picked, 200, 120)}
            >
              button.cta
            </span>
          </span>
        </div>
      </div>
      <div className="m-3 mt-0 flex items-center gap-2 rounded-[12px] bg-[rgb(22_18_26/0.85)] p-2 ring-1 ring-white/9 text-ui-xs text-stage-ink-3">
        <span
          className="inline-flex items-center gap-1 rounded-sm bg-peacock-glow/15 px-1.5 py-0.5 font-code text-peacock-glow ring-1 ring-peacock-glow/30"
          style={{ ...tx(landed ? 420 : 160, 0, IN_OUT), opacity: landed ? 1 : 0, transform: landed ? "translate(0,0)" : "translate(40px,-120px) scale(0.9)" }}
        >
          <SquareDashedMousePointer className="size-3" />
          button.cta
        </span>
        <span className="truncate">Make this button match the brand colour</span>
        <span className="ml-auto inline-flex size-6 items-center justify-center rounded-md bg-stage-ink text-stage">
          <ArrowUp className="size-3.5" />
        </span>
      </div>
    </Pane>
  );
}

/* ---------- 4. Activity: your day, written down for you ---------- */

const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
// Bars as [start, length] in hours from 9:00.
const LANES: { name: string; bars: [number, number][]; tone: string }[] = [
  { name: "You", bars: [[0.2, 2.4], [3.6, 1.6], [5.8, 2.6]], tone: "bg-tint-blue" },
  { name: "Agents", bars: [[0.6, 3.6], [4.4, 4.8]], tone: "bg-peacock-glow" },
  { name: "Meetings", bars: [[2.8, 0.8], [6.2, 0.6]], tone: "bg-tint-purple" },
  { name: "Phone", bars: [[3.4, 0.5], [7.4, 0.4]], tone: "bg-tint-amber" },
];

const STATS = [
  { label: "You active", value: "8h 49m" },
  { label: "Agents working", value: "19h 31m" },
  { label: "Prompts", value: "66" },
];

/** Steps: empty · the lanes fill hour by hour · a note is written for the hour. */
export function ActivityDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [500, 1500, 3600]);
  const filled = step >= 1;
  let i = 0;
  return (
    <Pane className="inset-x-[40px] top-[30px] bottom-[30px] flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2 text-ui-sm">
        <span className="font-medium">Today</span>
        <span className="ml-auto flex rounded-md bg-white/8 p-0.5 text-ui-xs text-stage-ink-2">
          <span className="rounded bg-white/12 px-2 py-0.5 text-stage-ink">Day</span>
          <span className="px-2 py-0.5">Week</span>
          <span className="px-2 py-0.5">Month</span>
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {STATS.map((s) => (
          <div key={s.label} className="rounded-[10px] bg-white/6 px-3 py-2 ring-1 ring-white/6">
            <p className="text-ui-xs text-stage-ink-2">{s.label}</p>
            <p className="text-[17px] font-semibold tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {LANES.map((lane) => (
          <div key={lane.name} className="flex items-center gap-2">
            <span className="w-14 shrink-0 text-ui-xs text-stage-ink-2">{lane.name}</span>
            <div className="relative h-4 flex-1 rounded-[4px] bg-white/4">
              {lane.bars.map(([start, len]) => {
                const delay = 70 * i++;
                return (
                  <span
                    key={start}
                    className={cn("absolute inset-y-0.5 origin-left rounded-[3px]", lane.tone)}
                    style={{
                      left: `${(start / 9.6) * 100}%`,
                      width: `${(len / 9.6) * 100}%`,
                      transition: filled ? `transform 520ms ${OUT} ${delay}ms, opacity 200ms ${OUT} ${delay}ms` : "none",
                      transform: filled ? "scaleX(1)" : "scaleX(0)",
                      opacity: filled ? 0.85 : 0,
                    }}
                  />
                );
              })}
            </div>
          </div>
        ))}
        <div className="ml-16 flex justify-between text-[9px] tabular-nums text-stage-ink-3">
          {HOURS.map((h) => (
            <span key={h}>{h}</span>
          ))}
        </div>
      </div>
      <div className="mt-auto rounded-[10px] bg-white/8 p-3 ring-1 ring-white/8" style={rise(step === 2, 380)}>
        <p className="flex items-center gap-1.5 text-ui-xs text-stage-ink-3">
          <FileText className="size-3" />
          11:00 – 12:00 · written by Hari
        </p>
        <p className="mt-1 text-ui text-stage-ink">Fixed the login redirect with Claude, reviewed two pull requests, and approved a deploy from your phone.</p>
      </div>
    </Pane>
  );
}

/* ---------- 5. Phone + Share: your computer in your pocket ---------- */

/** Steps: idle · a file lands in Share · it travels to the phone · the phone has it. */
export function PhoneShareDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [700, 900, 800, 3200]);
  const added = step >= 1;
  const flying = step === 2;
  const received = step === 3;
  return (
    <>
      <Pane className="left-[34px] top-[52px] bottom-[52px] w-[290px] flex flex-col gap-3 p-3.5">
        <div className="flex rounded-md bg-white/8 p-0.5 text-ui-xs text-stage-ink-3">
          {["Share", "Notifications", "Files"].map((t, i) => (
            <span key={t} className={cn("flex-1 rounded py-1 text-center", i === 0 && "bg-white/12 text-stage-ink")}>
              {t}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <ShareRow icon={<FileText className="size-3.5" />} name="design-review.pdf" meta="2.4 MB · just now" style={rise(added, 300)} accent />
          <ShareRow icon={<Globe className="size-3.5" />} name="github.com/acme/web/pull/42" meta="Link · 10:12" />
          <ShareRow icon={<Clipboard className="size-3.5" />} name="npm run deploy:staging" meta="Clipboard · 09:48" />
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-[10px] bg-[rgb(22_18_26/0.85)] p-2 text-ui-xs text-stage-ink-3 ring-1 ring-white/9">
          <span className="truncate">Text or a link for your phone…</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-1 text-stage-ink-2">
            <Clipboard className="size-3" />
            Clipboard
          </span>
        </div>
      </Pane>

      {/* The file travels from the PC to the phone (on-screen move: ease-in-out). */}
      <span
        aria-hidden
        className="absolute left-[60px] top-[118px] z-10 inline-flex items-center gap-1.5 rounded-md bg-paper px-2.5 py-1 text-ui-xs font-medium text-ink shadow-float"
        style={{
          transition: flying ? `transform 760ms ${IN_OUT}, opacity 160ms ${OUT}` : `opacity 160ms ${OUT}`,
          opacity: flying ? 1 : 0,
          transform: flying ? "translate(332px, 36px)" : "translate(0,0)",
        }}
      >
        <FileText className="size-3" />
        design-review.pdf
      </span>

      <div className="absolute right-[42px] top-[22px] h-[396px] w-[194px] rounded-[30px] bg-[rgb(8_9_11/0.96)] p-[6px] shadow-float ring-1 ring-white/12">
        <div className="relative flex size-full flex-col overflow-hidden rounded-[24px] bg-[rgb(20_18_26/0.92)] font-ui text-stage-ink">
          <div className="flex h-6 items-center justify-between px-4 text-[9px]">
            <span className="tabular-nums">10:42</span>
            <span aria-hidden className="size-2 rounded-full bg-black" />
            <span className="w-6" />
          </div>
          <div className="flex flex-col gap-2 px-2.5 pt-2">
            <p className="text-ui-sm font-semibold">From your PC</p>
            <div className="rounded-[10px] bg-white/8 p-2 ring-1 ring-white/8" style={rise(received, 320)}>
              <p className="flex items-center gap-1.5 text-ui-xs">
                <FileText className="size-3 text-peacock-glow" />
                design-review.pdf
              </p>
              <p className="mt-1 flex items-center gap-1 text-[9px] text-stage-ink-3">
                <Check className="size-2.5 text-tint-green" />
                Saved to Downloads
              </p>
            </div>
            <div className="rounded-[10px] bg-white/5 p-2 text-ui-xs text-stage-ink-2">github.com/acme/web/pull/42</div>
            <div className="rounded-[10px] bg-white/5 p-2 font-code text-[9px] text-stage-ink-2">npm run deploy:staging</div>
          </div>
        </div>
      </div>
    </>
  );
}

function ShareRow({ icon, name, meta, style, accent }: { icon: ReactNode; name: string; meta: string; style?: CSSProperties; accent?: boolean }): ReactNode {
  return (
    <div className={cn("flex items-center gap-2.5 rounded-[10px] px-2.5 py-2 ring-1", accent ? "bg-peacock-glow/10 ring-peacock-glow/25" : "bg-white/6 ring-white/6")} style={style}>
      <span className={cn("inline-flex size-7 items-center justify-center rounded-md bg-white/8", accent ? "text-peacock-glow" : "text-stage-ink-2")}>{icon}</span>
      <span className="min-w-0">
        <span className="block truncate text-ui-sm">{name}</span>
        <span className="block text-ui-xs text-stage-ink-2">{meta}</span>
      </span>
    </div>
  );
}
