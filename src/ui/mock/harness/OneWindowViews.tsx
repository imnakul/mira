"use client";

import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Circle,
  Diamond,
  FileText,
  Hand,
  Image as ImageIcon,
  Link2,
  MousePointer2,
  Pencil,
  Plus,
  RotateCw,
  Square,
  Type,
  Upload,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../../cn";
import { ProviderMark } from "../../primitives/ProviderMark";
import { AgentMessage, Code, HxComposer, hxIn, hxKey, Pill, roughRect, Segments, UserBubble, ViewBar } from "./parts";
import { PhShare } from "../android/Screens";
import { HarnessShell } from "./Shell";

/* ---------- Every agent in one chat ---------- */


/** A chat that started with Claude and carries on with Codex, the whole thread intact. */
export function HxAgents(): ReactNode {
  return (
    <HarnessShell wall="moon-lake" wallPosition="78% 40%" nav="none" activeChat="redirect" title="Fix the login redirect">
      <ViewBar title="Fix the login redirect">
        <Pill icon={<ProviderMark id="claude" name="Claude" size={12} />} className="line-through decoration-hx-ink-3">
          Claude
        </Pill>
        <ArrowRight className="size-3.5 text-hx-ink-3" />
        <Pill icon={<ProviderMark id="codex" name="Codex" size={12} />} className="font-medium text-hx-ink">
          Codex · GPT-6
        </Pill>
      </ViewBar>
      <div className="flex w-[700px] flex-col gap-5 px-10 pt-6">
        <UserBubble>The login redirect loops after the token refresh. Can you find why?</UserBubble>
        <AgentMessage provider="claude" name="Claude" model="Sonnet 5.5">
          Found it. <Code>refreshSession()</Code> writes the cookie after the redirect fires, so the guard still reads the old token and sends you
          back to <Code>/login</Code>.
          <div className="mt-2 flex gap-1.5">
            <Pill>Read session.ts</Pill>
            <Pill>Edited 2 files</Pill>
          </div>
        </AgentMessage>
        <div {...hxIn("pop", 250)} {...hxKey(true)} className="flex items-center gap-3 text-[12px] text-hx-ink-2">
          <span className="h-px flex-1 bg-hx-stroke" />
          <span className="flex items-center gap-2 rounded-full bg-hx-raise-2 px-3 py-1 ring-1 ring-hx-stroke">
            <ProviderMark id="codex" name="Codex" size={12} />
            Continued with Codex · all 14 messages came along
          </span>
          <span className="h-px flex-1 bg-hx-stroke" />
        </div>
        <UserBubble marks={hxIn("rise", 800)}>Now write tests for the fix.</UserBubble>
        <AgentMessage provider="codex" name="Codex" model="GPT-6" marks={hxIn("rise", 1250)}>
          Added 4 tests to <Code>session.test.ts</Code> that cover the refresh, the guard and the redirect. All 4 pass.
          <div {...hxIn("rise", 1800)} className="mt-2 flex gap-1.5">
            <Pill icon={<Check className="text-done" />}>4 passed</Pill>
            <Pill>+86 −3</Pill>
          </div>
        </AgentMessage>
      </div>
      <HxComposer className="absolute bottom-5 left-10 w-[620px]" chips={["Codex · GPT-6", "Medium", "Auto"]} />
    </HarnessShell>
  );
}

/* ---------- Whiteboard ---------- */

function SketchBox({ x, y, w, h, label, tone, dashed, ms = 0 }: { x: number; y: number; w: number; h: number; label: string; tone: string; dashed?: boolean; ms?: number }): ReactNode {
  return (
    <g {...hxIn("rise", ms)}>
      <path d={roughRect(x, y, w, h, 1)} className={tone} strokeWidth={2} fill="none" strokeDasharray={dashed ? "6 7" : undefined} strokeLinecap="round" />
      <path d={roughRect(x + 1.5, y - 1, w - 2, h + 1, 2.3)} className={tone} strokeWidth={1} fill="none" opacity={dashed ? 0 : 0.5} />
      <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" className="fill-hx-ink font-note text-[17px]">
        {label}
      </text>
    </g>
  );
}

