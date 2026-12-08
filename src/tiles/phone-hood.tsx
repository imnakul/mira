"use client";

import { ArrowLeftRight, Bell, FileText, Image as ImageIcon, Loader2, Monitor, Smartphone, Square } from "lucide-react";
import type { ReactNode } from "react";
import { cn, StatusRing } from "@/ui";
import { useStepper } from "@/ui/motion";
import { Notification, SharePanel, WakeCard, useReveal, type ShareItem } from "@/ui/mock";
import { Appear, Center, Glass, type DemoProps } from "./kit";

/* ------------------------------ Phone + PC ------------------------------ */

export function ApproveDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(4, 1300, playing);
  const s = playing ? step : 3;
  return (
    <Center className="flex-col items-stretch gap-2.5">
      <Notification
        visible={s >= 1}
        provider="codex"
        title="Codex needs you"
        body="git push origin share-resume"
        actions={["Deny", "Approve"]}
        pressed={s >= 2 ? "Approve" : undefined}
      />
      <Appear on={s >= 3} className="self-center">
        <span className="inline-flex items-center gap-1.5 rounded-md bg-working/15 px-2.5 py-1 text-ui-xs text-working">
          <StatusRing status="working" size={10} decorative /> Codex resumed on the PC
        </span>
      </Appear>
    </Center>
  );
}

const SHARE: readonly ShareItem[] = [
  { kind: "clip", name: "https://hari…/download", meta: "Clipboard · just now" },
  { kind: "image", name: "whiteboard-photo.jpg", meta: "2.4 MB · to Desk PC" },
];

export function ShareDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(SHARE.length, playing, 1100, 2600);
  return (
    <div className="flex size-full justify-center overflow-hidden pt-4 font-ui text-stage-ink">
      <div className="h-[300px] w-[250px] rounded-t-stage bg-glass-deep pt-3 ring-1 ring-white/10">
        <SharePanel items={SHARE} shown={shown} />
      </div>
    </div>
  );
}

const FILES = [
  { icon: <ImageIcon />, name: "photo.jpg", toPc: true },
  { icon: <FileText />, name: "Hari.apk", toPc: false },
];

export function FilesDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 1600, playing);
  const moved = playing ? step === 1 : true;
  return (
    <Center className="gap-4">
      <span className="inline-flex size-12 items-center justify-center rounded-inner bg-white/8 ring-1 ring-white/10">
        <Smartphone className="size-5 text-stage-ink-2" />
      </span>
      <div className="relative flex h-16 w-[120px] flex-col justify-center gap-2">
        <ArrowLeftRight className="absolute left-1/2 top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 text-stage-ink-3" />
        {FILES.map((f) => {
          const atRight = f.toPc ? moved : !moved;
          return (
            <span
              key={f.name}
              className="inline-flex w-fit items-center gap-1 rounded-md bg-white/10 px-1.5 py-0.5 font-code text-ui-sm text-stage-ink-2 transition-transform duration-700 [transition-timing-function:var(--ease-in-out)] [&>svg]:size-2.5"
              style={{ transform: `translateX(${atRight ? 46 : 0}px)` }}
            >
              {f.icon}
              {f.name}
            </span>
          );
        })}
      </div>
      <span className="inline-flex size-12 items-center justify-center rounded-inner bg-white/8 ring-1 ring-white/10">
        <Monitor className="size-5 text-stage-ink-2" />
      </span>
    </Center>
  );
}

export function WakeDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 2200, playing);
  return (
    <Center>
      <div className="w-[220px]">
        <WakeCard awake={playing ? step === 1 : true} />
      </div>
    </Center>
  );
}

export function PcNotifyDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(3, playing, 1000, 2600);
  return (
    <Center className="flex-col items-stretch gap-2">
      <Notification visible={shown >= 1} provider="claude" title="Claude replied" body="Hero tour loops; pauses off screen." />
      <Notification visible={shown >= 2} provider="grok" title="Grok asks" body="Use 8 or 12px gaps on the cards?" className="hidden sm:block" />
      <Appear on={shown >= 3} className="self-center">
        <span className="inline-flex items-center gap-1 text-ui-xs text-stage-ink-3">
          <Bell className="size-3" /> 3 more in the bell
        </span>
      </Appear>
    </Center>
  );
}

export function LiveUpdateDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(5, 900, playing);
  const done = playing ? step + 1 : 5;
  return (
    <Center className="flex-col gap-3">
      <span className="inline-flex items-center gap-2 rounded-lg bg-black/70 py-1 pl-1.5 pr-3 text-ui-xs text-stage-ink ring-1 ring-white/10">
        <span className="inline-flex size-5 items-center justify-center rounded-full bg-peacock">
          <StatusRing status={done >= 5 ? "done" : "working"} size={10} decorative />
        </span>
        Codex · {done} of 5 steps
      </span>
      <div className="h-1 w-[160px] overflow-hidden rounded-full bg-white/10">
        <span className="block h-full w-full origin-left rounded-full bg-peacock-glow transition-transform duration-700 ease-out" style={{ transform: `scaleX(${done / 5})` }} />
      </div>
    </Center>
  );
}

/* ---------------------------- Under the hood ---------------------------- */

const PROCS = [
  { name: "Claude Interactive (ConPTY)", label: "Hero tour loop", cpu: "4.2%", mem: "218 MB" },
  { name: "vite dev server", label: "hari-landing", cpu: "11.8%", mem: "412 MB" },
  { name: "WebGL terminal renderer", label: "", cpu: "1.1%", mem: "96 MB" },
  { name: "Hari built-in browser (3 tabs)", label: "", cpu: "2.4%", mem: "301 MB" },
];

