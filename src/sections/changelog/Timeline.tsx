"use client";

import * as m from "motion/react-m";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { type Day, groupByMonth, monthName, shortDate, weekday } from "@/data/changelog";
import { cn } from "@/ui";
import { SPRING, useScrollToId } from "@/ui/motion";
import { LogEntry } from "./FeatureSheet";
import { plural } from "./model";

const dayId = (date: string): string => `day-${date}`;
const monthId = (month: string): string => `month-${month}`;

/**
 * Which block is at the reading line (just under the navbar). Each block (by element id) reports
 * whether it crosses a band near the top of the screen; the first one in page order that does wins.
 */
export function useActiveSection(ids: readonly string[]): string | undefined {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const crossing = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) crossing.set(e.target.id, e.isIntersecting);
        const first = ids.find((id) => crossing.get(id));
        if (first) setActive(first);
      },
      { rootMargin: "-160px 0px -55% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** The side index: months, and the days of the month you are reading. Click jumps. */
function Index({ months, active, jump }: { months: ReturnType<typeof groupByMonth>; active?: string; jump: (id: string) => void }): ReactNode {
  const activeMonth = active?.slice(0, 7);
  return (
    <nav aria-label="Jump to a month or day" className="hari-log-index sticky top-28 hidden max-h-[calc(100svh-9rem)] self-start overflow-y-auto pr-2 lg:block">
      <ul className="flex flex-col gap-1">
        {months.map((month) => {
          const open = month.month === activeMonth;
          return (
            <li key={month.month}>
              <button
                type="button"
                onClick={() => jump(monthId(month.month))}
                aria-current={open ? "true" : undefined}
                className={cn("flex w-full items-baseline justify-between gap-3 py-1.5 text-left text-small transition-colors", open ? "font-medium text-ink" : "text-ink-2 hover:text-ink")}
              >
                {monthName(month.month)}
                <span className="text-ui tabular-nums text-ink-3">{month.count}</span>
              </button>
              {open ? (
                <ul className="hari-log-index-days mb-2 mt-1 flex flex-col">
                  {month.days.map((day) => {
                    const current = day.date === active;
                    return (
                      <li key={day.date} className="relative">
                        {current ? <m.span layoutId="log-index-mark" transition={SPRING.soft} aria-hidden className="hari-log-mark" /> : null}
                        <button
                          type="button"
                          onClick={() => jump(dayId(day.date))}
                          aria-current={current ? "location" : undefined}
                          className={cn("flex w-full items-baseline justify-between gap-3 py-1 pl-4 text-left text-ui transition-colors", current ? "text-ink" : "text-ink-3 hover:text-ink-2")}
                        >
                          {shortDate(day.date)}
                          <span className="tabular-nums">{day.features.length}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * The changelog as one timeline: months, then days down a hairline, then one quiet row per
 * feature. A sticky index on the left shows where you are and jumps anywhere.
 */
export function Timeline({ days, filters, empty }: { days: readonly Day[]; filters?: ReactNode; empty?: ReactNode }): ReactNode {
  const months = useMemo(() => groupByMonth(days), [days]);
  const ids = useMemo(() => days.map((d) => dayId(d.date)), [days]);
  const active = useActiveSection(ids)?.slice(4);
  const jump = useScrollToId();

  return (
    <div className="grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
      <Index months={months} active={active} jump={jump} />
      <div className="min-w-0">
        {filters}
        <div className="mb-10 flex gap-2 overflow-x-auto hari-no-scrollbar lg:hidden">
          {months.map((month) => (
            <button key={month.month} type="button" onClick={() => jump(monthId(month.month))} className="hari-liquid hari-press shrink-0 rounded-chip px-3 py-1.5 text-ui text-ink-2">
              {monthName(month.month)}
            </button>
          ))}
        </div>
        {months.length === 0 ? empty : null}
        {months.map((month) => (
          <div key={month.month} id={monthId(month.month)} className="mb-16 last:mb-0">
            <header className="mb-8 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
              <h2 id={`${monthId(month.month)}-title`} className="font-display text-heading font-semibold text-ink">
                {monthName(month.month)}
              </h2>
              <p className="text-small tabular-nums text-ink-3">{plural(month.count, "feature")}</p>
            </header>
            {month.days.map((day) => (
              <div key={day.date} id={dayId(day.date)} className="grid gap-3 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-8">
                <div className="md:sticky md:top-28 md:self-start md:pt-3">
                  <p className="text-small font-medium text-ink">{shortDate(day.date)}</p>
                  <p className="text-ui text-ink-3">
                    {weekday(day.date)} · {day.features.length}
                  </p>
                </div>
                <ul className="hari-log-line flex flex-col gap-1 pb-10">
                  {day.features.map((feature) => (
                    <li key={feature.id}>
                      <LogEntry feature={feature} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
