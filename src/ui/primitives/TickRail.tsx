"use client";

import { type CSSProperties, type ReactNode, useRef, useState } from "react";
import { cn } from "../cn";
import type { FeatureTint } from "./Feature";

export interface TickRailItem {
  id: string;
  /** Shown on the hover card ("5 Dec · Friday"). */
  label: string;
  /** Second line on the hover card ("6 features"). */
  sub?: string;
  /** Colour parts of the tick; the tick's length follows their total. */
  segments: readonly { tint: FeatureTint; weight: number }[];
  /** A label printed beside the rail where it changes ("Dec"). */
  group?: string;
}

interface TickRailProps {
  items: readonly TickRailItem[];
  active: number;
  onSelect: (index: number) => void;
  orientation?: "vertical" | "horizontal";
  ariaLabel: string;
  className?: string;
}

/**
 * A scrubber made of thick ticks, one per reel or day. Each tick is split into colour
 * parts (what kind of work happened) and its length shows how much happened. Hover shows
 * a small card, click jumps. Vertical on the side of the page; horizontal under a strip
 * or along the bottom on phones.
 */
export function TickRail({ items, active, onSelect, orientation = "vertical", ariaLabel, className }: TickRailProps): ReactNode {
  const vertical = orientation === "vertical";
  const max = Math.max(1, ...items.map((it) => it.segments.reduce((n, s) => n + s.weight, 0)));
  const [hover, setHover] = useState<{ index: number; at: number; span: number } | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  const show = (index: number, el: HTMLElement): void => {
    setHover({ index, at: vertical ? el.offsetTop + el.offsetHeight / 2 : el.offsetLeft + el.offsetWidth / 2, span: listRef.current?.offsetWidth ?? 0 });
  };
  const card = hover ? items[hover.index] : null;

  return (
    <nav aria-label={ariaLabel} className={cn("relative", className)} onMouseLeave={() => setHover(null)}>
      <ol ref={listRef} className={cn("hari-tickrail flex", vertical ? "flex-col items-end" : "h-full items-end")}>
        {items.map((it, i) => {
          const total = it.segments.reduce((n, s) => n + s.weight, 0);
          const size = 0.28 + 0.72 * (total / max);
          const groupStart = it.group && it.group !== items[i - 1]?.group;
          return (
            <li key={it.id} className={cn("relative flex", vertical ? "w-full justify-end" : "h-full flex-1 items-end justify-center")}>
              {groupStart ? (
                <span aria-hidden className={cn("pointer-events-none absolute text-ui-xs text-ink-3", vertical ? "right-full mr-2 -translate-y-1/2" : "bottom-full mb-1 left-0")}>
                  {it.group}
                </span>
              ) : null}
              <button
                type="button"
                aria-label={`${it.label}${it.sub ? `, ${it.sub}` : ""}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => onSelect(i)}
                onMouseEnter={(e) => show(i, e.currentTarget)}
                onFocus={(e) => show(i, e.currentTarget)}
                onBlur={() => setHover(null)}
                data-active={i === active || undefined}
                className={cn("hari-tick group flex", vertical ? "h-2.5 w-full items-center justify-end" : "h-full w-full items-end justify-center")}
              >
                <span
                  className={cn("hari-tick-bar flex overflow-hidden rounded-full", vertical ? "h-0.5 w-full origin-right flex-row" : "h-full w-0.5 origin-bottom flex-col-reverse")}
                  style={{ transform: vertical ? `scaleX(${size})` : `scaleY(${size})` } as CSSProperties}
                >
                  {it.segments.map((s) => (
                    <span key={s.tint} style={{ flexGrow: s.weight, background: `var(--color-tint-${s.tint})` } as CSSProperties} />
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {card && hover ? (
        <div
          role="presentation"
          className={cn(
            "hari-tick-card pointer-events-none absolute z-10 whitespace-nowrap rounded-inner px-3 py-2",
            vertical ? "right-full top-0 mr-4" : "bottom-full left-0 mb-3",
          )}
          style={{ transform: vertical ? `translateY(calc(${hover.at}px - 50%))` : `translateX(clamp(0px, calc(${hover.at}px - 50%), calc(${hover.span}px - 100%)))` }}
        >
          <p className="text-ui font-medium text-ink">{card.label}</p>
          {card.sub ? <p className="text-ui-sm text-ink-2">{card.sub}</p> : null}
        </div>
      ) : null}
    </nav>
  );
}
