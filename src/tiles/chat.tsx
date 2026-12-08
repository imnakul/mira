"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Image as ImageIcon, Link2, Plug, Sparkles, Wand2 } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/ui";
import { BLUR_SWAP, useStepper, useTypewriter } from "@/ui/motion";
import { BrowserView, Composer, ComposerChip, useReveal } from "@/ui/mock";
import { Appear, Center, Glass, type DemoProps } from "./kit";

const BARS = [0.42, 0.66, 0.5, 0.88, 0.74, 0.95];

export function VisualDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(BARS.length, playing, 260, 3400);
  return (
    <Center className="gap-3">
      <Glass className="flex h-[168px] w-[220px] flex-col p-3">
        <p className="text-ui-xs text-stage-ink-3">Sessions per day</p>
        <div className="mt-auto flex h-[110px] items-end gap-2">
          {BARS.map((h, i) => (
            <span
              key={h}
              className="flex-1 origin-bottom rounded-t-key bg-peacock-glow/80 transition-transform duration-500 ease-out"
              style={{ height: `${h * 100}%`, transform: `scaleY(${i < shown ? 1 : 0.04})` }}
            />
          ))}
        </div>
      </Glass>
      <Glass className="hidden w-[190px] p-2 font-code text-ui-xs sm:block">
        {[
          ["Agent", "Runs"],
          ["Claude", "41"],
          ["Codex", "27"],
          ["Grok", "12"],
        ].map(([a, b], i) => (
          <p key={a} className={cn("flex justify-between px-1.5 py-1", i === 0 ? "text-stage-ink-3" : "border-t border-white/6 text-stage-ink-2")}>
            <span>{a}</span>
            <span>{b}</span>
          </p>
        ))}
      </Glass>
    </Center>
  );
}

export function PickDemo({ playing }: DemoProps): ReactNode {
  return <BrowserView playing={playing} />;
}

const OVERVIEW = [
  { k: "Files changed", v: "12" },
  { k: "Lines", v: "+340 −88" },
  { k: "Tests", v: "48 passed" },
  { k: "Cost", v: "$0.42" },
];

export function OverviewDemo({ playing }: DemoProps): ReactNode {
  const shown = useReveal(OVERVIEW.length, playing, 600, 2600);
  return (
    <Center>
      <Glass className="w-full max-w-[240px] p-3">
        <p className="text-ui-sm">Hero tour loop</p>
        <p className="text-ui-xs text-stage-ink-3">Claude Code · 14 min</p>
        <dl className="mt-2.5 flex flex-col gap-1.5">
          {OVERVIEW.map((row, i) => (
            <Appear key={row.k} on={i < shown} className="flex justify-between text-ui-xs">
              <dt className="text-stage-ink-3">{row.k}</dt>
              <dd className="font-code text-stage-ink">{row.v}</dd>
            </Appear>
          ))}
        </dl>
      </Glass>
    </Center>
  );
}

const ROUGH = "make hero nicer, the loop thing";
const CLEAR = "Make the hero tour loop pause off screen and add a pause button (WCAG 2.2.2).";

export function ImproveDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(2, 2400, playing);
  const improved = playing ? step === 1 : true;
  return (
    <Center>
      <div className="w-full max-w-[300px]">
        <AnimatePresence initial={false} mode="popLayout">
          <m.div key={improved ? "clear" : "rough"} {...BLUR_SWAP}>
            <Composer text={improved ? CLEAR : ROUGH} chips={["High"]} improving={improved} />
          </m.div>
        </AnimatePresence>
        <p className="mt-2 flex items-center gap-1.5 text-ui-xs text-stage-ink-3">
          <Sparkles className="size-3 text-peacock-glow" /> {improved ? "Improved" : "Improve prompt"}
        </p>
      </div>
    </Center>
  );
}

const SERVERS = ["github", "clickup", "playwright", "postgres"];

export function McpDemo({ playing }: DemoProps): ReactNode {
  const [step] = useStepper(SERVERS.length, 900, playing);
  return (
    <Center className="flex-col items-stretch gap-2">
      <Glass className="p-2">
        {SERVERS.map((s, i) => {
          const on = playing ? i <= step : true;
          return (
            <p key={s} className="flex items-center gap-2 px-1.5 py-1 text-ui-xs">
              <Plug className="size-3 text-stage-ink-3" />
              <span className="font-code text-stage-ink-2">{s}</span>
              <span className={cn("ml-auto flex h-3.5 w-6 items-center rounded-full p-0.5 transition-colors duration-200", on ? "bg-peacock-glow" : "bg-white/15")}>
                <span className={cn("size-2.5 rounded-full bg-white transition-transform duration-200", on ? "translate-x-2.5" : "translate-x-0")} />
              </span>
            </p>
          );
        })}
      </Glass>
      <div className="flex flex-wrap gap-1.5">
        <ComposerChip icon={<Wand2 />}>skill: emil-design</ComposerChip>
        <ComposerChip>! review-diff</ComposerChip>
      </div>
    </Center>
  );
}

const NOTE = "Hero: tour first, then layers. Keep the phone 120ms behind the desktop so it reads as one system.";

export function NotesDemo({ playing }: DemoProps): ReactNode {
  const text = useTypewriter(NOTE, playing, 34);
  return (
    <div className="flex size-full gap-3 p-3 font-ui text-stage-ink">
      <Glass className="hidden w-[200px] shrink-0 flex-col gap-1 p-2 md:flex">
        {["Landing plan", "Phone pairing", "Release notes", "Ideas"].map((n, i) => (
          <p key={n} className={cn("rounded-chip px-2 py-1.5 text-ui-sm", i === 0 ? "bg-white/9 text-stage-ink" : "text-stage-ink-2")}>
            {n}
          </p>
        ))}
      </Glass>
      <Glass className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-ui font-medium">Landing plan</p>
        <p className="min-h-[40px] text-ui-sm leading-relaxed text-stage-ink-2">
          {text}
          {playing ? <span className="hari-caret ml-px inline-block h-3 w-px translate-y-[2px] bg-stage-ink" /> : null}
        </p>
        <div className="mt-auto flex gap-2">
          <ComposerChip icon={<ImageIcon />}>hero-sketch.png</ComposerChip>
          <ComposerChip icon={<Link2 />} tone="accent">
            Chat: Hero tour loop
          </ComposerChip>
        </div>
      </Glass>
    </div>
  );
}
