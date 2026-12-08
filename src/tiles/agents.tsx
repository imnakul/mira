"use client";

import { Bot, CalendarClock, Check, ChevronRight, CornerDownRight, ListChecks } from "lucide-react";
import type { ReactNode } from "react";
import { HARI_PROVIDERS } from "@/data/providers";
import { cn, ProviderMark, StatusRing } from "@/ui";
import { useStepper } from "@/ui/motion";
import { AgentPane, Composer, ComposerChip, useReveal } from "@/ui/mock";
import { Appear, Center, Glass, type DemoProps } from "./kit";
import { CONTINUE_SCRIPT } from "./scripts";

const PICKER = HARI_PROVIDERS.slice(0, 6);

export function PickerDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(PICKER.length, 1100, playing);
  return (
    <Center>
      <Glass className="w-[230px] p-1.5">
        {PICKER.map((p, i) => (
          <p
            key={p.id}
            className={cn(
              "flex items-center gap-2 rounded-chip px-2 py-1.5 text-ui-sm transition-colors duration-200",
              i === step ? "bg-white/10 text-stage-ink" : "text-stage-ink-2",
            )}
          >
            <ProviderMark id={p.id} name="" size={14} />
            {p.name}
            {i === step ? <Check className="ml-auto size-3.5 text-peacock-glow" /> : null}
          </p>
        ))}
        <p className="px-2 pt-1 text-ui-xs text-stage-ink-3">+7 more</p>
      </Glass>
    </Center>
  );
}

export function ContinueDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  const handed = playing ? step >= 1 : true;
  return (
    <div className="flex size-full items-stretch gap-3 p-3 font-ui text-stage-ink">
      <Glass className="hidden w-[210px] shrink-0 flex-col gap-1 p-2 sm:flex">
        <p className="px-1.5 pb-1 text-ui-xs text-stage-ink-3">Continue with…</p>
        {(["codex", "antigravity", "grok", "cursor"] as const).map((id) => {
          const on = id === "antigravity" && handed;
          return (
            <p key={id} className={cn("flex items-center gap-2 rounded-chip px-2 py-1.5 text-ui-sm transition-colors duration-200", on ? "bg-peacock-glow/15 text-stage-ink" : "text-stage-ink-2")}>
              <ProviderMark id={id} name="" size={13} />
              {HARI_PROVIDERS.find((p) => p.id === id)?.name}
              {on ? <ChevronRight className="ml-auto size-3" /> : null}
            </p>
          );
        })}
      </Glass>
      <AgentPane script={CONTINUE_SCRIPT} playing={playing && handed} className="flex-1" />
    </div>
  );
}

const MONOS = [
  { name: "Docs Sakha", line: "Answers from /docs", status: "working" as const },
  { name: "Release Sakha", line: "Watches the release run", status: "idle" as const },
  { name: "Inbox Sakha", line: "Sorts new issues", status: "done" as const },
];

export function MonosDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(2, playing, 1400, 2600);
  return (
    <Center className="flex-col items-stretch gap-2">
      {MONOS.map((m) => (
        <Glass key={m.name} className="flex items-center gap-2.5 px-3 py-2">
          <span className="inline-flex size-7 items-center justify-center rounded-full bg-peacock/40 text-peacock-glow">
            <Bot className="size-3.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-ui-sm">{m.name}</span>
            <span className="block truncate text-ui-xs text-stage-ink-3">{m.line}</span>
          </span>
          <StatusRing status={m.status} size={11} decorative />
        </Glass>
      ))}
      <Appear on={shown >= 1}>
        <p className="rounded-chip bg-white/8 px-3 py-2 text-ui-xs text-stage-ink-2">
          <span className="text-stage-ink">Docs Sakha:</span> The pairing steps are in docs/phone.md, section 2.
        </p>
      </Appear>
    </Center>
  );
}

const RUNS = ["Mon 9:00", "Tue 9:00", "Wed 9:00"];

export function AutomationsDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(RUNS.length, playing, 900, 2400);
  return (
    <Center>
      <Glass className="w-full max-w-[280px] p-3">
        <p className="flex items-center gap-2 text-ui-sm">
          <CalendarClock className="size-3.5 text-peacock-glow" /> Summarise open PRs
        </p>
        <p className="mt-0.5 text-ui-xs text-stage-ink-3">Every weekday at 9:00 · Claude Code</p>
        <ul className="mt-3 flex flex-col gap-1.5 border-t border-white/8 pt-2.5">
          {RUNS.map((run, i) => (
            <li key={run}>
              <Appear on={i < shown} className="flex items-center justify-between font-code text-ui-xs text-stage-ink-2">
                <span>{run}</span>
                <span className="flex items-center gap-1 text-done">
                  <Check className="size-3" /> 4 PRs
                </span>
              </Appear>
            </li>
          ))}
        </ul>
      </Glass>
    </Center>
  );
}

const QUEUED = ["Then add a pause button", "And run the build"];

export function QueueDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(QUEUED.length + 1, playing, 1100, 2400);
  return (
    <Center className="flex-col items-stretch justify-end gap-2">
      {QUEUED.map((q, i) => (
        <Appear key={q} on={i < shown}>
          <p className="flex items-center gap-2 rounded-chip bg-white/7 px-3 py-1.5 text-ui-xs text-stage-ink-2 ring-1 ring-white/6">
            <ListChecks className="size-3 text-stage-ink-3" /> Queued · {q}
          </p>
        </Appear>
      ))}
      <Composer
        busy
        text={shown > QUEUED.length ? "Use the peacock accent instead" : ""}
        chips={["High"]}
        attachments={shown > QUEUED.length ? <ComposerChip tone="accent" icon={<CornerDownRight />}>Steer</ComposerChip> : undefined}
      />
    </Center>
  );
}
