"use client";

import { ArrowRight, Check, FileText, Link2, MousePointer2 } from "lucide-react";
import * as m from "motion/react-m";
import type { CSSProperties, ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { EASE } from "../../motion";
import { ProviderMark } from "../../primitives/ProviderMark";
import { ScaleFrame } from "../../primitives/ScaleFrame";
import { type AgentStatus, StatusRing } from "../../primitives/StatusRing";
import { roughRect } from "../harness/parts";

/**
 * Feature visuals for the Visual cards: abstract pictures of what a feature does, not the
 * app itself. Drawn at 560×300 in page colours (both page tones), faded at every edge,
 * and played once when they come into view.
 */
const W = 560;
const H = 300;

function Frame({ children }: { children: ReactNode }): ReactNode {
  return (
    <div aria-hidden className="hari-fade-soft absolute inset-x-0 top-0 bottom-24 flex items-center justify-center px-6 pt-6 md:bottom-28">
      <div className="w-full max-w-[680px]">
        <ScaleFrame width={W} height={H} max={1.2}>
          <div className="relative font-ui text-ink" style={{ width: W, height: H }}>
            {children}
          </div>
        </ScaleFrame>
      </div>
    </div>
  );
}

/** Rises into place once, with an optional stagger. */
function Rise({ children, i = 0, className, style }: { children: ReactNode; i?: number; className?: string; style?: CSSProperties }): ReactNode {
  return (
    <m.div
      initial={{ opacity: 0, transform: "translate3d(0, 8px, 0)" }}
      whileInView={{ opacity: 1, transform: "translate3d(0, 0, 0)" }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: EASE.out }}
      className={className}
      style={style}
    >
      {children}
    </m.div>
  );
}

