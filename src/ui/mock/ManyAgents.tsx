"use client";

import { Bot, Check, Clock, Plus, Rows3 } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../cn";
import type { InViewLoop } from "../motion";
import { ProviderMark } from "../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../primitives/StatusRing";
import { IN_OUT, OUT, Pane, rise, tx, useScene } from "./Spotlights";

/*
 * "Many agents" demos: Focus mode, Session board, Orchestrator, Sakhas and Interactive
 * Claude. Same rules as Spotlights.tsx: 620×440 inside a Spotlight, one motion each,
 * transform / opacity / clip-path only, the last step is the reduced-motion frame.
 */

const STATUS_LABEL: Record<AgentStatus, string> = { idle: "Idle", working: "Working", needs: "Needs you", done: "Done" };
const STATUS_TEXT: Record<AgentStatus, string> = {
  idle: "text-stage-ink-3",
  working: "text-working",
  needs: "text-needs",
  done: "text-done",
};

/** Status ring + label; the label crossfades when the status changes. */
function StatusTag({ status, options }: { status: AgentStatus; options: readonly AgentStatus[] }): ReactNode {
  return (
    <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-ui-xs">
      <span className="grid">
        {options.map((s) => (
          <span
            key={s}
            className={cn("col-start-1 row-start-1 inline-flex items-center justify-end gap-1", STATUS_TEXT[s])}
            style={{ transition: `opacity 200ms ${OUT}`, opacity: status === s ? 1 : 0 }}
          >
            <StatusRing status={s} size={10} decorative />
            {STATUS_LABEL[s]}
          </span>
        ))}
      </span>
    </span>
  );
}

/* ---------- 1. Focus mode: every running chat, side by side ---------- */

const FOCUS_COL = 192;

const FOCUS_PANES: { id: ProviderGlyphId; project: string; title: string; lines: string[]; ask?: string }[] = [
  {
    id: "claude",
    project: "hari-landing",
    title: "Premium landing page",
    lines: ["Rebuilt the feature rows", "Wallpapers now WebP", "Checked 3 screen sizes"],
  },
  {
    id: "codex",
    project: "rigorup",
    title: "Course scoring plan",
    lines: ["Read the scoring spec", "Drafted 4 migrations"],
    ask: "Can owners edit marks too?",
  },
  {
    id: "grok",
    project: "cli",
    title: "PostHog page blocked",
    lines: ["Found the blocking extension", "Added an /ingest proxy", "Page loads again"],
  },
];

