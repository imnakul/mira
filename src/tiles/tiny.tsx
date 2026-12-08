"use client";

import type { ComponentType, ReactNode } from "react";
import type { TinyThingId } from "@/data/landing";
import { Bell, Check, Copy, GitBranch, ImageIcon, MessageSquare, Sparkles, cn, ProviderMark, StatusRing } from "@/ui";
import { useStepper } from "@/ui/motion";
import { Composer, ComposerChip, FocusGrid, useReveal } from "@/ui/mock";
import { QueueDemo } from "./agents";
import { Appear, Center, Glass, type DemoProps } from "./kit";
import { FOCUS_SCRIPTS } from "./scripts";

const SAVED = ["Review this diff for bugs", "Write the changelog entry", "Explain like I'm new here"];

function PromptsDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(4, 1300, playing);
  return (
    <Center className="flex-col items-stretch justify-end gap-2">
      <Appear on={step >= 1}>
        <Glass className="p-1.5">
          {SAVED.map((p, i) => (
            <p key={p} className={cn("rounded-chip px-2.5 py-1.5 text-ui-sm text-stage-ink-2", i === Math.min(step - 1, 2) && step < 3 && "bg-white/8 text-stage-ink")}>
              ! {p}
            </p>
          ))}
        </Glass>
      </Appear>
      <Composer text={step >= 3 ? "Review this diff for bugs" : "!"} typing={step < 3} />
    </Center>
  );
}

function QuickDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  return (
    <div className="relative size-full font-ui">
      <div className="absolute inset-4 rounded-inner bg-white/4 ring-1 ring-white/6">
        <p className="p-3 text-ui-xs text-stage-ink-3">Any app</p>
      </div>
      <div className="absolute inset-x-10 top-1/2 -translate-y-1/2">
        <Appear on={step >= 1}>
          <div className="mb-2 flex justify-center gap-1">
            {["Ctrl", "Alt", "Space"].map((k) => (
              <kbd key={k} className="rounded-key bg-white/10 px-2 py-0.5 text-ui-xs text-stage-ink-2 ring-1 ring-white/10">
                {k}
              </kbd>
            ))}
          </div>
          <Composer text={step >= 2 ? "Why is the build red?" : ""} typing={step >= 2} />
        </Appear>
      </div>
    </div>
  );
}

function SecondDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(3, playing, 1100, 2600);
  return (
    <Center className="flex-col items-stretch gap-2">
      <Glass className="flex items-center gap-2 p-2.5 text-ui-sm">
        <ProviderMark id="claude" name="Claude Code" size={16} /> The fix is a missing await in loadRelease.
      </Glass>
      <Appear on={shown >= 1}>
        <p className="flex items-center gap-1.5 px-1 text-ui-xs text-stage-ink-3">
          <MessageSquare className="size-3" /> Second opinion from Codex
        </p>
      </Appear>
      <Appear on={shown >= 2}>
        <Glass className="flex items-center gap-2 p-2.5 text-ui-sm ring-peacock-glow/40">
          <ProviderMark id="codex" name="Codex" size={16} /> Agreed, and the fallback should log once.
        </Glass>
      </Appear>
    </Center>
  );
}

const BELLS = [
  { who: "codex" as const, line: "Wants to run git push", tone: "needs" as const },
  { who: "claude" as const, line: "Finished: hero section", tone: "done" as const },
  { who: "grok" as const, line: "Asked: which font?", tone: "needs" as const },
];

function BellDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(BELLS.length, playing, 900, 2800);
  return (
    <Center className="flex-col items-stretch gap-2">
      <p className="flex items-center gap-2 px-1 text-ui-sm text-stage-ink">
        <Bell className="size-3.5" /> Notifications
        <span className="ml-auto rounded-sm bg-peacock-glow/25 px-1.5 text-ui-xs text-peacock-glow">{shown}</span>
      </p>
      {BELLS.map((b, i) => (
        <Appear key={b.line} on={i < shown}>
          <Glass className="flex items-center gap-2 p-2.5 text-ui-sm text-stage-ink-2">
            <ProviderMark id={b.who} name={b.who} size={15} />
            {b.line}
            <StatusRing status={b.tone} size={12} className="ml-auto" decorative />
          </Glass>
        </Appear>
      ))}
    </Center>
  );
}

const ACCOUNTS = [
  { id: "claude" as const, name: "Claude · work", left: 62 },
  { id: "codex" as const, name: "Codex · personal", left: 28 },
  { id: "grok" as const, name: "Grok", left: 85 },
];

function UsageDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 2200, playing);
  return (
    <Center className="flex-col items-stretch gap-2.5">
      {ACCOUNTS.map((a, i) => {
        const left = step === 1 && i === 1 ? a.left - 9 : a.left;
        return (
          <Glass key={a.name} className="p-2.5">
            <p className="mb-1.5 flex items-center gap-2 text-ui-sm text-stage-ink">
              <ProviderMark id={a.id} name={a.name} size={14} /> {a.name}
              <span className={cn("ml-auto text-ui-xs", left < 25 ? "text-tint-amber" : "text-stage-ink-3")}>{left}% left</span>
            </p>
            <span className="block h-1 overflow-hidden rounded-full bg-white/8">
              <span
                className="block h-full origin-left rounded-full bg-peacock-glow transition-transform duration-700 ease-out"
                style={{ transform: `scaleX(${left / 100})` }}
              />
            </span>
          </Glass>
        );
      })}
    </Center>
  );
}

