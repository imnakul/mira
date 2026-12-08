"use client";

import { GitBranch, GitPullRequest, Globe, Hash, Monitor, Play, Smartphone, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { cn, StatusRing } from "@/ui";
import { useStepper, useTypewriter } from "@/ui/motion";
import { BrowserChrome, Composer, ComposerChip, MOCK_PROJECTS, useReveal } from "@/ui/mock";
import { Appear, Center, Glass, type DemoProps } from "./kit";

/* ----------------------------- Plan & track ----------------------------- */

export function ClickUpDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  const pressed = playing ? step === 1 : false;
  const running = playing ? step === 2 : true;
  return (
    <Center>
      <Glass className="w-full max-w-[300px] p-3.5">
        <p className="flex items-center gap-1.5 font-code text-ui-xs text-stage-ink-3">
          <span className="size-1.5 rounded-full bg-tint-amber" /> CU-412 · In progress
        </p>
        <p className="mt-1 text-ui">Resumable 1 GB share</p>
        <p className="mt-0.5 text-ui-xs text-stage-ink-3">Subtasks 4 / 5 · Attachments (2)</p>
        <span
          className={cn(
            "mt-3 inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1.5 text-ui-sm transition-[transform,background-color,color] duration-150",
            running ? "bg-working/15 text-working" : "bg-stage-ink text-stage",
            pressed && "scale-[0.97]",
          )}
        >
          {running ? <StatusRing status="working" size={11} decorative /> : <Play className="size-3" fill="currentColor" />}
          {running ? "Codex is on it" : "Start session"}
        </span>
      </Glass>
    </Center>
  );
}

const TASKS = ["CU-412 Resumable 1 GB share", "CU-419 WebGL terminal font", "CU-421 Hero: four agents loop"];

export function HashTaskDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(4, 1200, playing);
  const s = playing ? step : 3;
  return (
    <Center className="flex-col items-stretch justify-end gap-2">
      <Appear on={s === 1 || s === 2}>
        <Glass className="p-1.5">
          {TASKS.map((t, i) => (
            <p key={t} className={cn("flex items-center gap-2 rounded-chip px-2 py-1 text-ui-xs", s === 2 && i === 1 ? "bg-white/10 text-stage-ink" : "text-stage-ink-2")}>
              <Hash className="size-3 text-stage-ink-3" /> {t}
            </p>
          ))}
        </Glass>
      </Appear>
      <Composer
        text={s === 0 ? "" : s < 3 ? "#CU-4" : "Fix this one first"}
        typing={s > 0 && s < 3}
        chips={["High"]}
        attachments={s === 3 ? <ComposerChip tone="accent" icon={<Hash />}>CU-419 WebGL terminal font</ComposerChip> : undefined}
      />
    </Center>
  );
}

const CHANGES = [
  { repo: "mono-clone", file: "share/transfer.rs", add: 46, del: 12 },
  { repo: "mono-clone", file: "terminal/webgl.ts", add: 7, del: 3 },
  { repo: "hari-landing", file: "sections/HeroTour.tsx", add: 84, del: 0 },
];

export function GitHubDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(CHANGES.length + 1, playing, 800, 2600);
  return (
    <div className="flex size-full gap-3 p-3 font-ui text-stage-ink">
      <Glass className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="flex items-center gap-2 text-ui-sm">
          Changes <span className="font-code text-ui-xs text-stage-ink-3">2 repos</span>
        </p>
        {CHANGES.map((c, i) => (
          <Appear key={c.file} on={i < shown} className="flex items-center gap-2 font-code text-ui-xs">
            <span className="w-[86px] shrink-0 truncate text-stage-ink-3">{c.repo}</span>
            <span className="min-w-0 flex-1 truncate text-stage-ink-2">{c.file}</span>
            <span className="text-done">+{c.add}</span>
            <span className="text-danger">−{c.del}</span>
          </Appear>
        ))}
      </Glass>
      <Glass className="hidden w-[200px] shrink-0 flex-col gap-2 p-3 sm:flex">
        <p className="flex items-center gap-1.5 font-code text-ui-xs text-stage-ink-2">
          <GitBranch className="size-3" /> share-resume
        </p>
        <Appear on={shown > CHANGES.length}>
          <p className="flex items-center gap-1.5 rounded-chip bg-done/15 px-2 py-1.5 text-ui-xs text-done">
            <GitPullRequest className="size-3" /> PR #218 · checks passed
          </p>
        </Appear>
      </Glass>
    </div>
  );
}

