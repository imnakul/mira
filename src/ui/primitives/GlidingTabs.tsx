"use client";

import * as m from "motion/react-m";
import type { KeyboardEvent, ReactNode } from "react";
import { cn } from "../cn";

export interface TabOption<T extends string> {
  id: T;
  label: string;
  badge?: string;
  icon?: ReactNode;
}

interface GlidingTabsProps<T extends string> {
  options: readonly TabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  /** Unique per instance: the fill glides between tabs with this shared layout id. */
  layoutId: string;
  ariaLabel: string;
  className?: string;
  size?: "sm" | "md";
  /** "light" on the pearl canvas, "dark" on stages and glass. */
  tone?: "light" | "dark";
  /** Optional id prefix so tabs can point at their panels (aria-controls). */
  panelIdPrefix?: string;
}

/**
 * Segmented control after Hari's `SegmentedSwitch`: a fill that glides to the
 * selected tab, Left/Right arrow keys, and tablist roles.
 */
export function GlidingTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  className,
  size = "md",
  tone = "light",
  panelIdPrefix,
}: GlidingTabsProps<T>): ReactNode {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const next = options[(index + delta + options.length) % options.length];
    onChange(next.id);
    const list = event.currentTarget.parentElement;
    const target = list?.querySelector<HTMLButtonElement>(`[data-tab-id="${next.id}"]`);
    target?.focus();
  };

  const dark = tone === "dark";

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-inner p-1 hari-no-scrollbar",
        dark ? "bg-white/6 ring-1 ring-white/8" : "hari-tabtrack bg-ink/4 ring-1 ring-ink/6",
        className,
      )}
    >
      {options.map((option, index) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            data-tab-id={option.id}
            aria-selected={active}
            aria-controls={panelIdPrefix ? `${panelIdPrefix}-${option.id}` : undefined}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "hari-press relative inline-flex shrink-0 items-center gap-1.5 rounded-chip font-medium transition-colors duration-150",
              size === "sm" ? "px-3 py-1.5 text-micro" : "px-4 py-2 text-small",
              dark
                ? active
                  ? "text-stage-ink"
                  : "text-stage-ink-2 hover:text-stage-ink"
                : active
                  ? "text-ink"
                  : "text-ink-2 hover:text-ink",
            )}
          >
            {active ? (
              <m.span
                layoutId={layoutId}
                transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                className={cn(
                  "absolute inset-0 rounded-chip",
                  dark
                    ? "bg-white/12 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]"
                    : "hari-tab-pill hari-liquid",
                )}
                aria-hidden="true"
              />
            ) : null}
            {option.icon ? (
              <span className="relative z-10 inline-flex shrink-0 items-center">{option.icon}</span>
            ) : null}
            <span className="relative z-10 whitespace-nowrap">{option.label}</span>
            {option.badge ? (
              <span className="relative z-10 rounded-key bg-peacock/10 px-1.5 py-0.5 font-code text-ui-xs text-peacock">
                {option.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
