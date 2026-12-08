import type { ReactNode } from "react";
import { cn } from "../cn";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Skip the centred container (full-bleed content). */
  bleed?: boolean;
  /** Skip the 160/96px vertical rhythm. */
  flush?: boolean;
  ariaLabel?: string;
  /** Data attributes (variant hooks such as data-lcards) pass through to the <section>. */
  [data: `data-${string}`]: string | undefined;
}

/** A page section: 160px rhythm on desktop, 96px on mobile, centred 1240px container. */
export function Section({ id, children, className, bleed, flush, ariaLabel, ...data }: SectionProps): ReactNode {
  return (
    <section
      {...data}
      id={id}
      aria-label={ariaLabel}
      className={cn("relative", !flush && "hari-section", className)}
    >
      {bleed ? children : <div className="hari-container">{children}</div>}
    </section>
  );
}

/** The centred container on its own. */
export function Container({ children, className }: { children: ReactNode; className?: string }): ReactNode {
  return <div className={cn("hari-container", className)}>{children}</div>;
}
