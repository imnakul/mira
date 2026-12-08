import type { ReactNode } from "react";
import { cn } from "../cn";

type ButtonVariant = "primary" | "secondary" | "ghost" | "glass";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  icon?: ReactNode;
  trailingIcon?: ReactNode;
  external?: boolean;
  download?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Every call to action on the page. Primary is peacock glass; secondary is a light outlined pill; ghost is text only; glass sits on stages.
 * Press feedback: scale(0.97). No hover lift.
 */
export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  trailingIcon,
  external = false,
  download = false,
  className,
  ariaLabel,
}: ButtonProps): ReactNode {
  const pad = size === "lg" ? "h-12 px-6 text-body" : "h-10 px-4.5 text-small";
  const inner = (
    <>
      {icon ? (
        <span className="hari-btn-icon">
          <span className="hari-btn-roll">
            <span>{icon}</span>
            <span aria-hidden>{icon}</span>
          </span>
        </span>
      ) : null}
      <span className="hari-btn-label whitespace-nowrap">{children}</span>
      {trailingIcon ? <span className="inline-flex shrink-0 [&>svg]:size-4">{trailingIcon}</span> : null}
    </>
  );
  const linkProps = {
    href,
    "aria-label": ariaLabel,
    ...(external ? { target: "_blank", rel: "noreferrer" } : {}),
    ...(download ? { download: true } : {}),
  };

  const styles: Record<ButtonVariant, string> = {
    primary: "hari-btn hari-liquid-peacock",
    secondary:
      "hari-btn hari-btn-light hari-liquid text-ink",
    ghost: "rounded-inner text-ink-2 hover:text-ink",
    glass:
      "hari-btn bg-white/8 text-stage-ink ring-1 ring-white/12 hover:bg-white/12",
  };

  return (
    <a
      {...linkProps}
      data-size={size}
      className={cn(
        "hari-press inline-flex shrink-0 items-center justify-center gap-2 font-medium leading-none transition-[color,background-color,box-shadow,filter] duration-200",
        pad,
        styles[variant],
        className,
      )}
    >
      {inner}
    </a>
  );
}
