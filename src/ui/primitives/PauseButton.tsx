"use client";

import { Pause, Play } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "../cn";

interface PauseButtonProps {
  paused: boolean;
  onToggle: () => void;
  /** What is paused, for screen readers ("the tour", "this demo"). */
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}

/** The pause control every loop longer than 5 seconds needs (WCAG 2.2.2). */
export function PauseButton({ paused, onToggle, label = "this demo", tone = "dark", className }: PauseButtonProps): ReactNode {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={paused}
      aria-label={paused ? `Play ${label}` : `Pause ${label}`}
      className={cn(
        "hari-press inline-flex size-7 items-center justify-center rounded-chip transition-colors duration-150",
        tone === "dark"
          ? "bg-black/35 text-stage-ink-2 ring-1 ring-white/10 hover:text-stage-ink"
          : "bg-pearl-2 text-ink-2 ring-1 ring-ink/10 hover:text-ink",
        className,
      )}
    >
      {paused ? <Play className="size-3" fill="currentColor" /> : <Pause className="size-3" fill="currentColor" />}
    </button>
  );
}
