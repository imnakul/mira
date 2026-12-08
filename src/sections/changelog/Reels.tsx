"use client";

import { type CSSProperties, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { type Day, segmentsOf, shortDate, weekday } from "@/data/changelog";
import { cn, Container, TickRail } from "@/ui";
import { useReduced } from "@/ui/motion";
import { FeatureCard } from "./FeatureSheet";
import { buildReels, plural, railItems, type Reel } from "./model";
import { Recap } from "./Recap";

/** A thin bar split by kind of work, the same colours as the rail. */
export function MixBar({ features, className }: { features: Day["features"]; className?: string }): ReactNode {
  return (
    <span className={cn("flex h-1.5 w-full max-w-56 gap-0.5 overflow-hidden rounded-full", className)} aria-hidden>
      {segmentsOf(features).map((s) => (
        <span key={s.tint} className="rounded-full" style={{ flexGrow: s.weight, background: `var(--color-tint-${s.tint})` } as CSSProperties} />
      ))}
    </span>
  );
}

export function DayReel({ reel }: { reel: Extract<Reel, { kind: "day" }> }): ReactNode {
  const { day } = reel;
  return (
    <Container className="grid w-full gap-8 py-24 md:grid-cols-12 md:gap-10 lg:pr-16">
      <header className="flex flex-col gap-3 md:col-span-4 md:pt-2">
        <p className="text-small text-ink-2">{weekday(day.date)}</p>
        <p className="font-display text-display-sm font-semibold text-ink">{shortDate(day.date)}</p>
        <p className="text-small text-ink-3">
          {plural(day.features.length, "feature")}
          {reel.parts > 1 ? ` · ${reel.part} of ${reel.parts}` : ""}
        </p>
        <MixBar features={day.features} className="mt-2" />
      </header>
      <div className="grid content-start gap-3 sm:grid-cols-2 md:col-span-8">
        {reel.features.map((f) => (
          <FeatureCard key={f.id} feature={f} className="h-full" />
        ))}
      </div>
    </Container>
  );
}

export function FeatureReel({ reel, total }: { reel: Extract<Reel, { kind: "feature" }>; total: number }): ReactNode {
  const { feature } = reel;
  return (
    <Container className="flex w-full max-w-[56rem] flex-col gap-5 py-24 lg:pr-16">
      <p className="flex items-baseline justify-between gap-4 text-small text-ink-3">
        <span>
          {weekday(feature.date)}, {shortDate(feature.date)}
        </span>
        <span className="tabular-nums">
          No. {reel.number} <span className="text-ink-3">of {total}</span>
        </span>
      </p>
      <FeatureCard feature={feature} size="lg" />
    </Container>
  );
}

function RecapReel({ reel }: { reel: Extract<Reel, { kind: "recap" }> }): ReactNode {
  return (
    <Container className="flex w-full max-w-[40rem] py-24">
      <div className="hari-log-card w-full p-7 md:p-10">
        <Recap recap={reel.recap} />
      </div>
    </Container>
  );
}

/**
 * Day reels and feature reels: full-screen pages that snap, newest first, with the tick
 * rail on the right (along the bottom on phones). The reel in the middle of the screen
 * lights its day on the rail.
 */
export function ReelStack({ days, by, recaps, total }: { days: readonly Day[]; by: "day" | "feature"; recaps: boolean; total: number }): ReactNode {
  const reels = useMemo(() => buildReels(days, by, recaps, total), [days, by, recaps, total]);
  const items = useMemo(() => railItems(days), [days]);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReduced();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const band = { rootMargin: "-50% 0px -50% 0px" };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const day = Number((e.target as HTMLElement).dataset.day);
        if (!Number.isNaN(day)) setActive(day);
      }
    }, band);
    const whole = new IntersectionObserver(([e]) => setInView(e.isIntersecting), band);
    root.querySelectorAll("[data-day]").forEach((el) => io.observe(el));
    whole.observe(root);
    return () => {
      io.disconnect();
      whole.disconnect();
    };
  }, [reels]);

  const jump = (dayIndex: number): void => {
    const target = rootRef.current?.querySelector(`[data-day="${dayIndex}"]:not([data-recap])`);
    target?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  };

  return (
    <div ref={rootRef} className="hari-reels-y relative">
      {reels.map((reel) => (
        <section
          key={reel.key}
          data-day={reel.dayIndex}
          data-recap={reel.kind === "recap" || undefined}
          aria-label={reel.kind === "recap" ? "Month in review" : `${weekday(days[reel.dayIndex].date)}, ${shortDate(days[reel.dayIndex].date)}`}
          className="hari-reel flex items-center"
          suppressHydrationWarning
        >
          {reel.kind === "day" ? <DayReel reel={reel} /> : reel.kind === "feature" ? <FeatureReel reel={reel} total={total} /> : <RecapReel reel={reel} />}
        </section>
      ))}
      <div
        className={cn(
          "fixed right-3 top-1/2 z-30 hidden w-9 -translate-y-1/2 transition-opacity duration-300 md:block",
          inView ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <TickRail items={items} active={active} onSelect={jump} ariaLabel="Days" />
      </div>
      <div
        className={cn(
          "hari-liquid fixed inset-x-3 bottom-3 z-30 h-12 rounded-inner px-3 pb-2 pt-4 transition-opacity duration-300 md:hidden",
          inView ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <TickRail items={items} active={active} onSelect={jump} orientation="horizontal" ariaLabel="Days" className="h-full" />
      </div>
    </div>
  );
}
