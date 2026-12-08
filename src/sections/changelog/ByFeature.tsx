"use client";

import * as m from "motion/react-m";
import { type ReactNode, useMemo } from "react";
import { type ChangelogFeature, type FamilyGroups, groupByFeature, groupSlug, shortDate } from "@/data/changelog";
import { cn } from "@/ui";
import { SPRING, useScrollToId } from "@/ui/motion";
import { LogEntry } from "./FeatureSheet";
import { plural } from "./model";
import { useActiveSection } from "./Timeline";

const groupId = (name: string): string => `group-${groupSlug(name)}`;
const familyId = (id: string): string => `family-${id}`;

/** The side index: families, and the features of the family you are reading. Click jumps. */
function Index({ families, active, jump }: { families: FamilyGroups[]; active?: string; jump: (id: string) => void }): ReactNode {
  const activeFamily = families.find((f) => f.groups.some((g) => groupId(g.name) === active))?.family.id;
  return (
    <nav aria-label="Jump to a feature" className="hari-log-index sticky top-28 hidden max-h-[calc(100svh-9rem)] self-start overflow-y-auto pr-2 lg:block">
      <ul className="flex flex-col gap-1">
        {families.map(({ family, groups, count }) => {
          const open = family.id === activeFamily;
          return (
            <li key={family.id}>
              <button
                type="button"
                onClick={() => jump(familyId(family.id))}
                aria-current={open ? "true" : undefined}
                className={cn("flex w-full items-baseline justify-between gap-3 py-1.5 text-left text-small transition-colors", open ? "font-medium text-ink" : "text-ink-2 hover:text-ink")}
              >
                {family.label}
                <span className="text-ui tabular-nums text-ink-3">{count}</span>
              </button>
              {open ? (
                <ul className="hari-log-index-days mb-2 mt-1 flex flex-col">
                  {groups.map((group) => {
                    const current = groupId(group.name) === active;
                    return (
                      <li key={group.name} className="relative">
                        {current ? <m.span layoutId="log-index-mark" transition={SPRING.soft} aria-hidden className="hari-log-mark" /> : null}
                        <button
                          type="button"
                          onClick={() => jump(groupId(group.name))}
                          aria-current={current ? "location" : undefined}
                          className={cn("flex w-full items-baseline justify-between gap-3 py-1 pl-4 text-left text-ui transition-colors", current ? "text-ink" : "text-ink-3 hover:text-ink-2")}
                        >
                          <span className="truncate">{group.short}</span>
                          <span className="tabular-nums">{group.features.length}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * The changelog by feature: the six families, then each feature (Focus mode, Share, …) with its
 * changes newest first. Same hairline rows and side index as the day timeline.
 */
export function ByFeature({ features, filters, empty }: { features: readonly ChangelogFeature[]; filters?: ReactNode; empty?: ReactNode }): ReactNode {
  const families = useMemo(() => groupByFeature(features), [features]);
  const ids = useMemo(() => families.flatMap((f) => f.groups.map((g) => groupId(g.name))), [families]);
  const active = useActiveSection(ids);
  const jump = useScrollToId();

  return (
    <div className="grid gap-10 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
      <Index families={families} active={active} jump={jump} />
      <div className="min-w-0">
        {filters}
        {families.length === 0 ? empty : null}
        {families.map(({ family, groups, count }) => (
          <div key={family.id} id={familyId(family.id)} className="mb-16 last:mb-0">
            <header className="mb-8 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
              <h2 className="font-display text-heading font-semibold text-ink">{family.label}</h2>
              <p className="text-small tabular-nums text-ink-3">
                {plural(groups.length, "feature")} · {plural(count, "change")}
              </p>
            </header>
            {groups.map((group) => (
              <div key={group.name} id={groupId(group.name)} className="grid gap-3 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
                <div className="md:sticky md:top-28 md:self-start md:pt-3">
                  <h3 className="text-small font-medium text-ink text-pretty">{group.name}</h3>
                  <p className="text-ui text-ink-3">{plural(group.features.length, "change")}</p>
                </div>
                <ul className="hari-log-line flex flex-col gap-1 pb-10">
                  {group.features.map((feature) => (
                    <li key={feature.id}>
                      <LogEntry feature={feature} meta={shortDate(feature.date)} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