function SketchArrow({ d, ms = 0 }: { d: string; ms?: number }): ReactNode {
  return <path {...hxIn("draw", ms)} pathLength={1} d={d} className="stroke-hx-ink-2" strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
}

/** The whiteboard with its agent panel: the agent is drawing the sign-up flow. */
export function HxWhiteboard(): ReactNode {
  return (
    <HarnessShell wall="rain" wallPosition="20% 40%" nav="whiteboard" title="Whiteboard · Sign-up flow">
      <div className="flex h-full">
        <div
          className="relative flex-1"
          style={{ backgroundImage: "radial-gradient(var(--color-hx-stroke) 1.2px, transparent 1.2px)", backgroundSize: "22px 22px" }}
        >
          <div className="absolute left-1/2 top-4 flex -translate-x-1/2 items-center gap-0.5 rounded-[11px] bg-hx-raise-2 p-1 text-hx-ink-2 shadow-soft ring-1 ring-hx-stroke [&_svg]:size-4">
            {[Hand, MousePointer2, Square, Diamond, Circle, ArrowRight, Pencil, Type, ImageIcon].map((Icon, i) => (
              <span key={i} className={cn("grid size-8 place-items-center rounded-[8px]", i === 2 && "bg-hx-select text-hx-ink")}>
                <Icon />
              </span>
            ))}
          </div>
          <svg width="640" height="460" viewBox="0 0 640 460" className="absolute left-[190px] top-[96px]" aria-hidden {...hxKey(true)}>
            <SketchBox x={20} y={30} w={170} h={74} label="Sign up" tone="stroke-tint-blue" ms={200} />
            <SketchArrow d="M196 68 C 250 60, 280 64, 326 70 M316 61 L 328 70 L 315 78" ms={500} />
            <SketchBox x={332} y={30} w={190} h={74} label="Verify email" tone="stroke-tint-purple" ms={750} />
            <SketchArrow d="M428 110 C 432 160, 430 190, 428 230 M419 219 L 428 232 L 437 219" ms={1050} />
            <SketchBox x={318} y={238} w={220} h={78} label="Create workspace" tone="stroke-tint-green" ms={1300} />
            <SketchArrow d="M330 92 C 250 150, 170 190, 120 240 M118 226 L 117 243 L 133 238" ms={1600} />
            <SketchBox x={20} y={246} w={180} h={70} label="Link expired" tone="stroke-tint-coral" dashed ms={1850} />
            <g {...hxIn("cursor", 1700)}>
              <g transform="translate(196 300)">
                <path d="M0 0 L 0 17 L 5 12 L 9 21 L 12 19 L 8 11 L 15 11 Z" className="fill-tint-coral stroke-white" strokeWidth={1.2} />
                <rect x="16" y="16" width="66" height="22" rx="6" className="fill-tint-coral" />
                <text x="49" y="31" textAnchor="middle" className="fill-white font-app text-[11.5px] font-medium">
                  Claude
                </text>
              </g>
            </g>
          </svg>
        </div>
        <aside className="flex w-[340px] shrink-0 flex-col border-l border-hx-stroke">
          <ViewBar title="Agent">
            <Pill>Sheet 2</Pill>
          </ViewBar>
          <div className="flex flex-1 flex-col gap-4 p-4">
            <UserBubble className="max-w-[90%]">Sketch the sign-up flow: email, verify, workspace. Show the error path too.</UserBubble>
            <AgentMessage provider="claude" name="Claude">
              Drawing it now: three steps, plus what happens when the link expires.
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Pill>Added 4 shapes</Pill>
                <Pill>3 arrows</Pill>
              </div>
            </AgentMessage>
          </div>
          <HxComposer className="m-3" placeholder="Ask, build, / for commands…" chips={["Sonnet 5.5 · Interactive", "Auto"]} />
        </aside>
      </div>
    </HarnessShell>
  );
}

/* ---------- Browser ---------- */

