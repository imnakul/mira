import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "../cn";
import { Heading } from "./Heading";
import { Text } from "./Text";

/** Hari's folder and group colours, used to tell features apart. */
export type FeatureTint = "teal" | "blue" | "purple" | "amber" | "rose" | "coral" | "green" | "slate";

const tintStyle = (tint: FeatureTint): CSSProperties => ({ "--tint": `var(--color-tint-${tint})` }) as CSSProperties;

/** A tinted label with an icon that names a feature ("Agents", "Whiteboard"). */
export function FeatureTag({ tint, icon, children, className }: { tint: FeatureTint; icon?: ReactNode; children: ReactNode; className?: string }): ReactNode {
  return (
    <span
      style={tintStyle(tint)}
      className={cn("hari-tag inline-flex items-center gap-1.5 rounded-chip px-2.5 py-1 text-small font-medium", className)}
    >
      {icon ? <span className="inline-flex [&>svg]:size-3.5">{icon}</span> : null}
      {children}
    </span>
  );
}

/** Short lines with a peacock check: what the feature gives you. */
export function CheckList({ items, className }: { items: readonly string[]; className?: string }): ReactNode {
  return (
    <ul className={cn("flex flex-col gap-3", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-body text-ink-2">
          <span className="mt-1 inline-flex size-4 shrink-0 items-center justify-center rounded-key bg-peacock/10 text-peacock">
            <Check className="size-2.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

interface FeatureRowProps {
  tag: string;
  tint: FeatureTint;
  icon?: ReactNode;
  title: string;
  bullets: readonly string[];
  /** The live piece of Hari (usually a Spotlight). */
  visual: ReactNode;
  /** Put the visual on the left. Alternate rows flip. */
  flip?: boolean;
}

/** One feature as a row: tag, headline and checks on one side, the live visual on the other. */
export function FeatureRow({ tag, tint, icon, title, bullets, visual, flip }: FeatureRowProps): ReactNode {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className={cn("flex flex-col items-start gap-5 lg:col-span-5", flip && "lg:order-2")}>
        <FeatureTag tint={tint} icon={icon}>
          {tag}
        </FeatureTag>
        <Heading as="h3" size="heading" className="max-w-sm text-balance">
          {title}
        </Heading>
        <CheckList items={bullets} />
      </div>
      <div className={cn("lg:col-span-7", flip && "lg:order-1")}>{visual}</div>
    </div>
  );
}

interface FeatureCellProps {
  title: string;
  line: string;
  visual: ReactNode;
  className?: string;
}

/** One feature as a grid cell: the visual on a faint dot panel, then a title and one line. */
export function FeatureCell({ title, line, visual, className }: FeatureCellProps): ReactNode {
  return (
    <div className={cn("flex flex-col gap-5 p-6 md:p-8", className)}>
      <div className="hari-dots overflow-hidden rounded-tile p-3 md:p-4">{visual}</div>
      <div className="flex flex-col gap-1.5">
        <Heading as="h3" size="heading">
          {title}
        </Heading>
        <Text size="body" tone="muted">
          {line}
        </Text>
      </div>
    </div>
  );
}