/** Steps: all working · lines arrive · Codex needs you (focus glides there) · Claude done · Grok done · rest. */
export function FocusDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [500, 1700, 1300, 900, 900, 2600]);
  const status = (i: number): AgentStatus => {
    if (i === 1) return step >= 2 ? "needs" : "working";
    if (i === 0) return step >= 3 ? "done" : "working";
    return step >= 4 ? "done" : "working";
  };
  const focused = step >= 2 ? 1 : 0;
  return (
    <Pane className="inset-x-[22px] top-[46px] bottom-[46px] flex flex-col">
      <div className="flex h-8 shrink-0 items-center gap-2 border-b border-white/8 px-3 text-ui-xs text-stage-ink-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-0.5">
          <Plus className="size-3" /> New
        </span>
        <span className="inline-flex items-center gap-1 rounded-md bg-white/6 px-1.5 py-0.5">
          <Rows3 className="size-3" /> Group by project
        </span>
        <span className="ml-auto text-stage-ink-3">Focus · 3 chats</span>
      </div>
      <div className="relative grid min-h-0 flex-1 grid-cols-[repeat(3,192px)]">
        {FOCUS_PANES.map((p, i) => (
          <div key={p.id} className={cn("flex min-w-0 flex-col p-2.5", i > 0 && "border-l border-white/8")}>
            <div className="flex items-center gap-1.5 text-ui-xs">
              <ProviderMark id={p.id} name="" size={11} />
              <span className="truncate text-stage-ink-3">{p.project}</span>
              <StatusTag status={status(i)} options={i === 1 ? ["working", "needs"] : ["working", "done"]} />
            </div>
            <p className="mt-1.5 truncate text-ui-sm font-medium text-stage-ink">{p.title}</p>
            <ul className="mt-2.5 flex flex-col gap-1.5 text-ui-xs text-stage-ink-2">
              {p.lines.map((line, j) => (
                <li key={line} className="flex items-start gap-1.5" style={rise(step >= 1, 320, i * 160 + j * 260)}>
                  <Check className="mt-0.5 size-3 shrink-0 text-stage-ink-3" />
                  {line}
                </li>
              ))}
            </ul>
            {p.ask && (
              <div className="mt-3 rounded-[9px] bg-needs/10 p-2 ring-1 ring-needs/30" style={rise(step >= 2, 300, 120)}>
                <p className="text-ui-xs text-stage-ink">{p.ask}</p>
                <div className="mt-1.5 flex gap-1 text-ui-xs">
                  <span className="rounded-md bg-white/12 px-1.5 py-0.5 text-stage-ink">Yes</span>
                  <span className="rounded-md bg-white/6 px-1.5 py-0.5 text-stage-ink-2">No</span>
                </div>
              </div>
            )}
            <div className="mt-auto rounded-[8px] bg-white/5 px-2 py-1.5 text-ui-xs text-stage-ink-3 ring-1 ring-white/6">Ask, build…</div>
          </div>
        ))}
        {/* The focus outline glides to the chat that needs you. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-1 left-1 rounded-[10px] ring-1 ring-working/70"
          style={{
            width: FOCUS_COL - 8,
            transition: `transform 380ms ${IN_OUT}`,
            transform: `translateX(${focused * FOCUS_COL}px)`,
          }}
        />
      </div>
    </Pane>
  );
}

/* ---------- 2. Session board: cards move across four columns ---------- */

const BOARD_X = 134; // column width 126 + gap 8
const BOARD_Y = 64; // card height 56 + gap 8
const LANES = [
  { name: "Draft", dot: "bg-idle" },
  { name: "In progress", dot: "bg-working" },
  { name: "Needs attention", dot: "bg-needs" },
  { name: "Done", dot: "bg-done" },
] as const;

function BoardCard({ title, meta, children, style, className }: { title: string; meta: string; children?: ReactNode; style?: CSSProperties; className?: string }): ReactNode {
  return (
    <div className={cn("absolute h-14 w-[126px] rounded-[9px] bg-white/7 p-2 ring-1 ring-white/8", className)} style={style}>
      <p className="truncate text-ui-xs font-medium text-stage-ink">{title}</p>
      <p className="mt-0.5 truncate pr-12 text-ui-xs text-stage-ink-3">{meta}</p>
      {children}
    </div>
  );
}

const at = (col: number, slot: number) => `translate(${col * BOARD_X}px, ${slot * BOARD_Y}px)`;

/** Steps: reset · card starts · it asks a question (Needs attention) · finishes (Done) · rest · fade out. */
export function BoardDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [350, 1300, 1900, 900, 2600, 400]);
  // Reduced motion shows the rest frame, not the fade-out.
  const s = loop.reduced ? 4 : step;
  const col = s >= 3 && s <= 5 ? 3 : s === 2 ? 2 : 1;
  const slot = col === 1 ? 0 : col === 2 ? 1 : 2;
  const visible = s >= 1 && s <= 4;
  const counts = [1, 1 + (col === 1 ? 1 : 0), 1 + (col === 2 ? 1 : 0), 2 + (col === 3 ? 1 : 0)];
  const moving = s >= 1 && s <= 5;
  return (
    <Pane className="inset-x-[30px] top-[80px] bottom-[80px] flex flex-col px-3 pt-3">
      <div className="flex items-center gap-2 text-ui-sm">
        <span className="font-medium">Session Manager</span>
        <span className="text-ui-xs text-stage-ink-3">All projects</span>
      </div>
      <div className="relative mt-3 flex-1">
        <div className="grid grid-cols-[repeat(4,126px)] gap-2">
          {LANES.map((lane, i) => (
            <div key={lane.name} className="flex h-6 items-center gap-1.5 text-ui-xs text-stage-ink-2">
              <span className={cn("size-1.5 rounded-full", lane.dot)} />
              {lane.name}
              <span className="ml-auto tabular-nums text-stage-ink-3">{counts[i]}</span>
            </div>
          ))}
        </div>
        <div className="absolute inset-x-0 top-8">
          <BoardCard title="Release notes for 0.17" meta="Draft · hari" style={{ transform: at(0, 0) }} />
          {/* Moves up when the moving card leaves the lane (layout animation). */}
          <BoardCard
            title="Dark map tiles"
            meta="Opus 5.5 · maps-app"
            style={{ transition: `transform 420ms ${IN_OUT}`, transform: at(1, col === 1 ? 1 : 0) }}
          />
          <BoardCard title="Bump Tauri to 2.9" meta="Codex · desktop" style={{ transform: at(2, 0) }}>
            <span className="absolute bottom-2 right-2 rounded bg-needs/15 px-1 text-ui-xs text-needs">Limit</span>
          </BoardCard>
          <BoardCard title="Flaky upload test" meta="Done · 12m" style={{ transform: at(3, 0) }} />
          <BoardCard title="Sidebar counts" meta="Done · 1h" style={{ transform: at(3, 1) }} />
          <BoardCard
            title="Fix the login redirect"
            meta="Claude · acme-web"
            className="bg-white/12 shadow-float ring-white/14"
            style={{
              transition: moving ? `transform 560ms ${IN_OUT}, opacity 260ms ${OUT}` : "none",
              transform: at(col, slot),
              opacity: visible ? 1 : 0,
            }}
          >
            <span className="absolute bottom-2 right-2 grid text-ui-xs">
              {(["working", "needs", "done"] as const).map((st) => {
                const now: AgentStatus = col === 1 ? "working" : col === 2 ? "needs" : "done";
                return (
                  <span key={st} className="col-start-1 row-start-1 flex justify-end" style={{ transition: `opacity 200ms ${OUT}`, opacity: now === st ? 1 : 0 }}>
                    {st === "needs" ? <span className="rounded bg-needs/15 px-1 text-needs">Question</span> : <StatusRing status={st} size={10} decorative />}
                  </span>
                );
              })}
            </span>
          </BoardCard>
        </div>
      </div>
    </Pane>
  );
}