/** Hari's browser on a dev server, with an element picked into the composer. */
export function HxBrowser(): ReactNode {
  return (
    <HarnessShell wall="dusk-swing" wallPosition="85% 45%" nav="browser" title="Browser">
      <div className="flex h-10 items-end gap-1 border-b border-hx-stroke px-3 text-[12px]">
        {[
          { t: "Settings · Rigorup", on: true },
          { t: "localhost:3000/api/health", on: false },
          { t: "Storybook", on: false },
        ].map((tab) => (
          <span
            key={tab.t}
            className={cn("flex h-8 w-[200px] items-center gap-2 rounded-t-[9px] px-3", tab.on ? "bg-hx-raise-2 text-hx-ink" : "text-hx-ink-2")}
          >
            <span className={cn("size-2 rounded-full", tab.on ? "bg-done" : "bg-hx-ink-3")} />
            <span className="flex-1 truncate">{tab.t}</span>
            <X className="size-3 text-hx-ink-3" />
          </span>
        ))}
        <Plus className="mb-2 ml-1 size-3.5 text-hx-ink-3" />
      </div>
      <div className="flex h-11 items-center gap-3 border-b border-hx-stroke px-3 text-hx-ink-2 [&>svg]:size-4">
        <ArrowLeft />
        <ArrowRight />
        <RotateCw />
        <span className="flex h-7 flex-1 items-center gap-2 rounded-[8px] bg-hx-raise px-3 text-[12.5px] ring-1 ring-hx-stroke">
          <span className="text-hx-ink">localhost:5173</span>
          <span className="text-hx-ink-3">/settings</span>
        </span>
        <span className="relative">
          <Pill className="text-hx-ink" icon={<span className="size-1.5 rounded-full bg-done" />}>
            3 dev servers
          </Pill>
        </span>
      </div>

      <div className="relative flex h-full">
        {/* The dev-server list, open */}
        <div className="absolute right-3 top-2 z-10 w-[280px] rounded-[12px] bg-hx-raise-2 p-1.5 text-[12.5px] shadow-float ring-1 ring-hx-stroke">
          {[
            { port: ":5173", name: "web · vite", on: true },
            { port: ":3000", name: "api · node", on: false },
            { port: ":6006", name: "storybook", on: false },
          ].map((s) => (
            <div key={s.port} className={cn("flex items-center gap-2.5 rounded-[8px] px-2.5 py-1.5", s.on && "bg-hx-select")}>
              <span className="size-1.5 rounded-full bg-done" />
              <span className="font-code text-[12px] text-hx-ink">{s.port}</span>
              <span className="text-hx-ink-2">{s.name}</span>
              {s.on ? <Check className="ml-auto size-3.5 text-hx-ink-2" /> : null}
            </div>
          ))}
        </div>

        {/* The page under test */}
        <div className="flex w-full gap-8 bg-hx-raise/40 p-8">
          <ul className="flex w-[150px] flex-col gap-1 text-[13px] text-hx-ink-2">
            {["Profile", "Workspace", "Billing", "Members", "API keys"].map((t, i) => (
              <li key={t} className={cn("rounded-[7px] px-2.5 py-1.5", i === 1 && "bg-hx-select text-hx-ink")}>
                {t}
              </li>
            ))}
          </ul>
          <div className="flex w-[460px] flex-col gap-4">
            <div className="text-[19px] font-semibold tracking-[-0.01em]">Workspace</div>
            {["Workspace name", "URL"].map((label, i) => (
              <label key={label} className="flex flex-col gap-1.5 text-[12.5px] text-hx-ink-2">
                {label}
                <span className="h-9 rounded-[8px] bg-hx-raise-2 px-3 py-2 text-[13px] text-hx-ink ring-1 ring-hx-stroke">
                  {i === 0 ? "Rigorup" : "rigorup.app/team"}
                </span>
              </label>
            ))}
            <div {...hxKey(true)} className="relative mt-1 w-fit">
              <span className="block rounded-[7px] bg-hx-select px-4 py-2 text-[13px] text-hx-ink-2">Save changes</span>
              <span {...hxIn("pop", 650)} className="absolute -inset-1.5 rounded-[10px] bg-hx-accent/8 ring-2 ring-hx-accent" />
              <span {...hxIn("rise", 800)} className="absolute -top-8 left-[-6px] whitespace-nowrap rounded-[6px] bg-hx-accent px-2 py-0.5 font-code text-[11px] text-hx-on-accent">
                button.save · 112 × 34
              </span>
              <MousePointer2 {...hxIn("cursor", 0)} className="absolute -bottom-5 left-[88px] size-5 fill-hx-ink stroke-hx-base" />
            </div>
          </div>
        </div>

        <HxComposer
          className="absolute bottom-[140px] left-6 w-[560px]"
          placeholder="Make this match the primary button style"
          attached={
            <Pill className="text-hx-accent ring-hx-accent/40" icon={<MousePointer2 />} marks={{ ...hxIn("pop", 1350), ...hxKey() }}>
              {"<button> Save changes"}
            </Pill>
          }
        />
      </div>
    </HarnessShell>
  );
}