export function ProjectsDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(MOCK_PROJECTS.length, 1200, playing);
  return (
    <Center>
      <div className="grid grid-cols-2 gap-2">
        {MOCK_PROJECTS.map((p, i) => (
          <span
            key={p.name}
            className={cn(
              "flex w-[104px] flex-col items-start gap-1.5 rounded-inner bg-glass p-2.5 ring-1 transition-[box-shadow] duration-300",
              i === step ? "ring-white/30" : "ring-white/8",
            )}
          >
            <span className="inline-flex size-7 items-center justify-center rounded-chip text-ui-sm font-semibold text-stage" style={{ background: p.tint }}>
              {p.name[0].toUpperCase()}
            </span>
            <span className="w-full truncate text-ui-xs text-stage-ink-2">{p.name}</span>
          </span>
        ))}
      </div>
    </Center>
  );
}

/* ------------------------------- Your day ------------------------------- */

const DAY_ROWS = [
  { icon: <Monitor />, label: "Computer", tint: "var(--color-tint-teal)", blocks: [[0.02, 0.2], [0.26, 0.48], [0.56, 0.8], [0.86, 0.95]] },
  { icon: <Smartphone />, label: "Phone", tint: "var(--color-tint-purple)", blocks: [[0.2, 0.25], [0.48, 0.56], [0.8, 0.86]] },
] as const;

export function ActivityBothDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(4, playing, 700, 2800);
  return (
    <Center className="flex-col items-stretch gap-3">
      <div className="flex justify-between pl-[92px] font-code text-ui-xs text-stage-ink-3">
        {["09", "11", "13", "15", "17"].map((h) => (
          <span key={h}>{h}:00</span>
        ))}
      </div>
      {DAY_ROWS.map((row) => (
        <div key={row.label} className="flex items-center gap-3">
          <span className="flex w-20 shrink-0 items-center justify-end gap-1.5 text-ui-xs text-stage-ink-2 [&>svg]:size-3">
            {row.icon}
            {row.label}
          </span>
          <div className="relative h-7 flex-1 rounded-key bg-white/5">
            {row.blocks.map(([a, b], i) => (
              <span
                key={a}
                className="absolute inset-y-1 origin-left rounded-key transition-transform duration-500 ease-out"
                style={{
                  left: `${a * 100}%`,
                  width: `${(b - a) * 100}%`,
                  background: `color-mix(in oklab, ${row.tint} 75%, transparent)`,
                  transform: `scaleX(${i < shown ? 1 : 0})`,
                }}
              />
            ))}
          </div>
        </div>
      ))}
      <p className="pl-[92px] text-ui-xs text-stage-ink-3">7h 42m active · 1h 10m on the phone</p>
    </Center>
  );
}

const HOURS = [
  { t: "09:00", n: "Planned the hero; four agents started." },
  { t: "10:00", n: "Reviewed tiles; fixed the marquee seam." },
  { t: "11:00", n: "Approved two runs from the phone." },
];

export function HourlyDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(HOURS.length, playing, 1000, 2600);
  return (
    <Center className="flex-col items-stretch gap-2">
      <p className="flex items-center gap-1.5 text-ui-xs text-stage-ink-3">
        <Sparkles className="size-3 text-peacock-glow" /> Written for you
      </p>
      {HOURS.map((h, i) => (
        <Appear key={h.t} on={i < shown}>
          <Glass className="flex gap-2.5 px-3 py-2 text-ui-xs">
            <span className="font-code text-stage-ink-3">{h.t}</span>
            <span className="text-stage-ink-2">{h.n}</span>
          </Glass>
        </Appear>
      ))}
    </Center>
  );
}

const ANSWER = "At 10:42. You were in hari-landing; Codex found the gap in the duplicated row.";

export function AskDemo({ playing }: DemoProps): ReactNode {
  const answer = useTypewriter(ANSWER, playing, 30);
  return (
    <Center className="flex-col items-stretch gap-2.5">
      <p className="self-end rounded-chip bg-[color-mix(in_oklab,var(--color-wall-wine),transparent_25%)] px-3 py-2 text-ui-sm ring-1 ring-white/6">
        When did I fix the marquee?
      </p>
      <Glass className="max-w-[320px] px-3 py-2 text-ui-sm text-stage-ink-2">{answer || " "}</Glass>
    </Center>
  );
}

export function AsideDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 2000, playing);
  const added = playing ? step === 1 : true;
  return (
    <div className="relative size-full p-3">
      <BrowserChrome url="emilkowal.ski/ui/great-animations">
        <div className="flex flex-col gap-2 p-4">
          <span className="h-3 w-2/3 rounded-xs bg-white/15" />
          <span className="h-2 w-full rounded-xs bg-white/8" />
          <span className="h-2 w-5/6 rounded-xs bg-white/8" />
          <span className="h-2 w-3/4 rounded-xs bg-white/8" />
        </div>
      </BrowserChrome>
      <span
        className={cn(
          "absolute bottom-6 right-6 inline-flex items-center gap-1.5 rounded-lg bg-peacock px-3 py-1.5 text-ui-xs text-white shadow-float transition-[opacity,transform] duration-300 ease-out",
          added ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <Globe className="size-3" /> Added to your day · 14:20
      </span>
    </div>
  );
}
