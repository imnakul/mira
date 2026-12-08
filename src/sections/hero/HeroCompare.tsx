"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef, useState } from "react";
import { COMPARE_TABS, type CompareTabId } from "@/data/landing";
import {
  AppWindow,
  CheckSquare,
  cn,
  GlidingTabs,
  Globe,
  MessageSquare,
  NotebookPen,
  PauseButton,
  ScaleFrame,
  Smartphone,
  SquareTerminal,
  Stage,
  type LucideIcon,
} from "@/ui";
import { BLUR_SWAP, useInViewLoop, useMediaQuery, useStepper } from "@/ui/motion";
import type { HariView } from "@/ui/mock";
import { HariScene } from "../features/HariScene";

const VIEW_FOR: Record<CompareTabId, HariView> = {
  agents: "chats",
  whiteboard: "whiteboard",
  tasks: "tasks",
  phone: "share",
};

function iconFor(title: string): LucideIcon {
  const t = title.toLowerCase();
  if (t.includes("terminal")) return SquareTerminal;
  if (t.includes("task") || t.includes("git")) return CheckSquare;
  if (t.includes("drawing") || t.includes("screenshot")) return NotebookPen;
  if (t.includes("remote") || t.includes("transfer")) return Globe;
  if (t.includes("messag")) return Smartphone;
  if (t.includes("tab")) return MessageSquare;
  return AppWindow;
}

/** Positions for up to four loose windows: deliberately a little messy. */
const SCATTER = [
  "left-[14px] top-[40px] -rotate-3",
  "left-[150px] top-[150px] rotate-2",
  "left-[34px] top-[330px] rotate-1",
  "left-[180px] top-[440px] -rotate-2",
] as const;

/** "Without Hari": the same work spread across separate apps. */
function Clutter({ titles }: { titles: readonly string[] }): ReactNode {
  return (
    <div className="relative size-full">
      <p className="absolute left-4 top-0 font-ui text-ui font-medium text-stage-ink-3">Without Hari</p>
      <AnimatePresence initial={false} mode="popLayout">
        {titles.map((title, i) => {
          const Icon = iconFor(title);
          return (
            <m.div
              key={`${title}-${i}`}
              {...BLUR_SWAP}
              transition={{ ...BLUR_SWAP.transition, delay: i * 0.05 }}
              className={cn("absolute w-[280px] overflow-hidden rounded-inner bg-stage-3 font-ui shadow-tile ring-1 ring-white/8", SCATTER[i % SCATTER.length])}
            >
              <div className="flex h-8 items-center gap-2 border-b border-white/6 px-3">
                <span className="flex gap-1">
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/15" />
                </span>
                <Icon size={12} className="ml-1 text-stage-ink-3" />
                <span className="text-ui text-stage-ink-2">{title}</span>
              </div>
              <div className="space-y-2 p-3">
                <span className="block h-2 w-4/5 rounded-xs bg-white/8" />
                <span className="block h-2 w-3/5 rounded-xs bg-white/8" />
                <span className="block h-2 w-2/3 rounded-xs bg-white/6" />
                <span className="block h-14 rounded-chip bg-white/4" />
              </div>
            </m.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/**
 * Without / With Hari. Desktop shows both halves; phones get one panel and a
 * toggle. Tabs advance on their own until you pick one.
 */
export function HeroCompare({ clock }: { clock: string | null }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.2);
  const [touched, setTouched] = useState(false);
  const [step, setStep] = useStepper(COMPARE_TABS.length, 4200, loop.playing && !touched);
  const [side, setSide] = useState<"without" | "with">("with");
  const wide = useMediaQuery("(min-width: 768px)");
  const tab = COMPARE_TABS[step];
  const view = VIEW_FOR[tab.id];

  const scene = <HariScene view={view} playing={loop.playing} id="hero-compare" clock={clock} wall="moon-lake" animateSwap flyTarget />;

  return (
    <div ref={ref}>
      <div className="relative">
        <Stage wall="moon-lake" framed ariaLabel={`Without Hari: ${tab.without.join(", ")}. With Hari: ${tab.with}.`}>
          <div data-playing={loop.playing}>
            {wide ? (
              <ScaleFrame width={1280} height={720} max={1}>
                <div className="relative size-full">
                  <div className="absolute inset-y-0 left-0 w-[480px]">
                    <Clutter titles={tab.without} />
                  </div>
                  <div aria-hidden className="absolute inset-y-6 left-[492px] w-px bg-white/10" />
                  <p className="absolute left-[516px] top-0 font-ui text-ui font-medium text-peacock-glow">With Hari</p>
                  <div className="absolute bottom-0 left-[516px] right-0 top-[30px]">{scene}</div>
                </div>
              </ScaleFrame>
            ) : (
              <ScaleFrame width={720} height={760} max={1}>
                {side === "with" ? <div className="size-full">{scene}</div> : <Clutter titles={tab.without} />}
              </ScaleFrame>
            )}
          </div>
        </Stage>
        {loop.reduced ? null : (
          <PauseButton
            paused={loop.paused}
            onToggle={loop.togglePaused}
            label="the Without and With Hari demo"
            className="absolute bottom-4 right-4 z-10 md:bottom-6 md:right-6"
          />
        )}
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <GlidingTabs
          options={COMPARE_TABS.map((t) => ({ id: t.id, label: t.label }))}
          value={tab.id}
          onChange={(id) => {
            setTouched(true);
            setStep(COMPARE_TABS.findIndex((t) => t.id === id));
          }}
          layoutId="hero-compare-tabs"
          ariaLabel="Example"
        />
        {wide ? null : (
          <GlidingTabs
            options={[
              { id: "without", label: "Without Hari" },
              { id: "with", label: "With Hari" },
            ]}
            value={side}
            onChange={setSide}
            layoutId="hero-compare-side"
            ariaLabel="Compare"
            size="sm"
          />
        )}
        <p aria-live="polite" className="text-small text-ink-2">
          {tab.with}
        </p>
      </div>
    </div>
  );
}
