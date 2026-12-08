import type { ReactNode } from "react";
import { cn } from "../cn";

export type AgentStatus = "idle" | "working" | "needs" | "done";

const LABEL: Record<AgentStatus, string> = {
  idle: "Idle",
  working: "Working",
  needs: "Needs you",
  done: "Done",
};

interface StatusRingProps {
  status: AgentStatus;
  size?: number;
  className?: string;
  /** Show the state as text for screen readers (default) or hide it (decorative). */
  decorative?: boolean;
}

/**
 * Hari's agent status ring. Working spins a peacock arc, needs-you pulses amber,
 * done shows a green check, idle is a quiet grey ring.
 */
export function StatusRing({ status, size = 14, className, decorative = false }: StatusRingProps): ReactNode {
  const stroke = Math.max(1.5, size / 8);
  const r = size / 2 - stroke;
  const c = 2 * Math.PI * r;
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : LABEL[status]}
      aria-hidden={decorative || undefined}
      className={cn("relative inline-flex shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="absolute inset-0">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeWidth={stroke}
          className={cn(
            status === "idle" && "stroke-idle",
            status === "working" && "stroke-working/25",
            status === "needs" && "stroke-needs/30",
            status === "done" && "stroke-done",
          )}
        />
        {status === "done" ? (
          <path
            d={`M${size * 0.32} ${size * 0.52} L${size * 0.45} ${size * 0.64} L${size * 0.69} ${size * 0.38}`}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-done"
          />
        ) : null}
      </svg>
      {status === "working" ? (
        // The arc spins on its own <svg>, so the browser rotates it on the GPU (composited)
        // instead of repainting the ring every frame, as it does for a rotated <circle>.
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" className="hari-spin absolute inset-0">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${c * 0.32} ${c}`}
            className="stroke-working"
          />
        </svg>
      ) : null}
      {status === "needs" ? (
        <span className="hari-pulse absolute inset-[30%] rounded-full bg-needs" />
      ) : null}
    </span>
  );
}
