import type { ReactNode } from "react";
import { cn } from "../cn";

interface FocusTileProps {
  /** The feature, in ink. */
  title: string;
  /** The answer line, in grey, in the same paragraph. */
  line: string;
  /** The picture: a CropView of the harness, a feature visual or a PhoneStage. Fills the tile. */
  children: ReactNode;
  /** The caption runs the full tile width (for short two-line captions). */
  wide?: boolean;
  /** Where the caption sits. `top` leaves the bottom free for a phone rising from the edge. */
  place?: "bottom" | "top";
  /** `dark`: the dark phone stage, with light text, in both page modes. `phone`: the well on the light page, the dark phone stage on the dark page. */
  tone?: "well" | "dark" | "phone";
  /** `tall`: a portrait card for one phone, as in the swipe row. */
  size?: "md" | "tall";
  className?: string;
}

/**
 * One feature per tile, for the Harness, Visual and Phone cards: no border, no card
 * inside a card. The picture fills the tile; the caption is two-tone (title, then line).
 */
export function FocusTile({ title, line, children, wide = false, place = "bottom", tone = "well", size = "md", className }: FocusTileProps): ReactNode {
  return (
    <figure
      className={cn(
        "relative isolate overflow-hidden rounded-tile",
        size === "tall" ? "h-[36rem] md:h-[40rem]" : "h-[26rem] md:h-[30rem]",
        tone === "dark" ? "hari-ph-stage" : tone === "phone" ? "hari-ph-stage-auto" : "hari-well",
        className,
      )}
    >
      <div className="absolute inset-0">{children}</div>
      <figcaption className={cn("absolute inset-x-0 p-6 md:p-8", place === "top" ? "top-0" : "bottom-0")}>
        <p className={cn("text-pretty text-lead", wide ? "max-w-[48ch]" : "max-w-[34ch]")}>
          <span className={cn("font-medium", tone === "dark" ? "text-stage-ink" : "text-ink")}>{title}</span>{" "}
          <span className={tone === "dark" ? "text-stage-ink-2" : "text-ink-3"}>{line}</span>
        </p>
      </figcaption>
    </figure>
  );
}
