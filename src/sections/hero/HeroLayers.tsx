"use client";

import { type MotionValue, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useRef } from "react";
import { ScaleFrame, Stage } from "@/ui";
import { useInView, usePageVisible, useReduced } from "@/ui/motion";
import { PhoneChats, PhoneFrame, type HariView, type PhoneChat } from "@/ui/mock";
import { HariScene } from "../features/HariScene";

interface Layer {
  view: HariView;
  label: string;
  /** Where the layer floats at the peak of the split, in frame pixels. */
  x: number;
  y: number;
  r: number;
}

/** Back to front. The front layer (chats) is the one you see when assembled. */
const LAYERS: readonly Layer[] = [
  { view: "activity", label: "Your day", x: 330, y: 200, r: 2 },
  { view: "tasks", label: "Tasks", x: -330, y: 200, r: -2 },
  { view: "browser", label: "Browser", x: 330, y: -190, r: 1.5 },
  { view: "whiteboard", label: "Whiteboard", x: -330, y: -190, r: -1.5 },
  { view: "chats", label: "Agents", x: 0, y: 0, r: 0 },
];

const PHONE_CHATS: readonly PhoneChat[] = [
  { provider: "claude", name: "Landing hero", project: "hari-landing", status: "working", line: "Editing HeroLayers.tsx" },
  { provider: "codex", name: "Share resume", project: "mono-clone", status: "needs", line: "Wants to run git push" },
];

/** 0 → 1 → 0 across the pinned scroll, with a hold at the top. */
function split(v: number): number {
  const s = (a: number, b: number, t: number): number => {
    const k = Math.min(1, Math.max(0, (t - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  return v < 0.55 ? s(0.08, 0.42, v) : 1 - s(0.62, 0.94, v);
}

function FloatingLayer({ layer, progress, front, clock }: { layer: Layer; progress: MotionValue<number>; front: boolean; clock: string | null }): ReactNode {
  const transform = useTransform(progress, (v) => {
    const k = split(v);
    const scale = 1 - 0.5 * k;
    return `translate3d(${layer.x * k}px, ${layer.y * k}px, 0) rotate(${layer.r * k}deg) scale(${scale})`;
  });
  const labelOpacity = useTransform(progress, (v) => Math.max(0, split(v) * 1.4 - 0.4));
  return (
    <m.div className="absolute inset-0 will-change-transform" style={{ transform }}>
      <HariScene view={layer.view} playing={front} id={`hero-layer-${layer.view}`} clock={clock} wall="moon-lake" />
      <m.span
        style={{ opacity: labelOpacity }}
        className="absolute -top-14 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-inner bg-white/12 px-5 py-2 font-ui text-heading font-medium text-stage-ink"
      >
        {layer.label}
      </m.span>
    </m.div>
  );
}

function FloatingPhone({ progress, clock }: { progress: MotionValue<number>; clock: string | null }): ReactNode {
  const transform = useTransform(progress, (v) => {
    const k = split(v);
    return `translate3d(${-40 + 120 * k}px, ${40 * k}px, 0) rotate(${6 * k}deg) scale(${0.86 - 0.12 * k})`;
  });
  return (
    <m.div className="absolute -right-6 top-[110px] origin-top-right will-change-transform" style={{ transform }}>
      <PhoneFrame clock={clock}>
        <PhoneChats chats={PHONE_CHATS} />
      </PhoneFrame>
    </m.div>
  );
}

/**
 * Exploding layers: a pinned stretch of scroll where the window splits into its
 * parts (agents, whiteboard, browser, tasks, your day, phone) and comes back
 * together. Reduced motion shows the assembled window.
 */
export function HeroLayers({ clock }: { clock: string | null }): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReduced();
  const inView = useInView(ref, { threshold: 0 });
  const visible = usePageVisible();
  const playing = inView && visible;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.3", "end end"] });

  if (reduced) {
    return (
      <Stage wall="moon-lake" framed ariaLabel="Hari: agents, whiteboard, browser, tasks, your day and your phone in one window.">
        <ScaleFrame width={1280} height={780} max={1}>
          <div className="relative size-full">
            <div className="absolute inset-y-0 left-0 right-[180px]">
              <HariScene view="chats" playing={false} id="hero-layers-still" clock={clock} wall="moon-lake" />
            </div>
            <div className="absolute right-0 top-[110px] origin-top-right scale-[0.86]">
              <PhoneFrame clock={clock}>
                <PhoneChats chats={PHONE_CHATS} />
              </PhoneFrame>
            </div>
          </div>
        </ScaleFrame>
      </Stage>
    );
  }

  return (
    <div ref={ref} className="relative h-[220vh]">
      <div className="sticky top-20 flex items-start justify-center">
        <div className="w-full">
          <Stage wall="moon-lake" framed ariaLabel="Hari splits into its parts: agents, whiteboard, browser, tasks, your day and your phone, then comes back together.">
            <div data-playing={playing} className="[contain:layout_paint]">
              <ScaleFrame width={1280} height={780} max={1}>
                <div className="relative size-full">
                  <div className="absolute inset-y-[40px] left-[40px] right-[220px]">
                    {LAYERS.map((layer, i) => (
                      <FloatingLayer key={layer.view} layer={layer} progress={scrollYProgress} front={playing && i === LAYERS.length - 1} clock={clock} />
                    ))}
                  </div>
                  <FloatingPhone progress={scrollYProgress} clock={clock} />
                </div>
              </ScaleFrame>
            </div>
          </Stage>
          <p className="mt-5 text-center text-small text-ink-2">Scroll: one window, taken apart and put back.</p>
        </div>
      </div>
    </div>
  );
}
