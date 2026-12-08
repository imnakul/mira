import type { ReactNode } from "react";
import { cn } from "../cn";

type TextSize = "lead" | "body" | "small" | "micro";
type TextTone = "ink" | "muted" | "faint" | "stage" | "stage-muted";

interface TextProps {
  as?: "p" | "span" | "div";
  size?: TextSize;
  tone?: TextTone;
  children: ReactNode;
  className?: string;
}

const SIZE: Record<TextSize, string> = {
  lead: "text-lead",
  body: "text-body",
  small: "text-small",
  micro: "text-micro",
};

const TONE: Record<TextTone, string> = {
  ink: "text-ink",
  muted: "text-ink-2",
  faint: "text-ink-3",
  stage: "text-stage-ink",
  "stage-muted": "text-stage-ink-2",
};

/** Body copy: 1.55 leading, 68 characters max on long lines. */
export function Text({ as: Tag = "p", size = "body", tone = "muted", children, className }: TextProps): ReactNode {
  return <Tag className={cn(SIZE[size], TONE[tone], "max-w-[68ch] text-pretty", className)}>{children}</Tag>;
}
