import type { CSSProperties, ReactNode } from "react";
import { cn } from "../cn";
import type { FeatureTint } from "./Feature";

/**
 * One pane that holds a section's cards: 8px padding and 8px gaps, so the cards read as
 * one structured object (Linear and Raycast frame their bentos the same way). Radius is
 * concentric: pane 28 = card 20 + 8.
 */
export function BentoPane({ children, className }: { children: ReactNode; className?: string }): ReactNode {
  return <div className={cn("hari-bento grid gap-2", className)}>{children}</div>;
}

interface BentoCardProps {
  title: string;
  line: string;
  icon?: ReactNode;
  tint?: FeatureTint;
  /** The live piece of Hari (a Spotlight with `inset`). */
  visual: ReactNode;
  /** stack: visual on top, text bottom-left. side: text left, visual right (wide cards). */
  layout?: "stack" | "side";
  className?: string;
}

/** A card in a BentoPane: the visual, then an icon, a title and one grey line at the bottom-left. */
export function BentoCard({ title, line, icon, tint = "teal", visual, layout = "stack", className }: BentoCardProps): ReactNode {
  const text = (
    <div className="flex flex-col gap-1">
      <h3 className="flex items-center gap-2 font-display text-lead font-semibold leading-snug text-ink">
        {icon ? (
          <span className="inline-flex shrink-0 [&>svg]:size-4" style={{ color: `var(--color-tint-${tint})` } as CSSProperties} aria-hidden>
            {icon}
          </span>
        ) : null}
        {title}
      </h3>
      <p className="max-w-[46ch] text-small text-ink-2">{line}</p>
    </div>
  );
  if (layout === "side") {
    return (
      <div className={cn("hari-bento-card grid overflow-hidden md:grid-cols-12", className)}>
        <div className="order-2 flex flex-col justify-end p-6 md:order-1 md:col-span-4 md:p-8">{text}</div>
        <div className="order-1 p-2 md:order-2 md:col-span-8">{visual}</div>
      </div>
    );
  }
  return (
    <div className={cn("hari-bento-card flex flex-col overflow-hidden", className)}>
      <div className="p-2">{visual}</div>
      <div className="mt-auto px-6 pb-6 pt-4">{text}</div>
    </div>
  );
}
