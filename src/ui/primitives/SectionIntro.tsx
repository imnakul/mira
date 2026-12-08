import type { ReactNode } from "react";
import { cn } from "../cn";
import { Chip } from "./Chip";
import { Heading } from "./Heading";
import { Text } from "./Text";

export type SectionIntroStyle = "big" | "duo";

interface SectionIntroProps {
  /** Short name of the section ("One window"). */
  tag: string;
  title: ReactNode;
  sub?: ReactNode;
  /** The short grey second line for the two-tone styles. Falls back to `sub`. */
  line?: ReactNode;
  /** Id for the heading, so the section can point at it with aria-labelledby. */
  id?: string;
  tone?: "ink" | "stage";
  /**
   * big: tag, 54px title and a paragraph. duo: one two-tone heading (title in ink, the answer
   * line in grey at the same size), 36px, no tag.
   */
  variant?: SectionIntroStyle;
  className?: string;
}

/**
 * The one way a section starts, centred. Every section on the page uses this, so
 * headings and subheadings always match.
 */
export function SectionIntro({ tag, title, sub, line, id, tone = "ink", variant = "big", className }: SectionIntroProps): ReactNode {
  const ink = tone === "ink";
  if (variant !== "big") {
    const second = line ?? sub;
    return (
      <h2
        id={id}
        className={cn(
          "mx-auto max-w-2xl text-balance text-center font-display text-section font-semibold",
          ink ? "text-ink" : "text-stage-ink",
          className,
        )}
      >
        <span className="block">{title}</span>
        {second ? <span className={cn("block", ink ? "text-ink-3" : "text-stage-ink-3")}>{second}</span> : null}
      </h2>
    );
  }
  return (
    <div className={cn("mx-auto flex max-w-2xl flex-col items-center gap-5 text-center", className)}>
      <Chip tone={ink ? "accent" : "dark"}>{tag}</Chip>
      <Heading id={id} size="title" tone={tone}>
        {title}
      </Heading>
      {sub ? (
        <Text size="lead" tone={ink ? "muted" : "stage-muted"} className="mx-auto">
          {sub}
        </Text>
      ) : null}
    </div>
  );
}

/** Space between a section intro and what follows, matched to the intro style. */
export const INTRO_GAP: Record<SectionIntroStyle, string> = {
  big: "mt-16 lg:mt-20",
  duo: "mt-12 lg:mt-16",
};
