"use client";

import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Check,
  ChevronDown,
  CircleStop,
  CornerDownRight,
  Cpu,
  FileText,
  ListEnd,
  ListChecks,
  Pencil,
  Play,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { ProviderMark } from "../../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../../primitives/StatusRing";
import { AgentMessage, Code, HxComposer, hxIn, hxKey, Pill, Segments, UserBubble, ViewBar, HxButton } from "./parts";
import { HarnessShell } from "./Shell";

/* Sheet section 2, "Never lose the thread", and section 5, "See the cost". */

function Heading({ children, right }: { children: ReactNode; right?: ReactNode }): ReactNode {
  return (
    <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-hx-ink-3">
      {children}
      {right ? <span className="ml-auto font-normal tracking-normal">{right}</span> : null}
    </div>
  );
}

function Bar({ fill, tone = "accent", delay = 600 }: { fill: number; tone?: "accent" | "needs" | "done" | "working"; delay?: number }): ReactNode {
  const color = { accent: "bg-hx-accent", needs: "bg-needs", done: "bg-done", working: "bg-working" }[tone];
  return (
    <span className="relative block h-1.5 overflow-hidden rounded-full bg-hx-select">
      <span {...hxIn("fill", delay, { width: `${fill * 100}%` })} className={cn("absolute inset-y-0 left-0 rounded-full", color)} />
    </span>
  );
}

/* ---------- Session overview ---------- */

const TIMELINE = [
  { time: "9:12", text: "Found the cause: the guard reads the old cookie." },
  { time: "9:31", text: "Rewrote refreshSession() and added two tests." },
  { time: "9:48", text: "Tests pass. Waiting on the staging check." },
] as const;

