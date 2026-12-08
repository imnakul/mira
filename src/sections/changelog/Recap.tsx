"use client";

import type { CSSProperties, ReactNode } from "react";
import { type MonthRecap, monthName, shortDate } from "@/data/changelog";
import { cn } from "@/ui";
import { plural } from "./model";

/** A month in review: how much shipped, which kinds of work, and the busiest day. */
export function Recap({ recap, tone = "page", compact = false }: { recap: MonthRecap; tone?: "page" | "stage"; compact?: boolean }): ReactNode {
  const top = recap.families.slice(0, compact ? 4 : 6);
  const max = top[0]?.count ?? 1;
  const ink = tone === "page" ? "text-ink" : "text-stage-ink";
  const ink2 = tone === "page" ? "text-ink-2" : "text-stage-ink-2";
  const ink3 = tone === "page" ? "text-ink-3" : "text-stage-ink-3";
  return (
    <div className="flex w-full flex-col gap-6">
      <div>
        <p className={cn("text-small", ink2)}>{monthName(recap.month)} in review</p>
        <p className={cn("mt-2 font-display font-semibold tabular-nums", compact ? "text-title" : "text-display-sm", ink)}>
          {recap.count} <span className={ink3}>features</span>
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {top.map(({ family, count }) => (
          <li key={family.id} className="grid grid-cols-[5rem_1fr_2.5rem] items-center gap-3">
            <span className={cn("text-ui", ink2)}>{family.label}</span>
            <span className="relative h-2 overflow-hidden rounded-full">
              <span
                className="absolute inset-0 origin-left rounded-full"
                style={{ background: `var(--color-tint-${family.tint})`, transform: `scaleX(${count / max})` } as CSSProperties}
              />
            </span>
            <span className={cn("text-right text-ui tabular-nums", ink2)}>{count}</span>
          </li>
        ))}
      </ul>
      <p className={cn("text-small", ink2)}>
        Busiest day: <span className={ink}>{shortDate(recap.busiest.date)}</span>, {plural(recap.busiest.count, "feature")}.
      </p>
    </div>
  );
}
