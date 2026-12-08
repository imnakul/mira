import type { ReactNode } from "react";
import type { Chapter } from "@/data/landing";
import { cn, Heading, StatusRing, Text } from "@/ui";

interface ChapterHeaderProps {
  chapter: Chapter;
  tone?: "ink" | "stage";
  className?: string;
}

/**
 * Title left (with the agent status ring), the plain sub and the "Replaces" line
 * right.
 */
export function ChapterHeader({ chapter, tone = "ink", className }: ChapterHeaderProps): ReactNode {
  const dark = tone === "stage";
  return (
    <div className={cn("grid gap-5 lg:grid-cols-12 lg:gap-8", className)}>
      <div className="lg:col-span-5">
        <Heading as="h2" size="title" tone={tone} className="flex items-start gap-3 text-balance">
          <StatusRing status={chapter.status} size={20} decorative className="mt-[0.32em] shrink-0" />
          <span>{chapter.title}</span>
        </Heading>
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <Text size="lead" tone={dark ? "stage-muted" : "muted"} className="text-pretty">
          {chapter.sub}
        </Text>
        <Text size="small" tone={dark ? "stage-muted" : "faint"} className="mt-3">
          Replaces {chapter.replaces}.
        </Text>
      </div>
    </div>
  );
}