/** A per-chat summary: where it left off, what happened, what changed. */
export function HxOverview(): ReactNode {
  return (
    <HarnessShell wall="valley" wallPosition="30% 50%" activeChat="redirect" title="Fix the login redirect">
      <div className="flex h-full">
        <div className="flex flex-1 flex-col gap-5 px-8 pt-6 opacity-70">
          <UserBubble>The login redirect loops after deploy. Find out why.</UserBubble>
          <AgentMessage provider="codex" name="Codex" model="GPT-6 · High">
            Found it. The guard in <Code>session.ts</Code> reads the cookie before it refreshes…
          </AgentMessage>
        </div>
        <aside className="flex w-[520px] shrink-0 flex-col gap-4 border-l border-hx-stroke bg-hx-raise/50 p-5">
          <div className="flex items-center gap-2 text-[14px] font-medium">
            Session overview
            <span className="ml-auto">
              <Segments options={["Summary", "Files", "Notes"]} active="Summary" />
            </span>
          </div>
          <div {...hxIn("pop", 150)} {...hxKey(true)} className="rounded-[12px] bg-hx-raise-2 p-3.5 shadow-soft ring-1 ring-hx-stroke">
            <div className="text-[11px] font-medium text-hx-accent">LEFT OFF</div>
            <div className="mt-1 text-[14px] leading-[1.5]">Tests pass. Next: check the redirect on staging, then open the PR.</div>
          </div>
          <div className="flex flex-col gap-2.5">
            <Heading>TIMELINE</Heading>
            {TIMELINE.map((t, i) => (
              <div key={t.time} {...hxIn("rise", 350 + i * 110)} className="flex gap-3 text-[12.5px] leading-[1.5]">
                <span className="w-9 shrink-0 tabular-nums text-hx-ink-3">{t.time}</span>
                <span className="text-hx-ink-2">{t.text}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <Heading>DECISIONS</Heading>
            <div {...hxIn("rise", 750)} className="flex items-start gap-2 text-[12.5px] text-hx-ink-2">
              <Bookmark className="mt-0.5 size-3.5 shrink-0 text-hx-accent" /> Keep the old cookie name for one release.
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Heading right="3 files">FILES CHANGED</Heading>
            {[
              ["src/auth/session.ts", "+24", "−9"],
              ["src/auth/guard.ts", "+6", "−2"],
              ["tests/session.test.ts", "+41", "−0"],
            ].map(([file, add, del], i) => (
              <div key={file} {...hxIn("rise", 850 + i * 80)} className="flex items-center gap-2 font-code text-[12px]">
                <FileText className="size-3.5 text-hx-ink-3" />
                <span className="flex-1 truncate">{file}</span>
                <span className="text-done">{add}</span>
                <span className="text-needs">{del}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </HarnessShell>
  );
}

/* ---------- Tasks mode & Go on ---------- */

const TODOS: ReadonlyArray<{ text: string; state: "done" | "working" | "todo" }> = [
  { text: "Add the export button to the table toolbar", state: "done" },
  { text: "Stream the CSV from GET /exports/:id", state: "done" },
  { text: "Show progress while the file builds", state: "working" },
  { text: "Write tests for empty and huge tables", state: "todo" },
  { text: "Update the docs page", state: "todo" },
];

/** The agent keeps a to-do list and works down it, one item after another. */
export function HxTasksMode(): ReactNode {
  return (
    <HarnessShell wall="sunset" wallPosition="70% 40%" activeChat="export" title="Ship the CSV export">
      <div className="flex h-full flex-col gap-5 px-8 pt-6">
        <UserBubble>Build the CSV export. Make a list and go through it.</UserBubble>
        <div {...hxKey(true)} className="w-[640px] rounded-[14px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-stroke">
          <div className="flex items-center gap-2 text-[13px] font-medium">
            <ListChecks className="size-4 text-hx-accent" />
            Tasks
            <span className="text-hx-ink-3">2 of 5</span>
            <span className="ml-auto w-28">
              <Bar fill={0.4} tone="working" delay={400} />
            </span>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {TODOS.map((t, i) => (
              <li key={t.text} {...hxIn("rise", 150 + i * 90)} className="flex items-center gap-2.5 text-[13px]">
                {t.state === "done" ? (
                  <span className="grid size-4 place-items-center rounded-full bg-done text-white">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                ) : (
                  <StatusRing status={t.state === "working" ? "working" : "idle"} size={16} decorative />
                )}
                <span className={cn(t.state === "done" && "text-hx-ink-3 line-through", t.state === "working" && "font-medium")}>{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex w-[640px] items-center gap-2 text-[12.5px] text-hx-ink-2">
          <StatusRing status="working" size={13} decorative /> Working on item 3…
          <HxButton {...hxIn("press", 1100)} className="ml-auto">
            <Play /> Go on
          </HxButton>
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Improve prompt ---------- */

/** A rough draft becomes a clear prompt, in the composer itself. */
export function HxImprove(): ReactNode {
  return (
    <HarnessShell wall="meadow" wallPosition="40% 60%" activeChat="landing" title="New chat">
      <div className="flex h-full flex-col gap-4 px-10 pt-10">
        <div className="text-[22px] font-semibold tracking-[-0.01em]">What should we build?</div>
        <div className="w-[700px] rounded-[12px] bg-hx-raise/70 px-4 py-3 text-[13.5px] leading-[1.55] text-hx-ink-3 line-through decoration-hx-ink-3/50">
          login wala bug fix karo, deploy ke baad redirect loop ho raha hai, tests bhi
        </div>
        <div {...hxKey(true)} className="w-[700px] rounded-[14px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-accent/40">
          <div {...hxIn("pop", 200)} className="mb-2 inline-flex items-center gap-1.5 rounded-[7px] bg-hx-accent/14 px-2 py-1 text-[11.5px] font-medium text-hx-accent">
            <Sparkles className="size-3" /> Improved
          </div>
          <div {...hxIn("rise", 400)} className="text-[13.5px] leading-[1.6]">
            Fix the login redirect loop that started after the last deploy.
            <ol className="mt-1.5 list-decimal pl-5 text-hx-ink-2">
              <li>Find why the guard sends signed-in users back to /login.</li>
              <li>Fix it without changing the cookie name.</li>
              <li>Add tests for an expired and a fresh session.</li>
            </ol>
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <Pill>Claude · Sonnet 5.5</Pill>
            <Pill>Medium</Pill>
            <span className="ml-auto inline-flex h-6 items-center gap-1 rounded-[7px] px-2 text-[11.5px] text-hx-ink-3">Undo</span>
          </div>
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Queue & steer ---------- */

/** Queue the next messages while it works, or steer it now. */
export function HxQueue(): ReactNode {
  return (
    <HarnessShell wall="moon-lake" wallPosition="75% 40%" activeChat="redirect" title="Fix the login redirect">
      <div className="flex h-full flex-col gap-4 px-8 pt-6">
        <AgentMessage provider="codex" name="Codex" model="GPT-6 · High">
          Editing <Code>refreshSession()</Code> so it renews the cookie before the guard reads it…
          <span className="mt-2 flex items-center gap-2 text-[12px] text-hx-ink-3">
            <StatusRing status="working" size={12} decorative /> Working · 2m 10s
          </span>
        </AgentMessage>
        {/* The queue tray sits on the composer's top edge and stacks up, as in the app (mono-clone MessageQueue). */}
        <div className="mt-2 w-[700px]">
          <div className="px-2 text-hx-ink-3">
            <div className="rounded-t-[10px] border border-b-0 border-hx-stroke bg-hx-select px-2.5 py-0.5">
              {["Also add a test for an expired cookie.", "Then write a short changelog entry."].map((q, i) => (
                <div key={q} {...hxIn("rise", 200 + i * 140)} className={cn("flex min-h-8 items-center gap-2.5 text-[12px]", i > 0 && "border-t border-hx-stroke")}>
                  <ListEnd className="size-3.5 shrink-0 opacity-70" />
                  <span className="min-w-0 flex-1 truncate py-1 text-hx-ink-2">{q}</span>
                  <span {...(i === 0 ? { ...hxIn("press", 900), ...hxKey(true) } : {})} className={cn("flex h-6 shrink-0 items-center gap-1.5 rounded-md px-2", i === 0 && "bg-hx-select text-hx-ink")}>
                    <CornerDownRight className="size-3.5" /> Steer
                  </span>
                  <span className="grid size-6 shrink-0 place-items-center rounded-md">
                    <Pencil className="size-3.5" />
                  </span>
                  <span className="grid size-6 shrink-0 place-items-center rounded-md">
                    <Trash2 className="size-3.5" />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <HxComposer placeholder="Queue another message…" />
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Visual answers ---------- */

const WEEKS = [
  { label: "Nov 10", kb: 412 },
  { label: "Nov 17", kb: 398 },
  { label: "Nov 24", kb: 455 },
  { label: "Dec 1", kb: 341 },
  { label: "Dec 8", kb: 318 },
] as const;

/** The agent answers with a chart and a table, not a wall of text. */
export function HxVisualAnswer(): ReactNode {
  const max = 480;
  return (
    <HarnessShell wall="peacock" wallPosition="50% 40%" activeChat="landing" title="Bundle size report">
      <div className="flex h-full flex-col gap-5 px-8 pt-6">
        <UserBubble>How did the bundle size change this month?</UserBubble>
        <AgentMessage provider="cursor" name="Cursor" model="Composer 2">
          Down 23% since the chart library went lazy.
          <div {...hxKey(true)} className="mt-3 grid w-[1000px] grid-cols-[1.2fr_1fr] gap-4 rounded-[14px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-stroke">
            <div>
              <div className="text-[12px] font-medium text-hx-ink-2">Main bundle, kB (gzip)</div>
              <div className="mt-3 flex h-[180px] items-end gap-4">
                {WEEKS.map((w, i) => (
                  <div key={w.label} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="text-[11px] tabular-nums text-hx-ink-2">{w.kb}</span>
                    <span
                      {...hxIn("rise", 200 + i * 90, { height: `${(w.kb / max) * 140}px` })}
                      className={cn("w-full rounded-[6px]", i >= 3 ? "bg-hx-accent" : "bg-hx-select")}
                    />
                    <span className="text-[11px] text-hx-ink-3">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1 text-[12.5px]">
              <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 border-b border-hx-stroke pb-1.5 text-[11.5px] text-hx-ink-3">
                <span>Chunk</span>
                <span>Before</span>
                <span>Now</span>
              </div>
              {[
                ["charts", "96 kB", "lazy"],
                ["editor", "71 kB", "64 kB"],
                ["icons", "38 kB", "22 kB"],
                ["vendor", "182 kB", "176 kB"],
              ].map(([name, before, now], i) => (
                <div key={name} {...hxIn("rise", 600 + i * 80)} className="grid grid-cols-[1fr_auto_auto] gap-x-4 py-1 tabular-nums">
                  <span className="font-code">{name}</span>
                  <span className="text-hx-ink-3">{before}</span>
                  <span className="text-done">{now}</span>
                </div>
              ))}
            </div>
          </div>
        </AgentMessage>
      </div>
    </HarnessShell>
  );
}

/* ---------- Usage & quota ---------- */

const ACCOUNTS: ReadonlyArray<{ provider: ProviderGlyphId; name: string; account: string; left: number; reset: string; tone: "accent" | "needs" | "done" }> = [
  { provider: "claude", name: "Claude", account: "Personal · Max", left: 0.08, reset: "Resets in 38m", tone: "needs" },
  { provider: "claude", name: "Claude", account: "Work · Team", left: 0.86, reset: "Resets in 3h 48m", tone: "accent" },
  { provider: "codex", name: "Codex", account: "Personal · Pro", left: 0.91, reset: "Weekly · resets Mon", tone: "accent" },
  { provider: "cursor", name: "Cursor", account: "Personal · Pro", left: 0.64, reset: "Resets Dec 21", tone: "accent" },
  { provider: "grok", name: "Grok", account: "Personal · SuperGrok", left: 1, reset: "Not used today", tone: "done" },
];

/** Limits, resets and what's left, for every provider and every account. */
export function HxUsage(): ReactNode {
  return (
    <HarnessShell wall="dusk" title="Settings · Usage">
      <ViewBar title="Usage">
        <Segments options={["Today", "Week", "Month"]} active="Today" />
        <Pill icon={<RefreshCw />}>Updated now</Pill>
      </ViewBar>
      <div className="flex w-[820px] flex-col gap-2.5 p-5">
        {ACCOUNTS.map((a, i) => (
          <div
            key={a.account + a.provider}
            {...hxIn("rise", 120 + i * 90)}
            {...(i === 0 ? hxKey(true) : {})}
            className={cn("grid grid-cols-[220px_1fr_150px] items-center gap-4 rounded-[12px] bg-hx-raise-2 px-4 py-3 shadow-soft ring-1 ring-hx-stroke", a.tone === "needs" && "ring-needs/50")}
          >
            <span className="flex items-center gap-2.5">
              <ProviderMark id={a.provider} name={a.name} size={16} />
              <span>
                <span className="block text-[13px] font-medium">{a.name}</span>
                <span className="block text-[11.5px] text-hx-ink-3">{a.account}</span>
              </span>
            </span>
            <span className="flex flex-col gap-1">
              <Bar fill={a.left} tone={a.tone} delay={400 + i * 90} />
              <span className={cn("text-[11.5px] tabular-nums", a.tone === "needs" ? "text-needs" : "text-hx-ink-2")}>{Math.round(a.left * 100)}% left</span>
            </span>
            <span className="text-right text-[12px] text-hx-ink-2">{a.reset}</span>
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Multiple accounts ---------- */

/** Hit a limit, switch to another account, and the same chat keeps going. */
export function HxAccounts(): ReactNode {
  return (
    <HarnessShell wall="rain" wallPosition="25% 40%" activeChat="export" title="Write the export spec">
      <div className="flex h-full flex-col gap-4 px-8 pt-6">
        <AgentMessage provider="claude" name="Claude" model="Opus 5.5 · Personal">
          Sections 1 to 4 are drafted. Next I&apos;ll write the error cases…
        </AgentMessage>
        <div {...hxIn("pop", 150)} className="flex w-[660px] items-center gap-3 rounded-[12px] bg-needs/12 px-4 py-3 text-[13px] ring-1 ring-needs/40">
          <AlertTriangle className="size-4 text-needs" />
          <span className="flex-1">
            <span className="font-medium">Personal hit its 5-hour limit.</span> <span className="text-hx-ink-2">Resets in 38m.</span>
          </span>
        </div>
        <div {...hxKey(true)} className="w-[660px] rounded-[14px] bg-hx-raise-2 p-2 shadow-soft ring-1 ring-hx-stroke">
          <div className="px-2.5 pb-1.5 pt-1 text-[11.5px] text-hx-ink-3">Continue on</div>
          {[
            { account: "Claude · Work", note: "86% left", on: true },
            { account: "Claude · Personal", note: "Limit reached", on: false },
          ].map((row, i) => (
            <div
              key={row.account}
              {...(row.on ? hxIn("press", 800) : {})}
              className={cn("flex items-center gap-2.5 rounded-[9px] px-2.5 py-2 text-[13px]", row.on && "bg-hx-select font-medium", !row.on && "text-hx-ink-3")}
            >
              <ProviderMark id="claude" name="Claude" size={14} />
              <span className="flex-1">{row.account}</span>
              <span className="text-[12px] font-normal">{row.note}</span>
              {i === 0 ? <ArrowRight className="size-3.5" /> : null}
            </div>
          ))}
        </div>
        <div {...hxIn("rise", 1300)} className="flex items-center gap-2 text-[12.5px] text-hx-ink-2">
          <StatusRing status="working" size={12} decorative /> Same chat, now on Work. Writing the error cases…
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Context meter ---------- */

const CONTEXT: ReadonlyArray<{ label: string; k: number; tone: string }> = [
  { label: "Chat", k: 88, tone: "bg-hx-accent" },
  { label: "Files read", k: 21, tone: "bg-working" },
  { label: "Tools", k: 9, tone: "bg-needs" },
  { label: "System", k: 6, tone: "bg-hx-ink-3" },
];

/** How full the chat's memory is, and what fills it. */
export function HxContext(): ReactNode {
  return (
    <HarnessShell wall="misty-dawn" wallPosition="20% 45%" activeChat="tests" title="Flaky upload tests">
      <div className="flex h-full flex-col gap-4 px-8 pt-6">
        <div {...hxKey(true)} className="w-[460px] rounded-[14px] bg-hx-raise-2 p-4 shadow-float ring-1 ring-hx-stroke">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 36 36" className="size-11 -rotate-90" aria-hidden>
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" className="stroke-hx-select" />
              <circle cx="18" cy="18" r="15" fill="none" strokeWidth="4" strokeLinecap="round" pathLength={100} strokeDasharray="62 100" className="stroke-hx-accent" />
            </svg>
            <span>
              <span className="block text-[15px] font-semibold tabular-nums">62% used</span>
              <span className="block text-[12px] tabular-nums text-hx-ink-2">124k of 200k tokens</span>
            </span>
            <span className="ml-auto inline-flex h-7 items-center rounded-[8px] bg-hx-select px-2.5 text-[12px] font-medium">Compact</span>
          </div>
          <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-hx-select">
            {CONTEXT.map((c, i) => (
              <span key={c.label} {...hxIn("fill", 500 + i * 100, { width: `${(c.k / 200) * 100}%` })} className={cn("h-full", c.tone)} />
            ))}
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[12.5px]">
            {CONTEXT.map((c) => (
              <li key={c.label} className="flex items-center gap-2">
                <span className={cn("size-2 rounded-full", c.tone)} />
                <span className="flex-1 text-hx-ink-2">{c.label}</span>
                <span className="tabular-nums">{c.k}k</span>
              </li>
            ))}
          </ul>
        </div>
        <HxComposer className="w-[700px]" chips={["OpenCode · Kimi K3", "62% context"]} />
      </div>
    </HarnessShell>
  );
}

/* ---------- Process manager ---------- */

const PROCS: ReadonlyArray<{ provider?: ProviderGlyphId; kind: string; name: string; cpu: string; ram: string; status: AgentStatus; key?: boolean }> = [
  { provider: "claude", kind: "Agent", name: "Write the export spec", cpu: "1.2%", ram: "310 MB", status: "working" },
  { provider: "codex", kind: "Agent", name: "Fix the login redirect", cpu: "0.8%", ram: "240 MB", status: "working" },
  { kind: "Terminal", name: "npm run dev · hari-landing", cpu: "34.0%", ram: "1.8 GB", status: "needs", key: true },
  { kind: "Browser", name: "localhost:3000", cpu: "6.1%", ram: "520 MB", status: "working" },
  { kind: "Tool", name: "vitest --watch", cpu: "0.3%", ram: "190 MB", status: "idle" },
];

/** CPU, memory and GPU for every agent, terminal and page, with Stop. */
export function HxProcess(): ReactNode {
  return (
    <HarnessShell wall="dusk-swing" wallPosition="15% 45%" title="Processes">
      <ViewBar title="Processes">
        <Pill icon={<Cpu />}>CPU 42%</Pill>
        <Pill>RAM 3.1 GB</Pill>
        <Pill>GPU 3%</Pill>
      </ViewBar>
      <div className="flex w-[880px] flex-col p-4 text-[13px]">
        <div className="grid grid-cols-[90px_1fr_80px_90px_80px] gap-3 px-3 pb-2 text-[11.5px] text-hx-ink-3">
          <span>Kind</span>
          <span>Name</span>
          <span className="text-right">CPU</span>
          <span className="text-right">Memory</span>
          <span />
        </div>
        {PROCS.map((p, i) => (
          <div
            key={p.name}
            {...hxIn("rise", 120 + i * 80)}
            {...(p.key ? hxKey(true) : {})}
            className={cn("grid grid-cols-[90px_1fr_80px_90px_80px] items-center gap-3 rounded-[10px] px-3 py-2.5", p.key && "bg-hx-raise-2 shadow-soft ring-1 ring-needs/40")}
          >
            <span className="text-[12px] text-hx-ink-3">{p.kind}</span>
            <span className="flex items-center gap-2 truncate">
              {p.provider ? <ProviderMark id={p.provider} name={p.kind} size={14} /> : <StatusRing status={p.status} size={12} decorative />}
              <span className="truncate">{p.name}</span>
            </span>
            <span className={cn("text-right tabular-nums", p.key && "font-medium text-needs")}>{p.cpu}</span>
            <span className="text-right tabular-nums text-hx-ink-2">{p.ram}</span>
            {p.key ? (
              <HxButton {...hxIn("press", 900)} tone="glass" className="h-6 px-0">
                <CircleStop /> Stop
              </HxButton>
            ) : (
              <span className="text-center text-[11.5px] text-hx-ink-3">Stop</span>
            )}
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Performance & Debug inspector ---------- */

const TRACE: ReadonlyArray<{ label: string; at: number; len: number; row: number; tone: string }> = [
  { label: "Turn 14", at: 0, len: 100, row: 0, tone: "bg-hx-accent/70" },
  { label: "Read session.ts", at: 4, len: 9, row: 1, tone: "bg-working/70" },
  { label: "Think", at: 14, len: 30, row: 1, tone: "bg-hx-select" },
  { label: "Edit guard.ts", at: 45, len: 12, row: 1, tone: "bg-working/70" },
  { label: "npm test", at: 58, len: 34, row: 1, tone: "bg-needs/60" },
  { label: "render", at: 60, len: 6, row: 2, tone: "bg-hx-select" },
  { label: "stream", at: 93, len: 7, row: 1, tone: "bg-done/70" },
];

/** A recorded trace of one turn, and the raw details every provider sent. */
export function HxDebug(): ReactNode {
  return (
    <HarnessShell wall="valley" wallPosition="60% 50%" title="Debug inspector">
      <ViewBar title="Debug inspector">
        <Segments options={["Trace", "Events", "Metadata"]} active="Trace" />
        <Pill>Recording · 41s</Pill>
      </ViewBar>
      <div className="grid grid-cols-[1fr_340px] gap-4 p-5">
        <div {...hxKey(true)} className="rounded-[12px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-stroke">
          <div className="flex justify-between text-[11px] tabular-nums text-hx-ink-3">
            {["0s", "10s", "20s", "30s", "40s"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="relative mt-3 h-[124px]">
            {TRACE.map((s, i) => (
              <span
                key={s.label}
                {...hxIn("rise", 150 + i * 90, { left: `${s.at}%`, width: `${s.len}%`, top: `${s.row * 40}px` })}
                className={cn("absolute h-8 truncate rounded-[6px] px-2 text-[11.5px] leading-8", s.tone)}
              >
                {s.label}
              </span>
            ))}
          </div>
          <div className="mt-2 text-[12px] text-hx-ink-2">
            Longest step: <span className="font-medium text-hx-ink">npm test · 13.9s</span>
          </div>
        </div>
        <div className="flex flex-col gap-1.5 rounded-[12px] bg-hx-raise-2 p-4 font-code text-[12px] shadow-soft ring-1 ring-hx-stroke">
          {[
            ["provider", "codex"],
            ["model", "gpt-6-high"],
            ["input", "48,210 tok"],
            ["cached", "41,002 tok"],
            ["output", "1,884 tok"],
            ["tool calls", "4"],
            ["first token", "1.2s"],
          ].map(([k, v], i) => (
            <div key={k} {...hxIn("rise", 400 + i * 60)} className="flex justify-between gap-3">
              <span className="text-hx-ink-3">{k}</span>
              <span>{v}</span>
            </div>
          ))}
          <div className="mt-1 flex items-center gap-1 text-hx-ink-3">
            <ChevronDown className="size-3" /> raw events (212)
          </div>
        </div>
      </div>
    </HarnessShell>
  );
}