export function ProcessDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(3, 1500, playing);
  const stopping = playing ? step >= 1 : false;
  const gone = playing ? step === 2 : false;
  return (
    <Center>
      <Glass className="w-full max-w-[420px] p-2">
        {PROCS.map((p, i) => {
          const target = i === 1;
          return (
            <p
              key={p.name}
              className={cn(
                "flex items-center gap-2 rounded-chip border border-transparent px-2 py-1.5 font-code text-ui-xs transition-opacity duration-300",
                target && stopping && "border-dashed border-white/25",
                target && gone && "opacity-40",
              )}
            >
              <span className="min-w-0 flex-1 truncate text-stage-ink-2">
                {p.name} {p.label ? <span className="text-peacock-glow">· {p.label}</span> : null}
              </span>
              <span className="w-12 text-right text-stage-ink-3">{p.cpu}</span>
              <span className="w-14 text-right text-stage-ink-3">{p.mem}</span>
              {target ? (
                stopping ? (
                  <Loader2 className="hari-spin size-3 text-stage-ink-2" />
                ) : (
                  <Square className="size-3 text-danger" fill="currentColor" />
                )
              ) : (
                <span className="size-3" />
              )}
            </p>
          );
        })}
      </Glass>
    </Center>
  );
}

const TRACE = [
  { label: "chat render", a: 0, b: 0.62, depth: 0 },
  { label: "markdown", a: 0.04, b: 0.3, depth: 1 },
  { label: "highlight", a: 0.32, b: 0.58, depth: 1 },
  { label: "shiki tokens", a: 0.34, b: 0.55, depth: 2 },
  { label: "layout", a: 0.66, b: 0.9, depth: 0 },
];

export function TracingDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(TRACE.length, playing, 450, 2800);
  return (
    <Center className="flex-col items-stretch gap-2">
      <p className="flex justify-between font-code text-ui-xs text-stage-ink-3">
        <span>Trace · 148 ms</span>
        <span className="text-needs">1 long task</span>
      </p>
      <div className="relative h-[92px]">
        {TRACE.map((t, i) => (
          <span
            key={t.label}
            className={cn(
              "absolute h-6 origin-left truncate rounded-key px-1.5 font-code text-ui-sm leading-6 transition-transform duration-500 ease-out",
              t.label === "shiki tokens" ? "bg-needs/70 text-stage" : "bg-tint-blue/55 text-stage-ink",
            )}
            style={{ left: `${t.a * 100}%`, width: `${(t.b - t.a) * 100}%`, top: t.depth * 30, transform: `scaleX(${i < shown ? 1 : 0})` }}
          >
            {t.label}
          </span>
        ))}
      </div>
    </Center>
  );
}

const PAYLOAD = [
  '→ { "type": "user", "text": "Fix the font…" }',
  '← { "tool": "Read", "path": "webgl.ts" }',
  '← { "tool": "Edit", "+7": "-3" }',
  '← { "stop_reason": "end_turn" }',
];

export function InspectorDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(PAYLOAD.length, playing, 700, 2400);
  return (
    <Center>
      <Glass className="w-full max-w-[300px] p-3 font-code text-ui-sm leading-relaxed">
        {PAYLOAD.map((line, i) => (
          <Appear key={line} on={i < shown}>
            <p className={cn("truncate", line.startsWith("→") ? "text-peacock-glow" : "text-stage-ink-2")}>{line}</p>
          </Appear>
        ))}
      </Glass>
    </Center>
  );
}

export function HibernateDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(10, 800, playing);
  const left = playing ? 10 - step : 10;
  const C = 2 * Math.PI * 30;
  return (
    <Center className="flex-col gap-3">
      <span className="relative inline-flex size-[76px] items-center justify-center">
        <svg viewBox="0 0 76 76" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="38" cy="38" r="30" stroke="rgb(255 255 255 / 0.1)" strokeWidth="4" fill="none" />
          <circle
            cx="38"
            cy="38"
            r="30"
            stroke="var(--color-peacock-glow)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            style={{ strokeDashoffset: C * (1 - left / 10), transition: "stroke-dashoffset 700ms linear" }}
          />
        </svg>
        <span className="font-code text-ui tabular-nums">0:{String(left).padStart(2, "0")}</span>
      </span>
      <p className="text-ui-xs text-stage-ink-2">Hibernating when idle</p>
      <span className="rounded-md bg-white/10 px-3 py-1 text-ui-xs">Cancel</span>
    </Center>
  );
}

const ACCENTS = ["var(--color-peacock-glow)", "var(--color-tint-rose)", "var(--color-tint-amber)", "var(--color-tint-blue)", "var(--color-tint-green)"];

export function AccentDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(ACCENTS.length, 1100, playing);
  const accent = ACCENTS[step];
  return (
    <Center className="flex-col gap-4">
      <div className="flex gap-2">
        {ACCENTS.map((a, i) => (
          <span key={a} className={cn("size-6 rounded-full transition-transform duration-200", i === step ? "scale-110 ring-2 ring-white/70" : "scale-100")} style={{ background: a }} />
        ))}
      </div>
      <span className="rounded-chip px-4 py-2 text-ui-sm font-medium text-stage transition-colors duration-300" style={{ background: accent }}>
        Send
      </span>
    </Center>
  );
}
