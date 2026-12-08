"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ComponentType, type ReactNode, useEffect, useRef, useState } from "react";
import { HARNESS_TABS, type HarnessTabId } from "@/data/landing";
import { cn, GlidingTabs, PauseButton, ScaleFrame } from "@/ui";
import {
  HARNESS_SIZE,
  HxActivity,
  HxAgents,
  HxBoard,
  HxBrowser,
  HxFocus,
  HxInteractive,
  HxMonos,
  HxOrchestrator,
  HxPhone,
  HxWhiteboard,
} from "@/ui/mock";
import { SLIDE_SWAP, useInViewLoop, useStepper, useSwapDirection } from "@/ui/motion";
import { useVariant } from "../variants/useVariant";

const VIEWS: Record<HarnessTabId, ComponentType> = {
  agents: HxAgents,
  focus: HxFocus,
  board: HxBoard,
  orchestrator: HxOrchestrator,
  whiteboard: HxWhiteboard,
  browser: HxBrowser,
  interactive: HxInteractive,
  monos: HxMonos,
  activity: HxActivity,
  phone: HxPhone,
};

/** One harness view; its marked parts play once each time it is shown. */
function View({ id, play }: { id: HarnessTabId; play: boolean }): ReactNode {
  const Component = VIEWS[id];
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (!play) return;
    // Two frames, so the waiting state paints before the parts play.
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setStarted(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [play]);
  return (
    <div aria-hidden data-hx-motion="moment" data-hx-play={started ? "" : undefined} className="size-full">
      <Component />
    </div>
  );
}

/**
 * The whole rebuilt app at full size, with one tab per view underneath. Tabs advance on
 * their own until you pick one; each view plays its moment when it comes in.
 */
export function HeroHarness(): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.2);
  const [touched, setTouched] = useState(false);
  const [step, setStep] = useStepper(HARNESS_TABS.length, 5200, loop.playing && !touched);
  const tab = HARNESS_TABS[step];
  const dir = useSwapDirection(step, HARNESS_TABS.length);
  const wall = useVariant("phwall");
  const frame = useVariant("heroframe");

  return (
    <div ref={ref} data-ph-wall={wall === "desktop" || wall === "mix" ? "desk-dusk" : wall}>
      <div className={cn("relative", frame === "frost" && "hari-bezel")}>
        <div
          className={cn(
            "relative overflow-hidden bg-stage",
            frame === "frost" ? "hari-bezel-inner" : "rounded-stage shadow-stage ring-1 ring-ink/8",
          )} aria-label={`Hari: ${tab.label}. ${tab.line}`} role="img">
          <ScaleFrame width={HARNESS_SIZE.width} height={HARNESS_SIZE.height} max={1}>
            <AnimatePresence initial={false} custom={dir}>
              <m.div key={tab.id} className="absolute inset-0" custom={dir} {...SLIDE_SWAP}>
                <View id={tab.id} play={loop.inView || loop.reduced} />
              </m.div>
            </AnimatePresence>
          </ScaleFrame>
        </div>
        {loop.reduced ? null : (
          <PauseButton
            paused={loop.paused}
            onToggle={loop.togglePaused}
            label="the Hari tour"
            className={cn("absolute z-10", frame === "frost" ? "bottom-5 right-5 md:bottom-7 md:right-7" : "bottom-4 right-4 md:bottom-6 md:right-6")}
          />
        )}
      </div>

      <div className="mt-5 flex flex-col items-center gap-3">
        <GlidingTabs
          options={HARNESS_TABS.map((t) => ({ id: t.id, label: t.label }))}
          value={tab.id}
          onChange={(id) => {
            setTouched(true);
            setStep(HARNESS_TABS.findIndex((t) => t.id === id));
          }}
          layoutId="hero-harness-tabs"
          ariaLabel="Hari view"
        />
        <p aria-live="polite" className="text-small text-ink-2">
          {tab.line}
        </p>
      </div>
    </div>
  );
}