/* ---------- 3. Orchestrator: one lead, four workers ---------- */

const WORKERS: { id: ProviderGlyphId; task: string; at: number }[] = [
  { id: "claude", task: "Cart page layout", at: 0.72 },
  { id: "codex", task: "Payment form checks", at: 0.48 },
  { id: "cursor", task: "Order summary API", at: 0.86 },
  { id: "opencode", task: "Checkout tests", at: 0.34 },
];

/** Steps: the lead plans · four workers start · they make progress · all done · summary. */
export function OrchestratorDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [600, 1100, 2200, 1000, 2800]);
  const done = step >= 3;
  return (
    <Pane className="inset-x-[64px] top-[38px] bottom-[38px] flex flex-col p-4">
      <div className="flex items-center gap-2 text-ui-sm">
        <StatusRing status={done ? "done" : "working"} size={12} decorative />
        <span className="font-medium">Redesign the checkout</span>
        <span className="ml-auto rounded-md bg-working/15 px-1.5 py-0.5 text-ui-xs text-working">Orchestrator</span>
      </div>
      <div className="mt-3 flex gap-2.5 text-ui text-stage-ink-2">
        <ProviderMark id="claude" name="" size={16} />
        <span>I split this into 4 tasks and started a worker on each.</span>
      </div>
      <ul className="ml-[7px] mt-3 flex flex-col gap-2 border-l border-white/10 pl-4">
        {WORKERS.map((w, i) => (
          <li key={w.id} className="rounded-[9px] bg-white/6 px-2.5 py-2 ring-1 ring-white/7" style={rise(step >= 1, 300, i * 90)}>
            <div className="flex items-center gap-2 text-ui-sm">
              <ProviderMark id={w.id} name="" size={12} />
              <span className="text-stage-ink">{w.task}</span>
              <StatusTag status={done ? "done" : "working"} options={["working", "done"]} />
            </div>
            <div className="relative mt-2 h-1 overflow-hidden rounded-full bg-white/8">
              {[false, true].map((final) => (
                <span
                  key={String(final)}
                  className={cn("absolute inset-0 origin-left rounded-full", final ? "bg-done" : "bg-working")}
                  style={{
                    transition: `transform ${done ? 500 : 1700}ms ${OUT} ${done ? i * 120 : i * 140}ms, opacity 240ms ${OUT} ${done ? i * 120 : 0}ms`,
                    transform: `scaleX(${done ? 1 : step >= 2 ? w.at : 0.04})`,
                    opacity: final === done ? 1 : 0,
                  }}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-2 rounded-[9px] bg-done/10 px-3 py-2 text-ui-sm ring-1 ring-done/25" style={rise(step >= 4, 320)}>
        <Check className="size-3.5 text-done" />
        <span className="text-stage-ink">4 of 4 done · 12 files changed · ready to review</span>
      </div>
    </Pane>
  );
}

/* ---------- 4. Sakhas: an agent with memory that runs on a schedule ---------- */

const MEMORY = ["Likes Rust and Tauri", "Skips crypto news", "You read at 8:00"];
const FINDS = [
  { title: "GLM 5.3 Flash beats GPT-5 on SWE-bench", source: "X · @ai_breaking" },
  { title: "Tauri 2.9 ships faster Windows startup", source: "tauri.app/blog" },
  { title: "A practical guide to agent memory", source: "newsletter" },
];

/** Steps: 7:59 · 8:00, the habit starts · finds arrive · done, saved to Notes. */
export function MonoDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [800, 1300, 1800, 3000]);
  return (
    <Pane className="inset-x-[34px] top-[44px] bottom-[44px] grid grid-cols-[184px_1fr]">
      <div className="flex flex-col gap-3 border-r border-white/8 p-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-tint-purple/25 text-tint-purple ring-1 ring-tint-purple/40">
            <Bot className="size-4.5" />
          </span>
          <div>
            <p className="text-ui-sm font-medium">Scout</p>
            <p className="text-ui-xs text-stage-ink-3">Sakha · always on</p>
          </div>
        </div>
        <p className="text-ui-xs text-stage-ink-2">Keeps an eye on AI news and tells you what&apos;s worth reading.</p>
        <div>
          <p className="text-ui-xs text-stage-ink-3">Remembers</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {MEMORY.map((m) => (
              <span key={m} className="rounded-md bg-white/7 px-1.5 py-0.5 text-ui-xs text-stage-ink-2">
                {m}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto flex items-center gap-1.5 rounded-[8px] bg-white/6 px-2 py-1.5 text-ui-xs text-stage-ink-2 ring-1 ring-white/7">
          <Clock className="size-3 text-tint-purple" />
          Habit · every day at 8:00
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-2.5 p-3.5">
        <div className="flex items-center gap-2 text-ui-xs text-stage-ink-3">
          <span className="h-px flex-1 bg-white/10" />
          <span className="grid tabular-nums">
            {["Today 7:59", "Today 8:00"].map((t, i) => (
              <span
                key={t}
                className="col-start-1 row-start-1"
                style={{ transition: `opacity 200ms ${OUT}, filter 200ms ${OUT}`, opacity: (step >= 1) === (i === 1) ? 1 : 0, filter: (step >= 1) === (i === 1) ? "blur(0)" : "blur(2px)" }}
              >
                {t}
              </span>
            ))}
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <div className="rounded-[10px] bg-white/6 p-2.5 ring-1 ring-white/8" style={rise(step >= 1, 320)}>
          <div className="flex items-center gap-2 text-ui-sm">
            <span className="font-medium">Morning scan</span>
            <StatusTag status={step >= 3 ? "done" : "working"} options={["working", "done"]} />
          </div>
          <ul className="mt-2 flex flex-col gap-1.5">
            {FINDS.map((f, i) => (
              <li key={f.title} className="flex items-center gap-2" style={rise(step >= 2, 320, i * 300)}>
                <span className={cn("size-7 shrink-0 rounded-md", ["bg-tint-blue/30", "bg-tint-amber/30", "bg-tint-teal/30"][i])} />
                <span className="min-w-0">
                  <span className="block truncate text-ui-xs text-stage-ink">{f.title}</span>
                  <span className="block text-ui-xs text-stage-ink-3">{f.source}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="flex items-center gap-1.5 text-ui-xs text-stage-ink-2" style={rise(step >= 3, 300, 200)}>
          <Check className="size-3 text-done" /> Saved 3 posts to Notes · skipped 14
        </p>
      </div>
    </Pane>
  );
}

/* ---------- 5. Interactive Claude: a calm chat over the real terminal ---------- */

const SPLIT = 47; // % of the pane the terminal takes when revealed

/** Steps: the chat · a wipe shows the real Claude Code terminal underneath (before/after split). */
export function InteractiveDemo({ loop }: { loop: InViewLoop }): ReactNode {
  const step = useScene(loop, [2000, 3400]);
  const open = step === 1;
  return (
    <Pane className="inset-x-[52px] top-[36px] bottom-[36px]">
      {/* The chat */}
      <div className="absolute inset-0 flex flex-col">
        <div className="flex h-10 shrink-0 items-center gap-2 border-b border-white/8 px-4 text-ui-sm">
          <StatusRing status="done" size={12} decorative />
          <span className="font-medium">Fix the failing tests</span>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-4 pt-4 text-ui">
          <p className="ml-auto rounded-[10px] bg-white/10 px-3 py-2 text-stage-ink">Run the tests and fix what fails</p>
          <div className="flex gap-2.5">
            <ProviderMark id="claude" name="" size={16} />
            <div className="flex min-w-0 flex-col gap-2 text-stage-ink-2">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-white/7 px-2 py-1 font-code text-ui-xs">npm test · 41 passed, 1 failed</span>
              <span>The upload test waited on a real timer. I switched it to a fake one.</span>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-done/12 px-2 py-1 font-code text-ui-xs text-done">npm test · 42 passed</span>
            </div>
          </div>
        </div>
        <div className="m-3 mt-0 rounded-[12px] bg-white/5 p-2.5 ring-1 ring-white/9">
          <p className="px-1 text-ui text-stage-ink-3">Ask, build, / for commands…</p>
          <div className="mt-2 flex gap-1.5 text-ui-xs text-stage-ink-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-1">
              <ProviderMark id="claude" name="" size={11} /> Opus 5.5 · Interactive
            </span>
            <span className="rounded-md bg-white/6 px-1.5 py-1">Queued · 1</span>
          </div>
        </div>
      </div>
      {/* The terminal underneath, revealed by a wipe (clip-path). */}
      <div
        className="absolute inset-0 bg-[rgb(10_10_14/0.96)] p-4 font-code text-ui-xs leading-relaxed text-stage-ink-2"
        style={{ transition: `clip-path 900ms ${IN_OUT}`, clipPath: `inset(0 0 0 ${open ? 100 - SPLIT : 100}%)` }}
      >
        <div className="ml-auto flex w-[46%] flex-col gap-1">
          <p className="text-tint-coral">✻ Claude Code</p>
          <p className="text-stage-ink">&gt; Run the tests and fix what fails</p>
          <p>⏺ Bash(npm test)</p>
          <p className="text-stage-ink-3">  ⎿ 41 passed, 1 failed</p>
          <p>⏺ Update(upload.test.ts)</p>
          <p className="text-stage-ink-3">  ⎿ fake timers</p>
          <p>⏺ Bash(npm test)</p>
          <p className="text-done">  ⎿ 42 passed</p>
          <p className="mt-2 text-stage-ink-3">────────────────</p>
          <p className="text-stage-ink">&gt; ▍</p>
        </div>
      </div>
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-px bg-working"
        style={{ ...tx(900, 0, IN_OUT), transform: `translateX(${open ? (100 - SPLIT) * 5.16 : 516}px)`, opacity: open ? 1 : 0 }}
      />
      <span
        className="absolute bottom-3 rounded-md bg-working/20 px-1.5 py-0.5 text-ui-xs text-working"
        style={{ ...rise(open, 300, open ? 600 : 0), right: 12 }}
      >
        The real terminal, underneath
      </span>
    </Pane>
  );
}
