"use client";

import { ArrowUp, ChevronDown, Shield, Sparkles, Square, X, Zap } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import type { ProviderGlyphId } from "@/data/providers";
import { cn } from "../cn";
import { ProviderMark } from "../primitives/ProviderMark";
import { type AgentStatus, StatusRing } from "../primitives/StatusRing";

export interface AgentLine {
  kind: "tool" | "text" | "edit" | "done";
  text: string;
}

export interface AgentScript {
  provider: ProviderGlyphId;
  providerName: string;
  model: string;
  project: string;
  projectTint: string;
  title: string;
  prompt: string;
  lines: readonly AgentLine[];
  /** Status once all lines are shown. */
  endStatus?: AgentStatus;
  elapsed: string;
}

/** Reveals `count` items one by one every `ms` while playing; loops after a pause. */
export function useReveal(count: number, playing: boolean, ms = 700, holdMs = 2600): number {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const done = shown >= count;
    const id = window.setTimeout(() => setShown(done ? 0 : shown + 1), done ? holdMs : ms);
    return () => window.clearTimeout(id);
  }, [playing, shown, count, ms, holdMs]);
  return playing ? shown : count;
}

/** A tool-output line, as Hari shows it under a running agent. */
function Line({ line }: { line: AgentLine }): ReactNode {
  if (line.kind === "text") return <p className="text-ui leading-relaxed text-stage-ink">{line.text}</p>;
  if (line.kind === "done")
    return (
      <p className="flex items-center gap-1.5 text-ui text-done">
        <StatusRing status="done" size={12} decorative /> {line.text}
      </p>
    );
  const [verb, ...rest] = line.text.split(" ");
  return (
    <p className="flex min-w-0 items-center gap-2 font-code text-ui-sm text-stage-ink-2">
      <span className={cn("shrink-0", line.kind === "edit" ? "text-tint-blue" : "text-stage-ink-3")}>{verb}</span>
      <span className="truncate">{rest.join(" ")}</span>
    </p>
  );
}

interface AgentPaneProps {
  script: AgentScript;
  playing: boolean;
  /** Override the computed status. */
  status?: AgentStatus;
  className?: string;
  /** Start revealing after this many ms (stagger panes). */
  speed?: number;
  focused?: boolean;
}

/** One chat pane: header, the user's message, the agent working through tools. */
export function AgentPane({ script, playing, status, className, speed = 760, focused }: AgentPaneProps): ReactNode {
  const shown = useReveal(script.lines.length, playing, speed);
  const finished = shown >= script.lines.length;
  const current: AgentStatus = status ?? (finished ? (script.endStatus ?? "done") : "working");
  return (
    <section
      aria-label={`${script.providerName} in ${script.project}`}
      className={cn(
        "flex min-h-0 min-w-0 flex-col overflow-hidden rounded-[10px] bg-[rgb(20_16_24/0.55)] ring-1",
        focused ? "ring-tint-rose/50" : "ring-white/7",
        className,
      )}
    >
      <header className="flex h-8 shrink-0 items-center gap-2 border-b border-white/6 px-3 text-ui-sm">
        <span className="size-1.5 rounded-full" style={{ background: script.projectTint }} />
        <span className="text-stage-ink-2">{script.project}</span>
        <span className="truncate text-stage-ink">{script.title}</span>
        <span className="ml-auto flex items-center gap-1.5 text-stage-ink-3">
          <StatusRing status={current} size={11} decorative />
          <span className={cn(current === "working" && "text-working", current === "needs" && "text-needs")}>
            {current === "working" ? "Working…" : current === "needs" ? "Needs you" : current === "done" ? "Done" : "Idle"}
          </span>
          <X className="size-3" />
        </span>
      </header>
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-3">
        <p className="rounded-[8px] bg-[color-mix(in_oklab,var(--color-wall-wine),transparent_25%)] px-3 py-2 text-ui leading-relaxed text-stage-ink ring-1 ring-white/6">
          {script.prompt}
        </p>
        <p className="flex items-center gap-1.5 text-ui-sm text-stage-ink-3">
          <ProviderMark id={script.provider} name={script.providerName} size={13} />
          <span className="text-stage-ink-2">{script.model}</span> working for {script.elapsed}
        </p>
        <div className="flex flex-col gap-1.5 border-l border-white/8 pl-3">
          {script.lines.slice(0, shown).map((line, i) => (
            <div key={`${line.text}-${i}`} className="hari-enter">
              <Line line={line} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ComposerProps {
  text?: string;
  /** Show a caret at the end of the text. */
  typing?: boolean;
  model?: string;
  provider?: ProviderGlyphId;
  chips?: readonly string[];
  /** Extra attachments above the input (picked elements, tasks). */
  attachments?: ReactNode;
  busy?: boolean;
  className?: string;
  /** Show the Improve prompt sparkle in accent. */
  improving?: boolean;
}

/** Hari's composer: input, model picker, effort, access, send/stop. */
export function Composer({
  text,
  typing,
  model = "Opus 5.5 · Interactive",
  provider = "claude",
  chips = ["Extra High", "Standard", "Full access"],
  attachments,
  busy,
  className,
  improving,
}: ComposerProps): ReactNode {
  return (
    <div className={cn("rounded-[12px] bg-[rgb(22_18_26/0.78)] p-2.5 ring-1 ring-white/9", className)}>
      {attachments ? <div className="mb-2 flex flex-wrap gap-1.5">{attachments}</div> : null}
      <p className={cn("min-h-[20px] px-1 text-ui", text ? "text-stage-ink" : "text-stage-ink-3")}>
        {text || "Ask, build, / for commands, @ for references…"}
        {typing ? <span className="hari-caret ml-px inline-block h-[13px] w-px translate-y-[2px] bg-stage-ink" /> : null}
      </p>
      <div className="mt-2.5 flex items-center gap-1.5 text-ui-xs text-stage-ink-2">
        <span className="inline-flex items-center gap-1 rounded-md bg-white/6 px-1.5 py-1">
          <ProviderMark id={provider} name="" size={11} />
          {model}
          <ChevronDown className="size-2.5" />
        </span>
        {chips.map((chip, i) => (
          <span key={chip} className="inline-flex items-center gap-1 rounded-md bg-white/6 px-1.5 py-1">
            {i === 0 ? <Zap className="size-2.5" /> : i === chips.length - 1 ? <Shield className="size-2.5 text-needs" /> : null}
            {chip}
          </span>
        ))}
        <Sparkles className={cn("ml-auto size-3.5", improving ? "text-peacock-glow" : "text-stage-ink-3")} />
        <span className="inline-flex size-6 items-center justify-center rounded-md bg-stage-ink text-stage">
          {busy ? <Square className="size-2.5" fill="currentColor" /> : <ArrowUp className="size-3.5" />}
        </span>
      </div>
    </div>
  );
}

/** A small attachment chip inside the composer (picked element, task, file). */
export function ComposerChip({ icon, children, tone = "default" }: { icon?: ReactNode; children: ReactNode; tone?: "default" | "accent" }): ReactNode {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-code text-ui-xs ring-1",
        tone === "accent" ? "bg-peacock-glow/15 text-peacock-glow ring-peacock-glow/30" : "bg-white/7 text-stage-ink-2 ring-white/8",
      )}
    >
      {icon ? <span className="inline-flex [&>svg]:size-3">{icon}</span> : null}
      {children}
    </span>
  );
}