/* ---------- Activity ---------- */

const LANES: ReadonlyArray<{ name: string; bar: string; spans: ReadonlyArray<[number, number]> }> = [
  { name: "You", bar: "bg-tint-teal", spans: [[9.1, 11.6], [12.4, 13.2], [14, 17.8], [18.6, 20.1]] },
  { name: "Agents", bar: "bg-tint-purple", spans: [[9.6, 10.4], [11, 11.4], [14.6, 16.1], [16.4, 16.9], [21, 23.2]] },
  { name: "Meetings", bar: "bg-tint-amber", spans: [[11.6, 12.1]] },
  { name: "Phone", bar: "bg-tint-rose", spans: [[8.2, 8.6], [13.2, 13.7], [20.4, 20.8]] },
];

function Stat({ label, value, sub }: { label: string; value: string; sub: string }): ReactNode {
  return (
    <div className="flex-1 rounded-[12px] bg-hx-raise p-4 ring-1 ring-hx-stroke">
      <div className="text-[11px] font-medium tracking-[0.04em] text-hx-ink-3">{label}</div>
      <div className="mt-1.5 text-[26px] font-semibold tabular-nums tracking-[-0.02em]">{value}</div>
      <div className="text-[12px] text-hx-ink-2">{sub}</div>
    </div>
  );
}