function FocusDemo({ playing }: DemoProps): ReactNode {
  return (
    <div className="size-full p-3">
      <FocusGrid scripts={FOCUS_SCRIPTS} playing={playing} className="size-full" />
    </div>
  );
}

function ImagesDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  return (
    <Center className="flex-col items-stretch gap-2">
      <Glass className="p-2.5 text-ui-sm text-stage-ink-2">Here&apos;s the hero at 375px and 1280px.</Glass>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1].map((i) => (
          <div
            key={i}
            className={cn(
              "flex aspect-[4/3] items-center justify-center rounded-chip ring-1 ring-white/10 transition-transform duration-300 ease-out",
              i === 0 ? "bg-[linear-gradient(135deg,var(--color-tint-teal),var(--color-tint-blue))]" : "bg-[linear-gradient(135deg,var(--color-tint-purple),var(--color-tint-rose))]",
              step === 2 && i === 1 && "scale-[1.04]",
            )}
          >
            <ImageIcon className="size-5 text-white/70" />
          </div>
        ))}
      </div>
    </Center>
  );
}

function ForkDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(2, playing, 1200, 2800);
  return (
    <Center className="flex-col items-stretch gap-1.5">
      <Glass className="flex items-center gap-2 p-2.5 text-ui-sm text-stage-ink">
        <StatusRing status="done" size={12} decorative /> Landing redesign
      </Glass>
      {["Try a darker hero", "Try the composer look"].map((name, i) => (
        <Appear key={name} on={i < shown} className="pl-5">
          <Glass className="flex items-center gap-2 p-2.5 text-ui-sm text-stage-ink-2">
            <GitBranch className="size-3 text-peacock-glow" /> {name}
            <span className="ml-auto text-ui-xs text-stage-ink-3">with history</span>
          </Glass>
        </Appear>
      ))}
    </Center>
  );
}

function CopyDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1400, playing);
  return (
    <Center className="flex-col items-stretch gap-2">
      <Glass className="relative p-3 text-ui-sm text-stage-ink-2">
        <p className="text-stage-ink">Fix the share resume</p>
        <p>- Keep partial files</p>
        <p>- Retry on reconnect</p>
        <span className={cn("absolute right-2 top-2 inline-flex items-center gap-1 rounded-key px-1.5 py-0.5 text-ui-xs ring-1 ring-white/10 transition-colors duration-200", step >= 1 ? "bg-peacock-glow/20 text-peacock-glow" : "text-stage-ink-3")}>
          {step >= 1 ? <Check className="size-3" /> : <Copy className="size-3" />} {step >= 1 ? "Copied" : "Copy"}
        </span>
      </Glass>
      <Appear on={step >= 2}>
        <pre className="rounded-chip bg-black/40 p-2.5 font-code text-ui-xs text-stage-ink-2 ring-1 ring-white/6">
          {"## Fix the share resume\n- Keep partial files\n- Retry on reconnect"}
        </pre>
      </Appear>
    </Center>
  );
}

function HazeDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 2000, playing);
  return (
    <div className="relative size-full overflow-hidden font-ui">
      <div aria-hidden className="hari-wall-meadow absolute inset-0" />
      <div aria-hidden className="absolute inset-0 bg-black/45 transition-opacity duration-700 ease-out" style={{ opacity: step }} />
      <Center className="relative flex-col items-stretch gap-2">
        <Glass className="p-2.5 text-ui-sm text-stage-ink">Text stays easy to read.</Glass>
        <p className="text-center text-ui-xs text-stage-ink-2">Haze {step ? "on" : "off"}</p>
      </Center>
    </div>
  );
}

function ContextDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  const used = [41, 58, 73][step];
  return (
    <Center className="flex-col items-stretch justify-end gap-2">
      <p className="flex items-center gap-2 px-1 text-ui-xs text-stage-ink-3">
        <Sparkles className="size-3" /> Context from the agent: {used}% of 200k
      </p>
      <span className="block h-1 overflow-hidden rounded-full bg-white/8">
        <span className="block h-full origin-left bg-peacock-glow transition-transform duration-700 ease-out" style={{ transform: `scaleX(${used / 100})` }} />
      </span>
      <Composer text="" chips={["High"]} attachments={<ComposerChip>{used}% context</ComposerChip>} />
    </Center>
  );
}

export const TINY_DEMOS: Record<TinyThingId, ComponentType<DemoProps>> = {
  queue: QueueDemo,
  prompts: PromptsDemo,
  quick: QuickDemo,
  second: SecondDemo,
  bell: BellDemo,
  usage: UsageDemo,
  focus: FocusDemo,
  images: ImagesDemo,
  fork: ForkDemo,
  copy: CopyDemo,
  haze: HazeDemo,
  context: ContextDemo,
};
