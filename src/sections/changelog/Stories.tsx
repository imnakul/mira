"use client";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { type ChangelogFeature, type Day, type MonthRecap, monthName, recapOf, segmentsOf, shortDate, weekday } from "@/data/changelog";
import { ChevronLeft, ChevronRight, cn, Container, PauseButton, Sparkles } from "@/ui";
import { usePageVisible, useReduced } from "@/ui/motion";
import { FeatureCard, useFeatureSheet } from "./FeatureSheet";
import { plural } from "./model";
import { Recap } from "./Recap";

type Group =
  | { kind: "recap"; key: string; recap: MonthRecap; label: string }
  | { kind: "day"; key: string; day: Day; label: string };

/** Seconds each story stays before the next one. */
const STORY_SECONDS = 6;

function ring(segments: ReturnType<typeof segmentsOf>): string {
  const total = segments.reduce((n, s) => n + s.weight, 0);
  let at = 0;
  const stops = segments.map((s) => {
    const from = (at / total) * 360;
    at += s.weight;
    return `var(--color-tint-${s.tint}) ${from}deg ${(at / total) * 360}deg`;
  });
  return `conic-gradient(${stops.join(", ")})`;
}

/**
 * Stories: one feature at a time in a tall card, grouped by day like story bubbles.
 * Tap the sides or use the arrows to move; it moves on by itself every few seconds
 * (pause button, and never with reduced motion or while a card is open).
 */
