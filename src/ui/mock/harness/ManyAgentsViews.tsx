"use client";

import { Check, ChevronRight, Clock, Newspaper, Plus, SquareTerminal } from "lucide-react";
import type { ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { ProviderMark } from "../../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../../primitives/StatusRing";
import { AgentMessage, Code, HxComposer, hxIn, hxKey, type HxMarks, Pill, Segments, UserBubble, ViewBar, HxButton } from "./parts";
import { HarnessShell, HX_TINT, type HarnessTint } from "./Shell";

interface PaneChat {
  provider: ProviderGlyphId;
  name: string;
  title: string;
  project: string;
  status: AgentStatus;
  lines: readonly string[];
}

const FOCUS: readonly PaneChat[] = [
  { provider: "claude", name: "Claude", title: "Fix the login redirect", project: "rigorup-active", status: "working", lines: ["Reading src/auth/session.ts", "The guard reads the old cookie.", "Editing refreshSession()…"] },
  { provider: "codex", name: "Codex", title: "Write the export spec", project: "rigorup-active", status: "needs", lines: ["Draft ready: 6 sections.", "Should exports include archived rows?"] },
  { provider: "cursor", name: "Cursor", title: "Landing page hero", project: "hari-landing", status: "done", lines: ["Hero rebuilt with the new type scale.", "Lighthouse 98 on mobile."] },
  { provider: "opencode", name: "OpenCode", title: "Flaky upload tests", project: "student_dash", status: "working", lines: ["Ran the suite 20 times: 3 failures.", "The mock server closes early…"] },
  { provider: "grok", name: "Grok", title: "Compare queue libraries", project: "teacher-portal", status: "working", lines: ["BullMQ vs pg-boss vs Graphile", "Checking retry semantics…"] },
  { provider: "antigravity", name: "Antigravity", title: "Dark mode tokens", project: "hari-landing", status: "idle", lines: ["Waiting for your reply."] },
  { provider: "claude", name: "Claude", title: "Release notes 0.16", project: "mono-clone", status: "done", lines: ["Wrote 14 entries from the changelog."] },
  { provider: "codex", name: "Codex", title: "Migrate to Postgres 17", project: "rigorup-active", status: "needs", lines: ["Plan has 5 steps.", "Allow running the dump on staging?"] },
];

function Pane({ chat, marks }: { chat: PaneChat; marks?: HxMarks }): ReactNode {
  return (
    <div {...marks} className={cn("flex flex-col rounded-[12px] bg-hx-raise ring-1 ring-hx-stroke", chat.status === "needs" && "ring-needs/50")}>
      <div className="flex items-center gap-2 border-b border-hx-stroke px-3 py-2.5 text-[12.5px]">
        <ProviderMark id={chat.provider} name={chat.name} size={14} />
        <span className="flex-1 truncate font-medium">{chat.title}</span>
        <StatusRing status={chat.status} size={13} decorative />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 px-3 py-2.5 text-[12px] leading-[1.5] text-hx-ink-2">
        <span className="text-[11px] text-hx-ink-3">{chat.project}</span>
        {chat.lines.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <div className="m-2 mt-0 rounded-[8px] bg-hx-select px-2.5 py-1.5 text-[11.5px] text-hx-ink-3">Reply…</div>
    </div>
  );
}

/** Focus mode: every running chat side by side. */
export function HxFocus(): ReactNode {
  return (
    <HarnessShell wall="moon-lake" wallPosition="80% 40%" layout="inset" rail="focus" title="Focus · 8 chats">
      <ViewBar title="Focus">
        <Pill>8 chats</Pill>
        <Segments options={["2 × 2", "4 × 2"]} active="4 × 2" />
      </ViewBar>
      <div className="grid h-[calc(100%-48px)] grid-cols-4 grid-rows-2 gap-2.5 p-3">
        {FOCUS.map((c, i) => (
          <Pane key={c.title + c.provider} chat={c} marks={{ ...hxIn("rise", 150 + i * 70), ...(i === 1 ? hxKey(true) : {}) }} />
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Board ---------- */

const COLUMNS: ReadonlyArray<{ name: string; status: AgentStatus; cards: readonly PaneChat[] }> = [
  { name: "Draft", status: "idle", cards: [FOCUS[5], { ...FOCUS[4], status: "idle", title: "Rename billing tables" }] },
  { name: "In progress", status: "working", cards: [FOCUS[0], FOCUS[3], FOCUS[4]] },
  { name: "Needs you", status: "needs", cards: [FOCUS[1], FOCUS[7]] },
  { name: "Done", status: "done", cards: [FOCUS[2], FOCUS[6]] },
];

/** The session board: chats sort themselves by what they need. */
export function HxBoard(): ReactNode {
  return (
    <HarnessShell wall="rain" wallPosition="20% 40%" layout="inset" rail="chats" title="Chats · Board">
      <ViewBar title="Chats">
        <Pill icon={<Plus />}>New chat</Pill>
        <Pill>All projects</Pill>
        <Segments options={["List", "Board"]} active="Board" />
      </ViewBar>
      <div className="grid grid-cols-4 gap-3 p-4">
        {COLUMNS.map((col, ci) => (
          <div key={col.name} {...(col.status === "needs" ? hxKey(true) : {})} className="flex flex-col gap-2 rounded-[14px] bg-hx-raise/60 p-2.5 ring-1 ring-hx-stroke">
            <div className="flex items-center gap-2 px-1 pb-1 text-[12.5px] font-medium">
              <StatusRing status={col.status} size={12} decorative />
              {col.name}
              <span className="text-hx-ink-3">{col.cards.length}</span>
            </div>
            {col.cards.map((c, i) => (
              <div key={c.title} {...hxIn("rise", 150 + ci * 150 + i * 80)} className="rounded-[10px] bg-hx-raise-2 p-3 shadow-soft ring-1 ring-hx-stroke">
                <div className="flex items-center gap-2 text-[12.5px] font-medium">
                  <ProviderMark id={c.provider} name={c.name} size={13} />
                  <span className="truncate">{c.title}</span>
                </div>
                <div className="mt-1.5 text-[12px] leading-[1.45] text-hx-ink-2">{c.lines[c.lines.length - 1]}</div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                  <span className="rounded-[5px] bg-hx-select px-1.5 py-0.5 text-hx-ink-2">{c.project}</span>
                  {col.status === "needs" ? (
                    <span className="flex items-center gap-1 rounded-[5px] bg-needs/18 px-1.5 py-0.5 text-needs">
                      <Clock className="size-3" /> Since 9:40
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Orchestrator ---------- */

const HELPERS: ReadonlyArray<{ provider: ProviderGlyphId; name: string; role: string; status: AgentStatus; fill: number; line: string }> = [
  { provider: "codex", name: "Codex", role: "API endpoint", status: "done", fill: 1, line: "GET /exports/:id returns a CSV stream." },
  { provider: "claude", name: "Claude", role: "Export button", status: "working", fill: 0.62, line: "Wiring the button to the job queue…" },
  { provider: "opencode", name: "OpenCode", role: "Tests", status: "working", fill: 0.4, line: "9 of 14 tests written." },
  { provider: "cursor", name: "Cursor", role: "Docs", status: "idle", fill: 0.1, line: "Waits for the API shape." },
];

/** One lead agent splits the work and four helpers run it in parallel. */
export function HxOrchestrator(): ReactNode {
  return (
    <HarnessShell wall="dusk-swing" wallPosition="12% 45%" activeChat="export" title="Ship the CSV export">
      <div className="flex h-full">
        <div className="flex flex-1 flex-col gap-5 px-8 pt-6">
          <UserBubble>Ship the CSV export: API, button, tests and docs.</UserBubble>
          <AgentMessage provider="claude" name="Lead" model="Claude · Opus 5.5">
            I split this into four parts and gave each one to a helper. I&apos;ll merge their work and check it when they&apos;re done.
          </AgentMessage>
        </div>
        <aside {...hxKey(true)} className="flex w-[420px] shrink-0 flex-col gap-2.5 border-l border-hx-stroke p-4">
          <div className="flex items-center gap-2 text-[12.5px] font-medium">
            Helpers <span className="text-hx-ink-3">4</span>
            <span className="ml-auto text-[12px] font-normal text-hx-ink-2">1 done · 2 working</span>
          </div>
          {HELPERS.map((h, i) => (
            <div key={h.role} {...hxIn("rise", 150 + i * 120)} className="rounded-[12px] bg-hx-raise-2 p-3.5 shadow-soft ring-1 ring-hx-stroke">
              <div className="flex items-center gap-2 text-[13px]">
                <ProviderMark id={h.provider} name={h.name} size={14} />
                <span className="font-medium">{h.role}</span>
                <span className="text-[12px] text-hx-ink-3">{h.name}</span>
                <span className="ml-auto">
                  <StatusRing status={h.status} size={13} decorative />
                </span>
              </div>
              <div className="mt-1.5 text-[12.5px] text-hx-ink-2">{h.line}</div>
              <span className="relative mt-2.5 block h-1 rounded-full bg-hx-select">
                <span
                  {...hxIn("fill", 700 + i * 120, { width: `${h.fill * 100}%` })}
                  className={cn("absolute inset-y-0 left-0 rounded-full", h.status === "done" ? "bg-done" : "bg-working")}
                />
              </span>
            </div>
          ))}
        </aside>
      </div>
    </HarnessShell>
  );
}

/* ---------- Sakhas ---------- */

const NEWS: ReadonlyArray<{ title: string; source: string; tint: HarnessTint }> = [
  { title: "Postgres 18 ships async I/O by default", source: "Postgres blog · 6:10", tint: "blue" },
  { title: "Bun 2 adds a built-in test UI", source: "Hacker News · 5:42", tint: "amber" },
  { title: "React Compiler is now stable", source: "react.dev · 4:55", tint: "teal" },
  { title: "Zerodha opens its rate-limit library", source: "GitHub trending · 3:30", tint: "green" },
];

/** A Sakha: an always-on agent with its own memory and schedule. */
export function HxMonos(): ReactNode {
  return (
    <HarnessShell wall="misty-dawn" wallPosition="15% 45%" nav="monos" title="Morning scan">
      <div className="flex flex-col gap-5 p-7">
        <div className="flex items-center gap-4">
          <span className={cn("grid size-14 place-items-center rounded-[16px] text-[22px] font-semibold text-white", HX_TINT.amber.dot)}>M</span>
          <div>
            <div className="text-[20px] font-semibold tracking-[-0.01em]">Morning scan</div>
            <div className="text-[13px] text-hx-ink-2">Sakha · Claude Sonnet 5.5 · since October</div>
          </div>
          <span className="ml-auto flex gap-1.5">
            <Pill icon={<Clock />} className="text-hx-ink" marks={{ ...hxIn("pop", 200), ...hxKey() }}>
              Every day · 7:30
            </Pill>
            <Pill>Next run in 14h</Pill>
          </span>
        </div>
        <div className="flex w-[760px] flex-col gap-2">
          <div className="text-[11px] font-medium tracking-[0.04em] text-hx-ink-3">WHAT IT REMEMBERS</div>
          <div className="flex flex-wrap gap-1.5">
            {["You read Postgres and React news", "Skip crypto", "Short summaries, links first", "Indian dev tools", "You work 9:30–19:00"].map((m) => (
              <Pill key={m} className="h-7 text-[12px]">
                {m}
              </Pill>
            ))}
          </div>
        </div>
        <div {...hxKey(true)} className="w-[760px] rounded-[14px] bg-hx-raise p-4 ring-1 ring-hx-stroke">
          <div className="mb-2 flex items-center gap-2 text-[13px] font-medium">
            <Newspaper className="size-4" /> This morning
            <span className="font-normal text-hx-ink-3">7:30 · 4 stories</span>
            <span {...hxIn("rise", 1200)} className="ml-auto flex items-center gap-1 text-[12px] font-normal text-done">
              <Check className="size-3.5" /> Sent to your phone
            </span>
          </div>
          {NEWS.map((n, i) => (
            <div key={n.title} {...hxIn("rise", 450 + i * 110)} className="flex items-center gap-3 border-t border-hx-stroke py-2.5 text-[13px]">
              <span className={cn("size-2 rounded-full", HX_TINT[n.tint].dot)} />
              <span className="flex-1">{n.title}</span>
              <span className="text-[12px] text-hx-ink-3">{n.source}</span>
              <ChevronRight className="size-3.5 text-hx-ink-3" />
            </div>
          ))}
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Interactive ---------- */

/** The real Claude Code session, shown as a calm chat with a Terminal switch. */
export function HxInteractive(): ReactNode {
  return (
    <HarnessShell wall="sunset" wallPosition="22% 50%" activeChat="export" title="Write the export spec">
      <ViewBar title="Write the export spec">
        <Pill icon={<ProviderMark id="claude" name="Claude" size={12} />}>Claude Code · Interactive</Pill>
        <Segments options={["Chat", "Terminal"]} active="Chat" />
      </ViewBar>
      <div className="ml-auto flex w-[680px] flex-col gap-4 px-8 pt-6">
        <UserBubble>Run the tests, then push the fix.</UserBubble>
        <AgentMessage provider="claude" name="Claude" model="Opus 5.5">
          <div className="flex flex-col gap-2">
            <div className="rounded-[10px] bg-hx-raise ring-1 ring-hx-stroke">
              <div className="flex items-center gap-2 border-b border-hx-stroke px-3 py-2 text-[12px] text-hx-ink-2">
                <SquareTerminal className="size-3.5" /> Bash <Code>npm test</Code>
                <span className="ml-auto flex items-center gap-1 text-done">
                  <Check className="size-3.5" /> 42 passed
                </span>
              </div>
              <div className="px-3 py-2 font-code text-[11.5px] leading-[1.6] text-hx-ink-2">
                <div {...hxIn("rise", 200)}>✓ session.test.ts (4)</div>
                <div {...hxIn("rise", 380)}>✓ export.test.ts (9)</div>
                <div {...hxIn("rise", 560)} className="text-hx-ink-3">
                  Test files 12 passed · 3.1s
                </div>
              </div>
            </div>
            All green. Pushing needs your OK.
          </div>
        </AgentMessage>
        <div {...hxIn("pop", 1000)} {...hxKey(true)} className="ml-9 rounded-[12px] bg-hx-raise-2 p-3.5 shadow-soft ring-1 ring-needs/50">
          <div className="flex items-center gap-2 text-[12.5px] font-medium">
            <StatusRing status="needs" size={12} decorative /> Claude wants to run
          </div>
          <div className="mt-1.5 rounded-[7px] bg-hx-select px-2.5 py-1.5 font-code text-[12px]">git push origin fix/redirect</div>
          <div className="mt-2.5 flex gap-1.5 text-[12px]">
            <HxButton {...hxIn("press", 1800)}>Yes</HxButton>
            <HxButton tone="glass">Always for git push</HxButton>
            <HxButton tone="glass">No</HxButton>
          </div>
        </div>
      </div>
      <HxComposer className="absolute bottom-5 right-8 w-[620px]" chips={["Opus 5.5 · Interactive", "High", "Ask"]} />
    </HarnessShell>
  );
}
