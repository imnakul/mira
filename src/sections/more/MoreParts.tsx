"use client";

import type { ReactNode } from "react";
import { ArrowRight, Button, INTRO_GAP, Reveal, Section, SectionIntro } from "@/ui";
import { FocusGrid, type GridFeature } from "../showcase/ShowcaseSection";
import { useVariant } from "../variants/useVariant";

/** Temporary: renders its children only with Sections = With new. Remove with the panel. */
export function MoreGate({ children }: { children: ReactNode }): ReactNode {
  return useVariant("more") === "full" ? children : null;
}

/** The page's one way to the full list, after the last feature grid: a quiet count line, then "See them all". */
export function AllFeaturesLink({ count, className }: { count?: number; className?: string }): ReactNode {
  return (
    <div className={className ?? "mt-14 flex flex-col items-center gap-4"}>
      <p className="text-body text-ink-2">{count === undefined ? "These are the highlights." : `These are the highlights. ${count} in all.`}</p>
      <Button href="/changelog?view=features" variant="secondary" trailingIcon={<ArrowRight />}>
        See them all
      </Button>
    </div>
  );
}

interface HarnessSectionProps {
  id: string;
  tag: string;
  duo: { title: string; line: string };
  sub: string;
  title: string;
  features: readonly GridFeature[];
}

/** A harness bento section: two-tone heading and five cropped Hari windows. */
export function HarnessSection({ id, tag, title, sub, duo, features }: HarnessSectionProps): ReactNode {
  const heading = useVariant("heading");
  return (
    <Section id={id} ariaLabel={tag} className="hari-paper overflow-x-clip">
      <Reveal>
        <SectionIntro variant={heading} tag={tag} title={heading === "big" ? title : duo.title} sub={sub} line={duo.line} />
      </Reveal>
      <FocusGrid features={features} cards="harness" className={INTRO_GAP[heading]} />
    </Section>
  );
}
