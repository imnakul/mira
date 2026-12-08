"use client";

import { useMotionTemplate, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { type Day, shortDate, weekday } from "@/data/changelog";
import { TickRail } from "@/ui";
import { useReduced } from "@/ui/motion";
import { FeatureCard } from "./FeatureSheet";
import { buildReels, plural, railItems, type Reel } from "./model";
import { Recap } from "./Recap";
import { MixBar } from "./Reels";

function Frame({ reel }: { reel: Reel }): ReactNode {
  if (reel.kind === "recap") {
    return (
      <div className="hari-frame flex h-full w-[min(84vw,24rem)] shrink-0 items-center p-6">
        <Recap recap={reel.recap} tone="stage" compact />
      </div>
    );
  }
  if (reel.kind !== "day") return null;
  const { day } = reel;
  return (
    <div className="flex h-full w-[min(84vw,24rem)] shrink-0 flex-col gap-3">
      <div className="flex items-end justify-between gap-3 px-1">
        <div>
          <p className="text-ui text-ink-3">{weekday(day.date)}</p>
          <p className="font-display text-heading font-semibold text-ink">{shortDate(day.date)}</p>
        </div>
        <p className="pb-1 text-ui tabular-nums text-ink-3">
          {reel.parts > 1 ? `${reel.part} of ${reel.parts} · ` : ""}
          {plural(day.features.length, "feature")}
        </p>
      </div>
      <MixBar features={day.features} className="mx-1 max-w-none" />
      <div className="flex min-h-0 flex-1 flex-col gap-2">
        {reel.features.map((f) => (
          <FeatureCard key={f.id} feature={f} size="sm" className="hari-frame flex-1 overflow-hidden" />
        ))}
      </div>
    </div>
  );
}

/**
 * The film strip: the page pins and scrolling moves the strip sideways (one frame per
 * day, four cards a frame, newest first). Sprocket holes run along both edges, and a
 * tick rail underneath shows where you are and jumps on click.
 */
export function FilmStrip({ days, recaps, total }: { days: readonly Day[]; recaps: boolean; total: number }): ReactNode {
  const reels = useMemo(() => buildReels(days, "day", recaps, total), [days, recaps, total]);
  const items = useMemo(() => railItems(days), [days]);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(0);
  const reduced = useReduced();

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = (): void => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reels]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);
  const transform = useMotionTemplate`translate3d(${x}px, 0, 0)`;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const track = trackRef.current;
    if (!track) return;
    const at = p * distance + window.innerWidth * 0.35;
    const frames = Array.from(track.children) as HTMLElement[];
    let index = 0;
    frames.forEach((el, i) => {
      if (el.offsetLeft <= at) index = i;
    });
    const day = Number(frames[index]?.dataset.day ?? 0);
    setActive((prev) => (prev === day ? prev : day));
  });

  const jump = (dayIndex: number): void => {
    const section = sectionRef.current;
    const frame = trackRef.current?.querySelector<HTMLElement>(`[data-day="${dayIndex}"]:not([data-recap])`);
    if (!section || !frame || distance === 0) return;
    const top = section.getBoundingClientRect().top + window.scrollY + Math.min(distance, Math.max(0, frame.offsetLeft - 48));
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section ref={sectionRef} suppressHydrationWarning aria-label="Film strip of every feature" className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div data-page="dark" className="hari-film sticky top-0 flex h-svh flex-col justify-center gap-5 overflow-hidden pb-6 pt-20">
        <div className="hari-sprockets shrink-0" aria-hidden />
        <m.div ref={trackRef} style={{ transform }} className="flex h-[min(62svh,36rem)] gap-5 px-[max(1.25rem,calc((100vw_-_1240px)/2_+_2.5rem))] will-change-transform">
          {reels.map((reel) => (
            <div key={reel.key} data-day={reel.dayIndex} data-recap={reel.kind === "recap" || undefined} className="h-full">
              <Frame reel={reel} />
            </div>
          ))}
        </m.div>
        <div className="hari-sprockets shrink-0" aria-hidden />
        <div className="mx-auto h-10 w-[min(92vw,60rem)] shrink-0 px-2 pt-3">
          <TickRail items={items} active={active} onSelect={jump} orientation="horizontal" ariaLabel="Days" className="h-full" />
        </div>
      </div>
    </section>
  );
}
