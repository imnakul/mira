import type { ReactNode } from "react";
import { cn } from "../cn";

interface ChipProps {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "light" | "dark" | "accent";
  className?: string;
}

/** Small label with soft corners: tags, prompt chips, counts. */
export function Chip({ children, icon, tone = "light", className }: ChipProps): ReactNode {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1 text-micro font-medium",
        tone === "light" && "bg-ink/5 text-ink-2 ring-1 ring-ink/6",
        tone === "dark" && "bg-white/8 text-stage-ink-2 ring-1 ring-white/8",
        tone === "accent" && "bg-peacock/10 text-peacock ring-1 ring-peacock/20",
        className,
      )}
    >
      {icon ? <span className="inline-flex [&>svg]:size-3.5">{icon}</span> : null}
      {children}
    </span>
  );
}

/** A keyboard key. */
export function Kbd({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }): ReactNode {
  return (
    <kbd
      className={cn(
        "inline-flex min-w-5 items-center justify-center rounded-key px-1.5 py-0.5 font-code text-ui-sm",
        tone === "light" ? "bg-pearl-2 text-ink-2 ring-1 ring-ink/10" : "bg-white/10 text-stage-ink ring-1 ring-white/12",
      )}
    >
      {children}
    </kbd>
  );
}
