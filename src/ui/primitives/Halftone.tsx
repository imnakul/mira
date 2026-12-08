import type { ReactNode } from "react";
import { cn } from "../cn";

/** A Paper-style dot fade rising from the bottom of a card. Colour comes from `text-*`. */
export function Halftone({ className }: { className?: string }): ReactNode {
  return <div aria-hidden className={cn("hari-halftone pointer-events-none absolute inset-x-0 bottom-0 h-2/3", className)} />;
}
