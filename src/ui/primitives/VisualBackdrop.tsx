import type { CSSProperties, ReactNode } from "react";
import { cn } from "../cn";
import type { FeatureTint } from "./Feature";

export type VisualBackdropKind = "flat" | "glow" | "grain";

interface VisualBackdropProps {
  kind: VisualBackdropKind;
  /** The feature's colour, for the glow. */
  tint?: FeatureTint;
  className?: string;
}

/**
 * The floor under a feature visual in a FocusTile. flat: nothing. glow: a faint dot floor
 * that fades at the edges, plus a soft glow in the feature's colour. grain: fine film grain.
 * Static (no motion), drawn behind the picture.
 */
export function VisualBackdrop({ kind, tint = "teal", className }: VisualBackdropProps): ReactNode {
  if (kind === "flat") return null;
  if (kind === "grain") return <div aria-hidden className={cn("hari-vbg-grain pointer-events-none absolute inset-0", className)} />;
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", className)}
      style={{ "--tint": `var(--color-tint-${tint})` } as CSSProperties}
    >
      <div className="hari-vbg-glow absolute inset-0" />
      <div className="hari-vbg-dots absolute inset-0" />
    </div>
  );
}