/** Activity's day view: what you, your agents and your phone did today. */
export function HxActivity(): ReactNode {
  const from = 6;
  const span = 18;
  return (
    <HarnessShell wall="misty-dawn" wallPosition="15% 45%" nav="activity" title="Activity">
      <div className="flex flex-col gap-5 p-6">
        <div className="flex items-center gap-3">
          <Segments options={["Day", "Week", "Month"]} active="Day" />
          <span className="text-[15px] font-semibold">Today</span>
          <span className="text-[13px] text-hx-ink-3">Mon, 7 Dec</span>
          <span className="ml-auto flex gap-1.5">
            <Pill className="bg-hx-select text-hx-ink">Hari</Pill>
            <Pill>Browser</Pill>
            <Pill>Other apps</Pill>
            <Pill>Phone</Pill>
          </span>
        </div>
        <div className="flex gap-3">
          <Stat label="YOU, ACTIVE" value="8h 49m" sub="Mostly in rigorup-active" />
          <Stat label="AGENTS WORKING" value="2h 20m" sub="4 agents, 11 chats" />
          <Stat label="PROMPTS" value="68" sub="12 more than Friday" />
          <Stat label="ON YOUR PHONE" value="34m" sub="9 approvals" />
        </div>
        <div {...hxKey(true)} className="rounded-[12px] bg-hx-raise p-4 ring-1 ring-hx-stroke">
          <div className="mb-3 ml-[84px] flex justify-between text-[11px] tabular-nums text-hx-ink-3">
            {["06:00", "09:00", "12:00", "15:00", "18:00", "21:00", "24:00"].map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
          <div className="flex flex-col gap-2.5">
            {LANES.map((lane, li) => (
              <div key={lane.name} className="flex items-center gap-3">
                <span className="w-[72px] text-[12.5px] text-hx-ink-2">{lane.name}</span>
                <span className="relative h-5 flex-1 rounded-[5px] bg-hx-select">
                  {lane.spans.map(([a, b], si) => (
                    <span
                      key={a}
                      {...hxIn("fill", 200 + li * 160 + si * 70, { left: `${((a - from) / span) * 100}%`, width: `${((b - a) / span) * 100}%` })}
                      className={cn("absolute inset-y-0 rounded-[4px]", lane.bar)}
                    />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { title: "PROJECTS", rows: [["rigorup-active", "4h 12m", 0.9], ["hari-landing", "2h 05m", 0.48], ["student_dash", "52m", 0.2]] },
            { title: "APPS", rows: [["Hari", "6h 30m", 0.95], ["Figma", "1h 10m", 0.22], ["Slack", "40m", 0.13]] },
          ].map((list) => (
            <div key={list.title} className="rounded-[12px] bg-hx-raise p-4 ring-1 ring-hx-stroke">
              <div className="mb-2 text-[11px] font-medium tracking-[0.04em] text-hx-ink-3">{list.title}</div>
              {list.rows.map(([name, time, fill]) => (
                <div key={String(name)} className="flex items-center gap-3 py-1.5 text-[13px]">
                  <span className="w-[120px]">{name}</span>
                  <span className="relative h-1.5 flex-1 rounded-full bg-hx-select">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-tint-teal" style={{ width: `${Number(fill) * 100}%` }} />
                  </span>
                  <span className="w-14 text-right tabular-nums text-hx-ink-2">{time}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </HarnessShell>
  );
}

/* ---------- Phone ---------- */

const SHARED: ReadonlyArray<{ icon: ReactNode; name: string; meta: string; out: boolean }> = [
  { icon: <FileText />, name: "design-spec.pdf", meta: "2.4 MB · sent to Pixel 9", out: true },
  { icon: <Link2 />, name: "github.com/acme/web/pull/482", meta: "Link · from Pixel 9", out: false },
  { icon: <ImageIcon />, name: "whiteboard-photo.jpg", meta: "1.1 MB · from Pixel 9", out: false },
  { icon: <Type />, name: "“Ship the onboarding copy today”", meta: "Clipboard · sent", out: true },
];

/** The phone panel: files, links and clipboard both ways, and an approval on the phone. */
export function HxPhone(): ReactNode {
  return (
    <HarnessShell wall="sunset" wallPosition="20% 50%" nav="none" title="Pixel 9">
      <ViewBar title="Pixel 9">
        <Pill icon={<span className="size-1.5 rounded-full bg-done" />}>Connected · Wi-Fi</Pill>
        <Pill>Battery 82%</Pill>
      </ViewBar>
      <div className="flex gap-8 p-6">
        <div className="flex flex-1 flex-col gap-4">
          <div className="grid h-[120px] place-items-center rounded-[14px] border-2 border-dashed border-hx-stroke text-[13px] text-hx-ink-2">
            <span className="flex items-center gap-2">
              <Upload className="size-4" /> Drop files, links or text to send to your phone
            </span>
          </div>
          <div className="text-[11px] font-medium tracking-[0.04em] text-hx-ink-3">RECENT</div>
          <ul className="flex flex-col gap-1.5">
            {SHARED.map((s, i) => (
              <li key={s.name} {...hxIn("rise", 900 + i * 110)} className="flex items-center gap-3 rounded-[10px] bg-hx-raise px-3 py-2.5 ring-1 ring-hx-stroke">
                <span className="grid size-8 place-items-center rounded-[8px] bg-hx-select text-hx-ink-2 [&_svg]:size-4">{s.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px]">{s.name}</span>
                  <span className="block text-[11.5px] text-hx-ink-3">{s.meta}</span>
                </span>
                {s.out ? <ArrowUpRight className="size-4 text-hx-ink-3" /> : <ArrowDownLeft className="size-4 text-hx-accent" />}
              </li>
            ))}
          </ul>
        </div>
        <div {...hxKey(true)} className="relative h-[692px] w-[325px] shrink-0">
          {/* Light phone colours on the light page, like the phone section. */}
          <div data-phscheme="auto" className="absolute left-0 top-0 origin-top-left scale-[0.8]">
            <PhShare approval fresh={3600} />
          </div>
        </div>
      </div>
    </HarnessShell>
  );
}
