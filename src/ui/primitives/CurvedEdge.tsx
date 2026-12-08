import type { ReactNode } from "react";
import { cn } from "../cn";

interface CurvedEdgeProps {
  /** Which edge of the dark band the curve sits on. */
  edge: "top" | "bottom";
  /** Curve depth in px at desktop width. */
  depth?: number;
  className?: string;
}

/**
 * Where the light page meets a dark band, the page lifts like a sheet with a wide
 * curve. A pearl shape drawn over the band's edge (no animation cost).
 */
export function CurvedEdge({ edge, depth = 72, className }: CurvedEdgeProps): ReactNode {
  const d = edge === "top" ? "M0 0 H1000 V8 C 760 100, 240 100, 0 8 Z" : "M0 100 H1000 V92 C 760 0, 240 0, 0 92 Z";
  return (
    <svg
      aria-hidden
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-x-0 z-10 block w-full text-pearl", edge === "top" ? "top-0" : "bottom-0", className)}
      style={{ height: `clamp(${Math.round(depth * 0.45)}px, ${(depth / 14.4).toFixed(2)}vw, ${depth}px)` }}
    >
      <path d={d} fill="currentColor" />
    </svg>
  );
}