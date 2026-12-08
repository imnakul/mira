import type { ReactNode } from "react";
import { Halftone } from "./Halftone";

/**
 * Background for a dark band: a slowly drifting peacock glow with grain and a dot
 * fade ("aurora"), or Hari's wallpaper darkened ("wallpaper"). Place it first inside
 * a `relative` section; content after it needs `relative` to sit on top.
 */
export function BandBackdrop({ kind = "aurora" }: { kind?: "aurora" | "wallpaper" | string }): ReactNode {
  if (kind === "wallpaper") {
    return <div aria-hidden className="hari-wall-dim hari-grain" />;
  }
  return (
    <div aria-hidden className="hari-grain pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hari-aurora" />
      <Halftone className="h-2/5 text-peacock-glow/15" />
    </div>
  );
}
