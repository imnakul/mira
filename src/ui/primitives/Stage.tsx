import type { ReactNode } from "react";
import { cn } from "../cn";

export type Wallpaper = "dusk" | "peacock" | "meadow" | "valley" | "moon-lake" | "rain" | "dusk-swing" | "misty-dawn" | "sunset" | "none";

interface StageProps {
  children: ReactNode;
  className?: string;
  /** Hari's wallpaper behind the glass. */
  wall?: Wallpaper;
  /** Padding around the product inside the stage. */
  inset?: boolean;
  ariaLabel?: string;
  /** A thin light shell around the stage (hero only): hairline border, 8px gap. */
  framed?: boolean;
}

export const WALL_CLASS: Record<Wallpaper, string> = {
  dusk: "hari-wall-dusk",
  peacock: "hari-wall-peacock",
  meadow: "hari-wall-meadow",
  valley: "hari-wall-valley",
  "moon-lake": "hari-wall-rk-moon-lake",
  rain: "hari-wall-rk-rain",
  "dusk-swing": "hari-wall-rk-dusk-swing",
  "misty-dawn": "hari-wall-rk-misty-dawn",
  sunset: "hari-wall-rk-sunset",
  none: "",
};

/**
 * The dark stage: where Hari appears as it really is (dark glass over a wallpaper).
 * Radius 28. Only the product is loud in here.
 */
export function Stage({ children, className, wall = "none", inset = true, ariaLabel, framed }: StageProps): ReactNode {
  const stage = (
    <div
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
      className={cn("hari-stage relative isolate overflow-hidden", className)}
    >
      {wall !== "none" ? (
        <div aria-hidden className={cn("hari-grain absolute inset-0 -z-10", WALL_CLASS[wall])} />
      ) : null}
      <div className={cn("relative", inset && "p-3 sm:p-5 md:p-8")}>{children}</div>
    </div>
  );
  return framed ? <div className="hari-frame">{stage}</div> : stage;
}
