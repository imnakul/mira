import type { ReactNode } from "react";
import { cn } from "../cn";

interface PropCardProps {
  icon: ReactNode;
  title: string;
  /** Token colour for the icon chip, e.g. var(--color-tint-teal). */
  tint: string;
  children: ReactNode;
  className?: string;
}

/** A small piece of Hari (light liquid glass, no blur) to float as a Prop beside the hero. */
export function PropCard({ icon, title, tint, children, className }: PropCardProps): ReactNode {
  return (
    <div className={cn("hari-liquid w-full rounded-tile p-3 font-ui text-ink", className)}>
      <p className="mb-2.5 flex items-center gap-2 text-ui font-medium">
        <span
          className="inline-flex size-5 items-center justify-center rounded-key text-white [&>svg]:size-3"
          style={{ background: tint }}
        >
          {icon}
        </span>
        {title}
      </p>
      {children}
    </div>
  );
}
