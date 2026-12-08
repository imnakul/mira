"use client";

import { type ReactNode, useRef, useState } from "react";
import { CHAPTERS, type ChapterId } from "@/data/landing";
import { BandBackdrop, ExpandingCards, Heading, PauseButton, RotatingWord, ScaleFrame, Text } from "@/ui";
import { useInViewLoop, useStepper } from "@/ui/motion";
import { HARI_VIEWS } from "@/ui/mock";
import { HariScene } from "./features/HariScene";
import { useVariant } from "./variants/useVariant";

const ICON = Object.fromEntries(HARI_VIEWS.map((v) => [v.id, v.icon]));

/**
 * The whole day at a glance: six tinted strips, one open with its live demo.
 * The headline word follows the open strip. It advances on its own until touched.
 */
export function ExpandingOverview(): ReactNode {
  const ref = useRef<HTMLElement>(null);
  const loop = useInViewLoop(ref, 0.3);
  const backdrop = useVariant("free");
  const [touched, setTouched] = useState(false);
  const [index, setIndex] = useStepper(CHAPTERS.length, 6000, loop.playing && !touched);
  const open = CHAPTERS[index];

  const cards = CHAPTERS.map((c) => ({
    id: c.id,
    label: c.label,
    icon: ICON[c.view],
    tint: c.tint,
    content: (
      <div className="flex h-full flex-col gap-3">
        <div className="relative min-h-0 flex-1 overflow-hidden rounded-inner" data-playing={loop.playing && c.id === open.id}>
          <ScaleFrame width={1280} height={780} max={1}>
            <HariScene view={c.view} wall={c.wall} playing={loop.playing && c.id === open.id} id={`overview-${c.id}`} clock={c.time} />
          </ScaleFrame>
        </div>
        <p className="px-2 pb-1 text-small text-ink-2">
          <span className="font-semibold text-ink">{c.title}.</span> {c.sub}{" "}
          <a href={`#${c.id}`} className="text-peacock underline-offset-4 hover:underline">
            See it
          </a>
        </p>
      </div>
    ),
  }));

  return (
    <section ref={ref} id="overview" aria-labelledby="overview-title" className="relative bg-stage py-24 md:py-36">
      <BandBackdrop kind={backdrop} />
      <div className="hari-container relative">
        <div className="mx-auto mb-10 max-w-[46rem] text-center md:mb-14">
          <Heading id="overview-title" tone="stage">
            Your whole workday, with <RotatingWord word={open.label} icon={ICON[open.view]} />
          </Heading>
          <Text tone="stage-muted" size="lead" className="mt-4">
            Six parts of one app. Open any of them.
          </Text>
        </div>
        <div className="relative">
          <ExpandingCards
            cards={cards}
            value={open.id}
            onChange={(id: string) => {
              setTouched(true);
              setIndex(CHAPTERS.findIndex((c) => c.id === (id as ChapterId)));
            }}
            heightClassName="md:h-[600px]"
          />
          {loop.reduced || touched ? null : (
            <PauseButton paused={loop.paused} onToggle={loop.togglePaused} label="the overview" className="absolute -top-12 right-0" />
          )}
        </div>
      </div>
    </section>
  );
}
