"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";
import { HERO_TOUR_STEPS } from "@/data/landing";
import { cn, PauseButton, ScaleFrame, Stage } from "@/ui";
import { useInViewLoop, useStepper } from "@/ui/motion";
import { Notification, PhoneChats, PhoneFrame, type PhoneChat } from "@/ui/mock";
import { HariScene } from "../features/HariScene";

const STEP_MS = 3200;

const PHONE_CHATS: readonly PhoneChat[] = [
  { provider: "claude", name: "Landing hero", project: "hari-landing", status: "working", line: "Editing HeroTour.tsx" },
  { provider: "codex", name: "Share resume", project: "mono-clone", status: "needs", line: "Wants to run git push" },
  { provider: "grok", name: "Weekly plan", project: "rigorup", status: "done", line: "Done in 6 min" },
];

/** What the phone shows for each desktop step (it follows 120ms behind). */
const PHONE_NOTE: Record<string, { title: string; body: string }> = {
  chats: { title: "4 agents running", body: "Claude, Codex, Grok and OpenCode" },
  whiteboard: { title: "Whiteboard updated", body: "Landing flow · 6 shapes added" },
  browser: { title: "Picked from the page", body: "<section class=\"hero\"> added to the chat" },
  activity: { title: "Your day so far", body: "5h 40m on code · 3 sessions" },
  tasks: { title: "Session started", body: "From task: Resumable 1 GB share" },
  share: { title: "From your PC", body: "landing-shot.png · tap to save" },
};

/**
 * Guided tour: the sidebar highlight walks through six views while the phone
 * follows. Ticks under the stage show where you are and jump on click.
 */
export function HeroTour({ clock }: { clock: string | null }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const loop = useInViewLoop(ref, 0.2);
  const [step, setStep] = useStepper(HERO_TOUR_STEPS.length, STEP_MS, loop.playing);
  const current = HERO_TOUR_STEPS[step];
  const note = PHONE_NOTE[current.view];

  return (
    <div ref={ref}>
      <div className="relative">
        <Stage wall="moon-lake" framed ariaLabel={`Hari tour: ${HERO_TOUR_STEPS.map((s) => s.caption).join(", ")}.`}>
          <div data-playing={loop.playing}>
            <ScaleFrame width={1280} height={780} max={1}>
              <div className="relative size-full">
                <div className="absolute inset-y-0 left-0 right-[210px]">
                  <HariScene view={current.view} playing={loop.playing} id="hero-tour" clock={clock} wall="moon-lake" animateSwap flyTarget />
                </div>
                <PhoneFrame
                  clock={clock}
                  className="absolute right-0 top-[96px] origin-top-right scale-[0.92]"
                  overlay={
                    <AnimatePresence mode="popLayout" initial={false}>
                      <m.div
                        key={current.view}
                        initial={{ opacity: 0, transform: "translateY(-10px)" }}
                        animate={{ opacity: 1, transform: "translateY(0px)", transition: { delay: 0.12, duration: 0.28 } }}
                        exit={{ opacity: 0, transform: "translateY(-6px)", transition: { duration: 0.16 } }}
                      >
                        <Notification visible title={note.title} body={note.body} provider="claude" />
                      </m.div>
                    </AnimatePresence>
                  }
                >
                  <PhoneChats chats={PHONE_CHATS} />
                </PhoneFrame>
              </div>
            </ScaleFrame>
          </div>
        </Stage>
        {loop.reduced ? null : (
          <PauseButton
            paused={loop.paused}
            onToggle={loop.togglePaused}
            label="the Hari tour"
            className="absolute bottom-7 right-7 z-10 sm:bottom-10 sm:right-10 md:bottom-13 md:right-13"
          />
        )}
      </div>

      {/* Progress ticks: a real sequence, so numbered progress is honest here. */}
      <div className="mx-auto mt-5 flex max-w-[720px] flex-col items-center gap-3">
        <ol className="flex w-full gap-1.5" aria-label="Tour steps">
          {HERO_TOUR_STEPS.map((s, i) => (
            <li key={s.view} className="flex-1">
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-label={s.caption}
                aria-current={i === step ? "step" : undefined}
                className="group block w-full py-2"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-ink/10">
                  <span
                    key={i === step ? `on-${step}` : "off"}
                    className={cn(
                      "absolute inset-0 origin-left rounded-full bg-peacock",
                      i < step && "scale-x-100",
                      i > step && "scale-x-0",
                      i === step && (loop.playing ? "hari-tick" : "scale-x-100"),
                    )}
                    style={i === step ? { animationDuration: `${STEP_MS}ms` } : undefined}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p aria-live="polite" className="text-small text-ink-2">
          {current.caption}
        </p>
      </div>
    </div>
  );
}