export function Stories({ days, recaps }: { days: readonly Day[]; recaps: boolean }): ReactNode {
  const groups = useMemo<Group[]>(() => {
    const out: Group[] = [];
    days.forEach((day, i) => {
      const month = day.date.slice(0, 7);
      if (recaps && days[i - 1]?.date.slice(0, 7) !== month) {
        out.push({ kind: "recap", key: `recap-${month}`, recap: recapOf(month, days), label: monthName(month).split(" ")[0].slice(0, 3) });
      }
      out.push({ kind: "day", key: day.date, day, label: shortDate(day.date) });
    });
    return out;
  }, [days, recaps]);

  const [pos, setPos] = useState({ g: 0, s: 0 });
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const bubblesRef = useRef<HTMLOListElement>(null);
  const reduced = useReduced();
  const visible = usePageVisible();
  const { openId } = useFeatureSheet();

  const group = groups[Math.min(pos.g, groups.length - 1)];
  const stories: (ChangelogFeature | MonthRecap)[] = group ? (group.kind === "day" ? group.day.features : [group.recap]) : [];
  const story = stories[Math.min(pos.s, stories.length - 1)];
  const paused = userPaused ?? reduced;
  const running = !paused && inView && visible && openId === null;

  const next = useCallback(() => {
    setPos(({ g, s }) => {
      const size = groups[g]?.kind === "day" ? (groups[g] as Extract<Group, { kind: "day" }>).day.features.length : 1;
      if (s + 1 < size) return { g, s: s + 1 };
      return g + 1 < groups.length ? { g: g + 1, s: 0 } : { g: 0, s: 0 };
    });
  }, [groups]);
  const prev = useCallback(() => {
    setPos(({ g, s }) => {
      if (s > 0) return { g, s: s - 1 };
      if (g === 0) return { g, s };
      const before = groups[g - 1];
      return { g: g - 1, s: before.kind === "day" ? before.day.features.length - 1 : 0 };
    });
  }, [groups]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent): void => {
      if (openId !== null) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inView, next, prev, openId]);

  // Keep the active bubble in view, sideways only.
  useEffect(() => {
    const list = bubblesRef.current;
    const el = list?.children[pos.g] as HTMLElement | undefined;
    if (!list || !el) return;
    list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.clientWidth / 2, behavior: reduced ? "auto" : "smooth" });
  }, [pos.g, reduced]);

  if (!group || !story) return null;

  return (
    <section ref={rootRef} suppressHydrationWarning aria-label="Stories" aria-roledescription="carousel" className="hari-reel flex items-center">
      <Container className="flex w-full flex-col items-center gap-5 pb-6 pt-16">
        <ol ref={bubblesRef} className="hari-no-scrollbar flex w-full max-w-[52rem] gap-4 overflow-x-auto px-2 py-2">
          {groups.map((gr, i) => {
            const segs = gr.kind === "day" ? segmentsOf(gr.day.features) : [{ tint: "teal" as const, weight: 1 }];
            return (
              <li key={gr.key} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setPos({ g: i, s: 0 })}
                  aria-current={i === pos.g ? "true" : undefined}
                  aria-label={gr.kind === "day" ? `${weekday(gr.day.date)}, ${gr.label}, ${plural(gr.day.features.length, "feature")}` : `${monthName(gr.recap.month)} in review`}
                  className={cn("hari-press flex flex-col items-center gap-1.5 transition-opacity duration-200", i < pos.g && "opacity-50")}
                >
                  <span className={cn("grid size-14 place-items-center rounded-full p-0.5", i === pos.g && "scale-110 transition-transform")} style={{ background: ring(segs) } as CSSProperties}>
                    <span className="grid size-full place-items-center rounded-full bg-paper font-display text-small font-semibold text-ink">
                      {gr.kind === "day" ? gr.label.split(" ")[0] : <Sparkles className="size-4 text-peacock" />}
                    </span>
                  </span>
                  <span className="text-ui-sm text-ink-3">{gr.kind === "day" ? gr.label.split(" ")[1] : gr.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex w-full items-center justify-center gap-4">
          <button type="button" onClick={prev} aria-label="Previous" className="hari-liquid hari-press hidden size-11 shrink-0 place-items-center rounded-full text-ink md:grid">
            <ChevronLeft className="size-4" />
          </button>
          <div className="relative flex h-[min(54svh,32rem)] w-full max-w-[28rem] flex-col">
            <div className="hari-story-bar absolute inset-x-5 top-4 z-10 flex gap-1" aria-hidden>
              {stories.map((_, i) => (
                <span key={i} className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-ink/15">
                  <span
                    key={`${group.key}-${pos.s}`}
                    onAnimationEnd={i === pos.s ? next : undefined}
                    className={cn("absolute inset-0 rounded-full bg-ink", i === pos.s && "hari-story-fill")}
                    style={
                      {
                        transform: i < pos.s ? "scaleX(1)" : i > pos.s ? "scaleX(0)" : undefined,
                        animationDuration: `${STORY_SECONDS}s`,
                        animationPlayState: running ? "running" : "paused",
                      } as CSSProperties
                    }
                  />
                </span>
              ))}
            </div>
            {"title" in story ? (
              <FeatureCard key={story.id} feature={story} size="lg" className="h-full justify-end pt-14" />
            ) : (
              <div className="hari-log-card flex h-full items-end p-7 pt-14 md:p-10">
                <Recap recap={story} compact />
              </div>
            )}
            <button type="button" aria-label="Previous" onClick={prev} className="absolute inset-y-0 left-0 w-1/4 md:hidden" />
            <button type="button" aria-label="Next" onClick={next} className="absolute inset-y-0 right-0 w-1/4 md:hidden" />
          </div>
          <button type="button" onClick={next} aria-label="Next" className="hari-liquid hari-press hidden size-11 shrink-0 place-items-center rounded-full text-ink md:grid">
            <ChevronRight className="size-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 text-small text-ink-3">
          <PauseButton paused={paused} onToggle={() => setUserPaused(!paused)} label="the stories" tone="light" />
          <span className="tabular-nums">
            {group.kind === "day" ? `${weekday(group.day.date)}, ${group.label} · ${pos.s + 1} of ${stories.length}` : `${monthName(group.recap.month)} in review`}
          </span>
        </div>
      </Container>
    </section>
  );
}