/** An SVG stroke that draws itself in once. */
function Draw({ d, className, delay = 0, dash }: { d: string; className?: string; delay?: number; dash?: string }): ReactNode {
  return (
    <m.path
      d={d}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
      className={className}
      initial={dash ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
      whileInView={dash ? { opacity: 1 } : { pathLength: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay: 0.2 + delay, ease: EASE.out }}
    />
  );
}

function Mark({ id, name, size = 56 }: { id: ProviderGlyphId; name: string; size?: number }): ReactNode {
  return (
    <span className="grid shrink-0 place-items-center rounded-full bg-lift text-ink shadow-soft" style={{ width: size, height: size }}>
      <ProviderMark id={id} name={name} size={Math.round(size * 0.44)} />
    </span>
  );
}

function Bar({ className, w }: { className?: string; w: string }): ReactNode {
  return <span className={cn("block h-1.5 rounded-full bg-ink/10", className)} style={{ width: w }} />;
}

/* ---------- One window ---------- */

/** One thread as a waveform: Claude's messages, a hand-off, then Codex's, unbroken. */
export function AgentsVisual(): ReactNode {
  const heights = [18, 34, 22, 48, 30, 62, 26, 40, 56, 20, 36, 70, 28, 44, 24, 52, 32, 60, 22, 38, 46, 26, 58, 30];
  return (
    <Frame>
      <div className="absolute inset-x-0 top-[78px] flex items-center gap-4">
        <Rise>
          <Mark id="claude" name="Claude" />
        </Rise>
        <div className="flex h-[120px] flex-1 items-center gap-3">
          {[heights.slice(0, 10), heights.slice(14)].map((group, g) => (
            <div key={g} className="flex flex-1 items-center justify-between">
              {group.map((h, i) => (
                <Rise key={i} i={(g * 14 + i) * 0.35}>
                  <span className={cn("block w-[5px] rounded-full", g === 0 ? "bg-tint-coral/70" : "bg-ink/35")} style={{ height: h }} />
                </Rise>
              ))}
            </div>
          )).flatMap((el, g) =>
            g === 0
              ? [
                  el,
                  <Rise key="chip" i={5}>
                    <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-lift px-3 py-1.5 text-ui-sm text-ink-2 shadow-soft">
                      <ArrowRight className="size-3" /> Continued with Codex
                    </span>
                  </Rise>,
                ]
              : [el],
          )}
        </div>
        <Rise i={8}>
          <Mark id="codex" name="Codex" />
        </Rise>
      </div>
      <div className="absolute inset-x-0 top-[214px] flex justify-between text-ui-sm text-ink-3">
        <span>Claude · 12 messages</span>
        <span className="font-medium text-ink-2">1 thread</span>
        <span>Codex · picks up at 13</span>
      </div>
    </Frame>
  );
}

/** Idea → Spec → Build, drawn by hand, with the agent's cursor finishing the last box. */
export function WhiteboardVisual(): ReactNode {
  const boxes = [
    { x: 14, y: 96, w: 140, label: "Idea", tone: "stroke-tint-amber" },
    { x: 206, y: 96, w: 148, label: "Spec", tone: "stroke-tint-blue" },
    { x: 404, y: 96, w: 140, label: "Build", tone: "stroke-tint-green" },
  ];
  return (
    <Frame>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0">
        {boxes.map((b, i) => (
          <g key={b.label}>
            <Draw d={roughRect(b.x, b.y, b.w, 84, i + 1)} className={b.tone} delay={i * 0.35} dash={i === 2 ? "7 8" : undefined} />
            <Draw d={roughRect(b.x + 2, b.y - 1, b.w - 3, 85, i + 3.1)} className={cn(b.tone, "opacity-40")} delay={i * 0.35 + 0.1} />
            <text x={b.x + b.w / 2} y={b.y + 50} textAnchor="middle" className="fill-ink font-note text-[22px]">
              {b.label}
            </text>
          </g>
        ))}
        <Draw d="M160 138 C 176 130, 188 134, 200 138 M190 130 L 201 138 L 190 146" className="stroke-ink-3 [stroke-width:1.8]" delay={0.3} />
        <Draw d="M360 138 C 376 130, 388 134, 398 138 M388 130 L 399 138 L 388 146" className="stroke-ink-3 [stroke-width:1.8]" delay={0.65} />
        <text x={196} y={236} className="fill-ink-3 font-note text-[15px]">
          the agent draws along
        </text>
        <Draw d="M368 230 C 410 232, 446 216, 466 192" className="stroke-ink-3 [stroke-width:1.4]" delay={1} />
      </svg>
      <Rise i={10} className="absolute left-[470px] top-[168px]">
        <MousePointer2 className="size-5 fill-tint-coral stroke-paper" />
        <span className="ml-4 mt-0.5 block w-fit rounded-[6px] bg-tint-coral px-2 py-0.5 text-ui-xs font-medium text-white">Claude</span>
      </Rise>
    </Frame>
  );
}

/** Your dev servers as type, and one element picked straight into the composer. */
export function BrowserVisual(): ReactNode {
  return (
    <Frame>
      <Rise className="absolute inset-x-0 top-[18px] flex justify-center gap-5 text-ui-sm text-ink-3">
        {[":3000 api", ":5173 web", ":6006 storybook"].map((s, i) => (
          <span key={s} className={cn("flex items-center gap-1.5 font-code", i === 1 && "text-ink")}>
            <span className="size-1.5 rounded-full bg-done" />
            {s}
          </span>
        ))}
      </Rise>
      <Rise i={1} className="absolute inset-x-0 top-[52px] text-center font-code text-[46px] font-medium tracking-[-0.04em]">
        localhost<span className="text-ink-3">:5173</span>
      </Rise>
      <Rise i={3} className="absolute left-[150px] top-[150px]">
        <span className="relative block">
          <span className="block rounded-[9px] bg-ink px-5 py-2.5 text-small font-medium text-paper">Save changes</span>
          <span className="absolute -inset-2 rounded-[13px] border-[1.5px] border-dashed border-tint-blue" />
          <MousePointer2 className="absolute -bottom-4 right-2 size-5 fill-ink stroke-paper" />
        </span>
      </Rise>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0">
        <Draw d="M300 172 C 340 172, 350 230, 330 244" className="stroke-tint-blue [stroke-width:1.5]" delay={0.6} dash="3 5" />
      </svg>
      <Rise i={7} className="absolute left-[236px] top-[244px]">
        <span className="flex items-center gap-2 rounded-full bg-lift px-3.5 py-2 text-ui text-ink-2 shadow-soft">
          <MousePointer2 className="size-3.5 text-tint-blue" />
          <span className="font-code text-tint-blue">{"<button>"}</span> added to your message
        </span>
      </Rise>
    </Frame>
  );
}

/** A day on a ruler: one big number, then you, your agents and your phone hour by hour. */
export function ActivityVisual(): ReactNode {
  const lanes: ReadonlyArray<{ name: string; tone: string; spans: ReadonlyArray<[number, number]> }> = [
    { name: "You", tone: "bg-tint-teal", spans: [[9.1, 11.6], [12.4, 13.2], [14, 17.8], [18.6, 20.1]] },
    { name: "Agents", tone: "bg-tint-purple", spans: [[9.6, 10.4], [14.6, 16.1], [21, 23.4]] },
    { name: "Phone", tone: "bg-tint-rose", spans: [[8.2, 8.6], [13.2, 13.7], [20.4, 20.8]] },
  ];
  return (
    <Frame>
      <Rise className="absolute left-0 top-[6px]">
        <div className="text-ui-sm text-ink-3">You, today</div>
        <div className="text-[64px] font-semibold leading-none tracking-[-0.045em] tabular-nums">
          8h <span className="text-ink-3">49m</span>
        </div>
      </Rise>
      <div className="absolute inset-x-0 top-[128px]">
        <div className="relative mb-3 h-3">
          {Array.from({ length: 25 }, (_, h) => (
            <span key={h} className={cn("absolute bottom-0 w-px bg-ink/15", h % 6 === 0 ? "h-3" : "h-1.5")} style={{ left: `${(h / 24) * 100}%` }} />
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          {lanes.map((lane, li) => (
            <div key={lane.name} className="relative h-4">
              {lane.spans.map(([a, b], i) => (
                <m.span
                  key={a}
                  className={cn("absolute inset-y-0 origin-left rounded-full", lane.tone)}
                  style={{ left: `${(a / 24) * 100}%`, width: `${((b - a) / 24) * 100}%` }}
                  initial={{ opacity: 0, transform: "scaleX(0.2)" }}
                  whileInView={{ opacity: 1, transform: "scaleX(1)" }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: 0.25 + li * 0.12 + i * 0.05, ease: EASE.out }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between font-code text-ui-xs text-ink-3">
          {["00", "06", "12", "18", "24"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="mt-2 flex gap-4 text-ui-sm text-ink-2">
          {lanes.map((l) => (
            <span key={l.name} className="flex items-center gap-1.5">
              <span className={cn("size-2 rounded-full", l.tone)} />
              {l.name}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** Computer and phone, with a file going one way and a link coming back. */
export function PhoneVisual(): ReactNode {
  return (
    <Frame>
      <Rise className="absolute left-[24px] top-[60px]">
        <span className="block h-[132px] w-[208px] rounded-[14px] bg-lift p-2 shadow-soft">
          <span className="block size-full rounded-[8px] bg-pearl-3" />
        </span>
        <span className="mx-auto mt-1.5 block h-1.5 w-[240px] -translate-x-4 rounded-full bg-ink/10" />
      </Rise>
      <Rise i={2} className="absolute right-[36px] top-[26px]">
        <span className="relative block h-[200px] w-[100px] rounded-[22px] bg-lift p-1.5 shadow-soft">
          <span className="flex size-full flex-col gap-1.5 rounded-[17px] bg-pearl-3 p-1.5 pt-5">
            <span className="rounded-[9px] bg-lift p-1.5 text-[8px] leading-tight text-ink-2 shadow-soft">
              <span className="block font-medium text-ink">Claude needs you</span>
              <span className="mt-1 flex gap-1">
                <span className="flex-1 rounded-[5px] bg-tint-blue py-0.5 text-center text-white">Approve</span>
                <span className="flex-1 rounded-[5px] bg-ink/8 py-0.5 text-center">Deny</span>
              </span>
            </span>
          </span>
        </span>
      </Rise>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0">
        <Draw d="M240 110 C 300 40, 370 40, 412 80" className="stroke-ink-3 [stroke-width:1.5]" dash="2 6" delay={0.3} />
        <Draw d="M412 200 C 370 250, 300 250, 240 200" className="stroke-ink-3 [stroke-width:1.5]" dash="2 6" delay={0.5} />
      </svg>
      <Rise i={5} className="absolute left-[262px] top-[32px]">
        <span className="flex items-center gap-1.5 rounded-full bg-lift px-3 py-1.5 text-ui-sm text-ink-2 shadow-soft">
          <FileText className="size-3.5 text-tint-coral" /> design-spec.pdf
        </span>
      </Rise>
      <Rise i={7} className="absolute left-[268px] top-[226px]">
        <span className="flex items-center gap-1.5 rounded-full bg-lift px-3 py-1.5 text-ui-sm text-ink-2 shadow-soft">
          <Link2 className="size-3.5 text-tint-blue" /> pull/482
        </span>
      </Rise>
    </Frame>
  );
}

/* ---------- Many agents ---------- */

const SCREENS: ReadonlyArray<{ status: AgentStatus; id: ProviderGlyphId; name: string }> = [
  { status: "working", id: "claude", name: "Claude" },
  { status: "needs", id: "codex", name: "Codex" },
  { status: "done", id: "cursor", name: "Cursor" },
  { status: "working", id: "opencode", name: "OpenCode" },
  { status: "working", id: "grok", name: "Grok" },
  { status: "idle", id: "antigravity", name: "Antigravity" },
  { status: "done", id: "claude", name: "Claude" },
  { status: "needs", id: "codex", name: "Codex" },
];

/** Eight chats in a grid, each with its status ring: working, needs you, done. */
export function FocusVisual(): ReactNode {
  return (
    <Frame>
      <div className="absolute inset-x-6 top-[10px] grid grid-cols-4 gap-3">
        {SCREENS.map((s, i) => (
          <Rise key={i} i={i}>
            <div className={cn("flex h-[118px] flex-col gap-2 rounded-[14px] bg-lift p-3 shadow-soft", s.status === "needs" && "ring-1 ring-needs/60")}>
              <div className="flex items-center justify-between">
                <ProviderMark id={s.id} name={s.name} size={14} />
                <StatusRing status={s.status} size={14} decorative />
              </div>
              <Bar w="80%" />
              <Bar w="56%" />
              <Bar w="68%" className={s.status === "working" ? "bg-working/40" : undefined} />
            </div>
          </Rise>
        ))}
      </div>
    </Frame>
  );
}

/** Four columns that fill themselves: draft, in progress, needs you, done. */
export function BoardVisual(): ReactNode {
  const cols: ReadonlyArray<{ name: string; status: AgentStatus; n: number }> = [
    { name: "Draft", status: "idle", n: 2 },
    { name: "In progress", status: "working", n: 3 },
    { name: "Needs you", status: "needs", n: 2 },
    { name: "Done", status: "done", n: 4 },
  ];
  return (
    <Frame>
      <div className="absolute inset-x-2 top-0 grid grid-cols-4 gap-4">
        {cols.map((c, ci) => (
          <div key={c.name} className="flex flex-col gap-2.5">
            <Rise i={ci} className="flex items-center gap-2 text-ui text-ink-2">
              <StatusRing status={c.status} size={13} decorative />
              <span className="font-medium text-ink">{c.name}</span>
              <span className="text-ink-3">{c.n}</span>
            </Rise>
            {Array.from({ length: c.n }, (_, i) => (
              <Rise key={i} i={ci + i * 1.5 + 1}>
                <div className={cn("flex flex-col gap-1.5 rounded-[12px] bg-lift p-3 shadow-soft", c.status === "needs" && "ring-1 ring-needs/60")}>
                  <Bar w="78%" className="bg-ink/16" />
                  <Bar w="52%" />
                  {c.status === "done" ? <Check className="mt-0.5 size-3.5 text-done" /> : null}
                </div>
              </Rise>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** One lead agent that branches into four helpers. */
export function OrchestratorVisual(): ReactNode {
  const helpers: ReadonlyArray<{ id: ProviderGlyphId; name: string; role: string; status: AgentStatus; x: number }> = [
    { id: "codex", name: "Codex", role: "API", status: "done", x: 70 },
    { id: "claude", name: "Claude", role: "Button", status: "working", x: 210 },
    { id: "opencode", name: "OpenCode", role: "Tests", status: "working", x: 350 },
    { id: "cursor", name: "Cursor", role: "Docs", status: "idle", x: 490 },
  ];
  return (
    <Frame>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="absolute inset-0">
        {helpers.map((h, i) => (
          <Draw key={h.role} d={`M280 86 C 280 140, ${h.x} 130, ${h.x} 178`} className="stroke-ink/20 [stroke-width:1.5]" delay={0.2 + i * 0.1} />
        ))}
      </svg>
      <Rise className="absolute left-1/2 top-[10px] flex -translate-x-1/2 flex-col items-center gap-1.5">
        <Mark id="claude" name="Claude" size={60} />
        <span className="text-ui-sm font-medium">Lead</span>
      </Rise>
      {helpers.map((h, i) => (
        <Rise key={h.role} i={4 + i} className="absolute top-[180px] flex -translate-x-1/2 flex-col items-center gap-1.5" style={{ left: h.x }}>
          <span className="relative">
            <Mark id={h.id} name={h.name} size={46} />
            <span className="absolute -bottom-0.5 -right-0.5 rounded-full bg-lift p-0.5">
              <StatusRing status={h.status} size={13} decorative />
            </span>
          </span>
          <span className="text-ui-sm text-ink-2">{h.role}</span>
        </Rise>
      ))}
    </Frame>
  );
}

/** A schedule dial: the Sakha wakes at 7:30, with what it remembers about you around it. */
export function MonosVisual(): ReactNode {
  const r = 104;
  const angle = (7.5 / 24) * Math.PI * 2 - Math.PI / 2;
  const dot = { x: 150 + r * Math.cos(angle), y: 150 + r * Math.sin(angle) };
  return (
    <Frame>
      <div className="absolute left-[130px] top-0 size-[300px]">
        <svg width="300" height="300" viewBox="0 0 300 300" className="absolute inset-0">
          {Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const long = i % 12 === 0;
            const r1 = long ? 112 : 116;
            return (
              <line
                key={i}
                x1={150 + r1 * Math.cos(a)}
                y1={150 + r1 * Math.sin(a)}
                x2={150 + 122 * Math.cos(a)}
                y2={150 + 122 * Math.sin(a)}
                className={long ? "stroke-ink/30" : "stroke-ink/12"}
                strokeWidth={1.2}
              />
            );
          })}
          <circle cx="150" cy="150" r={r} className="fill-none stroke-hairline" strokeWidth={1} />
          <Draw d={`M150 ${150 - r} A ${r} ${r} 0 0 1 ${dot.x} ${dot.y}`} className="stroke-tint-amber [stroke-width:3]" />
          <circle cx={dot.x} cy={dot.y} r="7" className="fill-tint-amber" />
          <circle cx={dot.x} cy={dot.y} r="13" className="fill-tint-amber/20" />
        </svg>
        <Rise i={2} className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[52px] font-semibold leading-none tracking-[-0.04em] tabular-nums">7:30</span>
          <span className="mt-1 text-ui text-ink-3">every morning</span>
        </Rise>
      </div>
      {[
        { t: "reads Postgres news", x: 0, y: 40 },
        { t: "skips crypto", x: 18, y: 200 },
        { t: "links first", x: 440, y: 70 },
        { t: "sends to your phone", x: 420, y: 220 },
      ].map((c, i) => (
        <Rise key={c.t} i={4 + i} className="absolute" style={{ left: c.x, top: c.y }}>
          <span className="block whitespace-nowrap rounded-full bg-lift px-3 py-1.5 text-ui-sm text-ink-2 shadow-soft">{c.t}</span>
        </Rise>
      ))}
    </Frame>
  );
}

/** The raw terminal behind, and the same session as a calm chat in front. */
export function InteractiveVisual(): ReactNode {
  return (
    <Frame>
      <Rise className="absolute left-0 top-[16px] h-[220px] w-[300px] rotate-[-3deg] rounded-[14px] bg-stage p-4 font-code text-[10.5px] leading-[1.7] text-stage-ink-2 shadow-float">
        <div className="text-stage-ink">$ claude</div>
        <div>&gt; run the tests, then push</div>
        <div className="text-working">⏺ Bash(npm test)</div>
        <div>  ⎿ Test files 12 passed (12)</div>
        <div>  ⎿ Tests 42 passed · 3.1s</div>
        <div className="text-needs">? Allow git push origin fix/redirect</div>
        <div>  1. Yes  2. Always  3. No</div>
        <div className="text-stage-ink-3">▌</div>
      </Rise>
      <Rise i={4} className="absolute right-0 top-[52px] flex w-[290px] flex-col gap-2.5 rounded-[16px] bg-lift p-4 shadow-float">
        <span className="ml-auto rounded-[12px] rounded-br-[4px] bg-pearl-3 px-3 py-1.5 text-ui">Run the tests, then push</span>
        <span className="flex items-center gap-1.5 text-ui text-ink-2">
          <Check className="size-3.5 text-done" /> 42 tests passed
        </span>
        <span className="rounded-[10px] bg-pearl-3 p-2.5 text-ui-sm">
          <span className="flex items-center gap-1.5 font-medium">
            <StatusRing status="needs" size={11} decorative /> Push to fix/redirect?
          </span>
          <span className="mt-2 flex gap-1.5">
            <span className="rounded-[7px] bg-ink px-2.5 py-0.5 text-paper">Yes</span>
            <span className="rounded-[7px] bg-ink/8 px-2.5 py-0.5">No</span>
          </span>
        </span>
      </Rise>
    </Frame>
  );
}
