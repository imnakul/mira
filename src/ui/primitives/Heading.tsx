import type { ReactNode } from "react";
import { cn } from "../cn";

type HeadingSize = "display" | "display-sm" | "title" | "heading";

interface HeadingProps {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
  size?: HeadingSize;
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "ink" | "stage";
}

const SIZE: Record<HeadingSize, string> = {
  display: "font-display text-display font-semibold",
  "display-sm": "font-display text-display-sm font-semibold",
  title: "font-display text-title font-semibold",
  heading: "font-display text-heading font-semibold",
};

/** Headings: sentence case, tight tracking at large sizes, balanced lines. */
export function Heading({ as: Tag = "h2", size = "title", children, className, id, tone = "ink" }: HeadingProps): ReactNode {
  return (
    <Tag
      id={id}
      className={cn(SIZE[size], "text-balance", tone === "ink" ? "text-ink" : "text-stage-ink", className)}
    >
      {children}
    </Tag>
  );
}
