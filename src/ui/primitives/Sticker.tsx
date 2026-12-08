import type { ReactNode } from "react";
import { cn } from "../cn";

interface StickerProps {
  icon: ReactNode;
  /** A token colour value for the icon background, e.g. var(--color-tint-blue). */
  tint: string;
  rotate?: number;
  size?: number;
  className?: string;
}

/** A tilted app-icon sticker: white border, soft shadow. As a flying sticker use generic icons only; as a connector prop it holds a brand mark. */
export function Sticker({ icon, tint, rotate = -8, size = 64, className }: StickerProps): ReactNode {
  return (
    <span
      aria-hidden
      className={cn("inline-flex items-center justify-center rounded-[26%] bg-white p-[7%] shadow-sticker", className)}
      style={{ width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <span
        className="inline-flex size-full items-center justify-center rounded-[22%] text-white [&>svg]:size-[46%]"
        style={{ background: `linear-gradient(160deg, color-mix(in oklab, ${tint}, white 18%), ${tint})` }}
      >
        {icon}
      </span>
    </span>
  );
}
