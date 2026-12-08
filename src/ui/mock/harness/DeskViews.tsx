"use client";

import {
  Bell,
  Check,
  ChevronRight,
  CircleDot,
  FileCode2,
  Folder,
  GitBranch,
  GitCommitHorizontal,
  Hammer,
  Image as ImageIcon,
  MonitorSmartphone,
  Plug,
  RotateCcw,
  Sparkles,
  SquareTerminal,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../../cn";
import { HariEmblem } from "../../primitives/HariEmblem";
import { ProviderMark } from "../../primitives/ProviderMark";
import { StatusRing } from "../../primitives/StatusRing";
import { WALL_CLASS, type Wallpaper } from "../../primitives/Stage";
import { AgentMessage, Code, HxComposer, hxIn, hxKey, Pill, Segments, UserBubble, ViewBar, HxButton } from "./parts";
import { HarnessShell } from "./Shell";

/* Sheet section 3, "Ship the code", and section 6, "Make it yours". */

function Toggle({ on }: { on: boolean }): ReactNode {
  return (
    <span className={cn("relative inline-block h-[18px] w-8 rounded-full", on ? "bg-hx-accent" : "bg-hx-select")}>
      <span className={cn("absolute top-[2px] size-[14px] rounded-full bg-white shadow-soft", on ? "left-[16px]" : "left-[2px]")} />
    </span>
  );
}

/* ---------- Git, worktrees & checkpoints ---------- */

const DIFF: ReadonlyArray<{ kind: "ctx" | "add" | "del"; text: string }> = [
  { kind: "ctx", text: "export async function refreshSession(req) {" },
  { kind: "del", text: "  const token = readCookie(req, \"sid\");" },
  { kind: "add", text: "  const token = await renewCookie(req, \"sid\");" },
  { kind: "add", text: "  if (!token) return redirect(\"/login\");" },
  { kind: "ctx", text: "  return verify(token);" },
  { kind: "ctx", text: "}" },
];

/** Diffs, commits and a worktree per task, plus undo for every turn. */
export function HxGit(): ReactNode {
  return (
    <HarnessShell wall="sunset" wallPosition="30% 40%" activeChat="redirect" title="Changes">
      <ViewBar title="Changes">
        <Pill icon={<GitBranch />} className="text-hx-ink">
          worktree · fix-login
        </Pill>
        <Pill icon={<RotateCcw />}>Undo turn 14</Pill>
      </ViewBar>
      <div className="grid grid-cols-[260px_1fr] gap-4 p-4">
        <div className="flex flex-col gap-1 text-[12.5px]">
          {[
            ["session.ts", "+3 −1", true],
            ["guard.ts", "+6 −2", false],
            ["session.test.ts", "+41", false],
          ].map(([file, n, on], i) => (
            <div key={String(file)} {...hxIn("rise", 100 + i * 80)} className={cn("flex items-center gap-2 rounded-[8px] px-2.5 py-1.5", on && "bg-hx-select font-medium")}>
              <Check className="size-3.5 text-done" />
              <span className="flex-1 truncate font-code">{file}</span>
              <span className="tabular-nums text-hx-ink-3">{n}</span>
            </div>
          ))}
          <div {...hxIn("rise", 500)} className="mt-3 rounded-[10px] bg-hx-raise-2 p-3 shadow-soft ring-1 ring-hx-stroke">
            <div className="text-[12.5px]">Renew the session cookie before the guard reads it</div>
            <HxButton {...hxIn("press", 1100)} className="mt-3 flex">
              <GitCommitHorizontal /> Commit 3 files
            </HxButton>
          </div>
        </div>
        <div {...hxKey(true)} className="overflow-hidden rounded-[12px] bg-hx-raise-2 font-code text-[12.5px] leading-[1.9] shadow-soft ring-1 ring-hx-stroke">
          <div className="border-b border-hx-stroke px-4 py-2 font-app text-[12px] text-hx-ink-2">src/auth/session.ts</div>
          {DIFF.map((l, i) => (
            <div
              key={l.text}
              {...hxIn("rise", 250 + i * 70)}
              className={cn("flex gap-3 px-4", l.kind === "add" && "bg-done/14", l.kind === "del" && "bg-needs/12 text-hx-ink-2")}
            >
              <span className="w-6 shrink-0 text-right text-hx-ink-3">{12 + i}</span>
              <span className="w-3 shrink-0">{l.kind === "add" ? "+" : l.kind === "del" ? "−" : ""}</span>
              <span className="whitespace-pre">{l.text}</span>
            </div>
          ))}
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Plan, then build ---------- */

/** Plan with one model, then build the plan with any other. */
export function HxPlan(): ReactNode {
  return (
    <HarnessShell wall="misty-dawn" wallPosition="70% 40%" activeChat="export" title="Plan · CSV export">
      <div className="flex h-full flex-col gap-4 px-8 pt-6">
        <UserBubble>Plan the CSV export before writing any code.</UserBubble>
        <AgentMessage provider="claude" name="Claude" model="Opus 5.5 · Plan">
          <div {...hxKey(true)} className="mt-1 w-[640px] rounded-[14px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-stroke">
            <div className="flex items-center gap-2 text-[13px] font-medium">
              Plan
              <span className="text-hx-ink-3">4 steps · 3 files</span>
            </div>
            <ol className="mt-2.5 flex flex-col gap-1.5 text-[13px]">
              {["Add an export job to the queue", "Stream rows as CSV from /exports/:id", "Button and progress in the toolbar", "Tests for empty and 1M-row tables"].map((s, i) => (
                <li key={s} {...hxIn("rise", 150 + i * 90)} className="flex gap-2.5">
                  <span className="w-4 shrink-0 tabular-nums text-hx-ink-3">{i + 1}.</span>
                  {s}
                </li>
              ))}
            </ol>
            <div className="mt-4 flex items-center gap-2">
              <HxButton {...hxIn("press", 1000)}>
                <Hammer /> Build with
                <ProviderMark id="codex" name="Codex" size={13} /> Codex
              </HxButton>
              <Pill>Edit plan</Pill>
            </div>
          </div>
        </AgentMessage>
      </div>
    </HarnessShell>
  );
}

/* ---------- Work from your issues ---------- */

const ISSUES: ReadonlyArray<{ source: string; id: string; title: string; label: string }> = [
  { source: "GitHub", id: "#412", title: "Login redirect loops after deploy", label: "bug" },
  { source: "Linear", id: "ENG-88", title: "CSV export for the reports table", label: "feature" },
  { source: "ClickUp", id: "86c1x", title: "Dark mode tokens for the landing page", label: "design" },
  { source: "Jira", id: "OPS-17", title: "Rotate the staging database password", label: "ops" },
];

/** Issues from GitHub, Linear, Jira and ClickUp, one click from a session. */
export function HxIssues(): ReactNode {
  return (
    <HarnessShell wall="moon-lake" wallPosition="80% 40%" nav="inbox" title="Inbox">
      <ViewBar title="Inbox">
        <Segments options={["Assigned", "Mentioned", "All"]} active="Assigned" />
      </ViewBar>
      <div className="flex w-[860px] flex-col gap-2 p-4">
        {ISSUES.map((it, i) => (
          <div
            key={it.id}
            {...hxIn("rise", 100 + i * 90)}
            {...(i === 0 ? hxKey(true) : {})}
            className={cn("flex items-center gap-3 rounded-[12px] px-4 py-3 text-[13px]", i === 0 ? "bg-hx-raise-2 shadow-soft ring-1 ring-hx-stroke" : "bg-hx-raise/60")}
          >
            <CircleDot className="size-4 text-done" />
            <span className="w-16 shrink-0 text-[12px] text-hx-ink-3">{it.source}</span>
            <span className="w-16 shrink-0 font-code text-[12px] text-hx-ink-2">{it.id}</span>
            <span className="flex-1 truncate">{it.title}</span>
            <Pill>{it.label}</Pill>
            {i === 0 ? (
              <HxButton {...hxIn("press", 900)}>
                Start session <ChevronRight />
              </HxButton>
            ) : null}
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- MCP & Skills ---------- */

const SERVERS: ReadonlyArray<{ name: string; tools: number; ok: boolean; on: readonly ProviderGlyphId[] }> = [
  { name: "postgres", tools: 6, ok: true, on: ["claude", "codex", "opencode"] },
  { name: "figma", tools: 12, ok: true, on: ["claude", "cursor"] },
  { name: "playwright", tools: 21, ok: true, on: ["claude", "codex"] },
  { name: "sentry", tools: 8, ok: false, on: ["codex"] },
];

/** Add, test and turn on MCP servers and skills, for every agent at once. */
export function HxMcp(): ReactNode {
  return (
    <HarnessShell wall="dusk" title="Settings · MCP">
      <ViewBar title="MCP servers">
        <Segments options={["MCP", "Skills"]} active="MCP" />
        <Pill icon={<Plug />}>Add server</Pill>
      </ViewBar>
      <div className="flex w-[820px] flex-col gap-2 p-4">
        {SERVERS.map((s, i) => (
          <div
            key={s.name}
            {...hxIn("rise", 100 + i * 90)}
            {...(i === 0 ? hxKey(true) : {})}
            className="grid grid-cols-[1fr_140px_auto] items-center gap-4 rounded-[12px] bg-hx-raise-2 px-4 py-3 text-[13px] shadow-soft ring-1 ring-hx-stroke"
          >
            <span className="flex items-center gap-2.5">
              <span className={cn("size-2 rounded-full", s.ok ? "bg-done" : "bg-needs")} />
              <span className="font-medium">{s.name}</span>
              <span className="text-[12px] text-hx-ink-3">{s.ok ? `${s.tools} tools` : "Didn't start · Test"}</span>
            </span>
            <span className="flex gap-1.5">
              {s.on.map((p) => (
                <span key={p} className="grid size-6 place-items-center rounded-[7px] bg-hx-select">
                  <ProviderMark id={p} name={p} size={13} />
                </span>
              ))}
            </span>
            <Toggle on={s.ok} />
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Editor & terminal ---------- */

const TREE = ["src", "  auth", "    guard.ts", "    session.ts", "  exports", "tests", "package.json"] as const;

/** The built-in editor and a terminal per project, beside the chat. */
export function HxEditor(): ReactNode {
  return (
    <HarnessShell wall="peacock" wallPosition="40% 50%" activeChat="redirect" title="session.ts">
      <div className="grid h-full grid-cols-[200px_1fr]">
        <div className="flex flex-col gap-0.5 border-r border-hx-stroke p-3 font-code text-[12px] text-hx-ink-2">
          {TREE.map((t) => {
            const depth = t.length - t.trimStart().length;
            const name = t.trim();
            const file = name.includes(".");
            return (
              <span key={t} className={cn("flex items-center gap-1.5 rounded-[6px] px-1.5 py-0.5", name === "session.ts" && "bg-hx-select text-hx-ink")} style={{ paddingLeft: depth * 6 + 6 }}>
                {file ? <FileCode2 className="size-3.5 shrink-0" /> : <Folder className="size-3.5 shrink-0" />}
                {name}
              </span>
            );
          })}
        </div>
        <div className="flex min-w-0 flex-col">
          <div {...hxKey(true)} className="flex-1 p-4 font-code text-[13px] leading-[1.85]">
            {[
              ["import", " { renewCookie, verify } from \"./cookies\";"],
              ["", ""],
              ["export async function", " refreshSession(req) {"],
              ["  const", " token = await renewCookie(req, \"sid\");"],
              ["  if", " (!token) return redirect(\"/login\");"],
              ["  return", " verify(token);"],
              ["}", ""],
            ].map(([kw, rest], i) => (
              <div key={i} {...hxIn("rise", 100 + i * 60)} className="flex gap-4">
                <span className="w-5 text-right text-hx-ink-3">{i + 1}</span>
                <span className="whitespace-pre">
                  <span className="text-hx-accent">{kw}</span>
                  {rest}
                </span>
              </div>
            ))}
          </div>
          <div className="h-[260px] border-t border-hx-stroke bg-hx-raise/60 p-3 font-code text-[12px] leading-[1.75]">
            <div className="mb-1.5 flex items-center gap-2 font-app text-[12px] text-hx-ink-2">
              <SquareTerminal className="size-3.5" /> Terminal · fix-login
            </div>
            <div {...hxIn("rise", 600)}>$ npm test -- session</div>
            <div {...hxIn("rise", 900)} className="text-done">
              ✓ renews an expired cookie (12 ms)
            </div>
            <div {...hxIn("rise", 1050)} className="text-done">
              ✓ keeps a fresh session (4 ms)
            </div>
            <div {...hxIn("rise", 1200)} className="text-hx-ink-2">
              Tests 2 passed
            </div>
          </div>
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Live wallpapers & glass ---------- */

const WALLS: readonly Wallpaper[] = ["rain", "moon-lake", "sunset", "misty-dawn", "dusk-swing", "peacock"];

/** Video wallpapers, effects and glass, set to taste. */
export function HxWallpaper(): ReactNode {
  return (
    <HarnessShell wall="rain" wallPosition="30% 40%" title="Settings · Appearance" glass="frost">
      <ViewBar title="Appearance">
        <Segments options={["Light", "Dark", "System"]} active="System" />
      </ViewBar>
      <div className="flex w-[860px] flex-col gap-4 p-5">
        <div {...hxKey(true)} className="grid grid-cols-3 gap-2.5">
          {WALLS.map((w, i) => (
            <span
              key={w}
              {...hxIn("pop", 100 + i * 70)}
              className={cn("relative h-[96px] overflow-hidden rounded-[10px] bg-cover bg-center ring-1 ring-hx-stroke", WALL_CLASS[w], i === 0 && "ring-2 ring-hx-accent")}
            >
              {i === 0 ? <span className="absolute left-2 top-2 rounded-[5px] bg-black/50 px-1.5 py-0.5 text-[10.5px] font-medium text-white">Live</span> : null}
            </span>
          ))}
        </div>
        {[
          ["Glass", 0.7],
          ["Blur behind", 0.45],
          ["Wallpaper dim", 0.2],
        ].map(([label, v], i) => (
          <div key={String(label)} className="grid grid-cols-[140px_1fr_40px] items-center gap-4 text-[13px]">
            <span>{label}</span>
            <span className="relative block h-1.5 rounded-full bg-hx-select">
              <span {...hxIn("fill", 600 + i * 120, { width: `${Number(v) * 100}%` })} className="absolute inset-y-0 left-0 rounded-full bg-hx-accent" />
            </span>
            <span className="text-right tabular-nums text-hx-ink-2">{Math.round(Number(v) * 100)}%</span>
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Accent & fonts ---------- */

const ACCENTS = ["bg-hx-accent", "bg-tint-teal", "bg-tint-purple", "bg-tint-rose", "bg-tint-amber", "bg-tint-green"] as const;
const FONTS = [
  { name: "Geist", cls: "font-[family-name:var(--font-geist)]" },
  { name: "Geist Mono", cls: "font-mono" },
  { name: "System", cls: "font-sans" },
] as const;

/** Your accent colour, font and text size, across the whole app. */
export function HxTheme(): ReactNode {
  return (
    <HarnessShell wall="peacock" wallPosition="60% 40%" activeChat="landing" title="Settings · Appearance">
      <ViewBar title="Theme">
        <Segments options={["Small", "Medium", "Large"]} active="Medium" />
      </ViewBar>
      <div className="grid grid-cols-[360px_1fr] gap-4 p-5">
        <div className="flex flex-col gap-4 rounded-[14px] bg-hx-raise-2 p-4 shadow-soft ring-1 ring-hx-stroke">
          <span className="text-[12px] text-hx-ink-2">Accent</span>
          <div {...hxKey(true)} className="flex gap-2.5">
            {ACCENTS.map((c, i) => (
              <span
                key={c}
                {...hxIn("pop", 100 + i * 60)}
                className={cn("size-7 rounded-full ring-1 ring-hx-stroke", c, i === 0 && "ring-2 ring-hx-ink ring-offset-2 ring-offset-hx-raise-2")}
              />
            ))}
          </div>
          <span className="mt-1 text-[12px] text-hx-ink-2">Font</span>
          <div className="flex flex-col gap-1">
            {FONTS.map((f, i) => (
              <span
                key={f.name}
                {...hxIn("rise", 300 + i * 80)}
                className={cn("flex items-center gap-3 rounded-[9px] px-3 py-2 text-[13px]", i === 0 && "bg-hx-select font-medium")}
              >
                <span className={cn("w-7 text-[17px]", f.cls)}>Aa</span>
                {f.name}
                {i === 0 ? <Check className="ml-auto size-3.5 text-hx-accent" /> : null}
              </span>
            ))}
          </div>
        </div>
        <div {...hxIn("rise", 450)} className="flex flex-col gap-4 rounded-[14px] bg-hx-raise/60 p-5 ring-1 ring-hx-stroke">
          <span className="text-[12px] text-hx-ink-2">Preview</span>
          <UserBubble>Make the export button match the toolbar.</UserBubble>
          <AgentMessage provider="claude" name="Claude">
            Done. It now uses the toolbar&apos;s size and your accent colour.
          </AgentMessage>
          <span className="w-fit rounded-[8px] bg-hx-accent px-3 py-1.5 text-[12.5px] font-medium text-hx-on-accent">Export CSV</span>
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Zen & layouts ---------- */

/** Split panes and tabs when you need them, one quiet chat when you don't. */
export function HxZen(): ReactNode {
  return (
    <HarnessShell wall="misty-dawn" wallPosition="50% 45%" layout="inset" rail="chats" title="Zen · 2 panes">
      <div className="flex h-10 items-center gap-1 border-b border-hx-stroke px-3 text-[12.5px]">
        {["Fix the login redirect", "Write the export spec", "Landing page hero"].map((t, i) => (
          <span key={t} className={cn("rounded-[8px] px-3 py-1", i < 2 ? "bg-hx-select font-medium" : "text-hx-ink-3")}>
            {t}
          </span>
        ))}
        <span className="ml-auto">
          <Segments options={["Zen", "Split", "Tabs"]} active="Split" />
        </span>
      </div>
      <div {...hxKey(true)} className="grid h-[calc(100%-40px)] grid-cols-2 gap-2.5 p-3">
        {[
          { p: "codex" as const, n: "Codex", ask: "Why does the redirect loop?", a: "The guard reads the cookie before it refreshes." },
          { p: "claude" as const, n: "Claude", ask: "Draft the export spec.", a: "Six sections. Should archived rows be included?" },
        ].map((c, i) => (
          <div key={c.n} {...hxIn("rise", 150 + i * 150)} className="flex flex-col gap-4 rounded-[12px] bg-hx-raise/60 p-5 ring-1 ring-hx-stroke">
            <UserBubble>{c.ask}</UserBubble>
            <AgentMessage provider={c.p} name={c.n}>
              {c.a}
            </AgentMessage>
            <HxComposer className="mt-auto" chips={[c.n]} />
          </div>
        ))}
      </div>
    </HarnessShell>
  );
}

/* ---------- Look experiments ---------- */

/** Small extras to try: a spotlight while you write, a cursor light, grain. */
export function HxLook(): ReactNode {
  return (
    <HarnessShell wall="dusk-swing" wallPosition="20% 50%" activeChat="landing" title="Settings · Experiments">
      <ViewBar title="Look experiments">
        <Pill icon={<Sparkles />}>Labs</Pill>
      </ViewBar>
      <div className="grid grid-cols-[1fr_380px] gap-4 p-5">
        <div className="relative overflow-hidden rounded-[14px] bg-hx-raise/50 p-6 ring-1 ring-hx-stroke">
          <span {...hxIn("pop", 300)} aria-hidden className="absolute -left-10 top-6 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.5),transparent_65%)]" />
          <div className="relative flex flex-col gap-3">
            <div className="flex flex-col gap-4 opacity-40">
              <UserBubble>Why does the redirect loop?</UserBubble>
              <AgentMessage provider="codex" name="Codex">
                The guard reads the cookie before it refreshes.
              </AgentMessage>
            </div>
            <div className="flex gap-1.5">
              {["bg-tint-teal", "bg-tint-amber", "bg-tint-purple", "bg-tint-rose"].map((c) => (
                <span key={c} className={cn("h-1 w-7 rounded-full", c)} />
              ))}
            </div>
            <div {...hxKey(true)}>
              <HxComposer placeholder="Writing in the spotlight…" />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1 rounded-[14px] bg-hx-raise-2 p-2 shadow-soft ring-1 ring-hx-stroke">
          {[
            ["Spotlight while writing", true],
            ["Cursor light", true],
            ["Film grain", false],
            ["Coloured prompt ticks", true],
          ].map(([label, on], i) => (
            <div key={String(label)} {...hxIn("rise", 100 + i * 80)} className="flex items-center justify-between rounded-[9px] px-3 py-2.5 text-[13px]">
              {label}
              <Toggle on={Boolean(on)} />
            </div>
          ))}
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Native on Windows ---------- */

/** A real Windows app: tray, toasts, no console flashes. */
export function HxWindows(): ReactNode {
  return (
    <HarnessShell wall="valley" wallPosition="70% 40%" activeChat="export" title="Hari">
      <div className="relative h-full">
        <div className="flex flex-col gap-4 px-8 pt-[300px] opacity-70">
          <UserBubble>Run the full test suite and tell me when it&apos;s done.</UserBubble>
          <AgentMessage provider="claude" name="Claude">
            Running 412 tests in <Code>student_dash</Code>…
          </AgentMessage>
        </div>
        <div {...hxKey(true)} className="absolute right-5 top-5 flex w-[400px] flex-col gap-2.5">
          <div {...hxIn("rise", 200)} className="rounded-[12px] bg-hx-raise-2 p-3.5 shadow-float ring-1 ring-hx-stroke">
            <div className="flex items-center gap-2 text-[12px] text-hx-ink-2">
              <HariEmblem size={14} /> Hari <span className="ml-auto">now</span>
            </div>
            <div className="mt-1.5 flex items-center gap-2 text-[13.5px] font-medium">
              <StatusRing status="done" size={13} decorative /> Claude finished
            </div>
            <div className="text-[12.5px] text-hx-ink-2">412 tests passed in student_dash.</div>
            <div className="mt-2.5 flex gap-1.5">
              <Pill>Open chat</Pill>
              <Pill>Dismiss</Pill>
            </div>
          </div>
          <div {...hxIn("rise", 600)} className="rounded-[12px] bg-hx-raise-2 p-2 text-[13px] shadow-float ring-1 ring-hx-stroke">
            {[
              [<Bell key="b" />, "2 chats need you"],
              [<MonitorSmartphone key="m" />, "Phone connected"],
              [<ImageIcon key="i" />, "Next wallpaper"],
            ].map(([icon, label]) => (
              <div key={String(label)} className="flex items-center gap-2.5 rounded-[8px] px-2.5 py-1.5 [&_svg]:size-3.5 [&_svg]:text-hx-ink-2">
                {icon}
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </HarnessShell>
  );
}
