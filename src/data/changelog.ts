import type { FeatureTint } from "@/ui";
import raw from "./changelog.json";

/**
 * The public changelog: every feature that exists only in Hari, newest first.
 * Built from the feature inventory by `npm run changelog -- "<path to .xlsx>"`
 * (scripts/changelog-from-xlsx.mjs), which keeps only public fields.
 */
export interface ChangelogFeature {
  id: string;
  title: string;
  /** ISO day, "2026-12-05". */
  date: string;
  area: string;
  /** The feature it belongs to, e.g. "Focus mode" (59 groups). */
  group: string;
  /** Title + this line show on the card; empty when the title says it all. */
  summary: string;
  /** The full description, shown when the card opens. */
  body?: string;
}

export const FEATURES = raw as ChangelogFeature[];

export type FamilyId = "agents" | "chat" | "phone" | "code" | "look" | "system";

export interface Family {
  id: FamilyId;
  label: string;
  tint: FeatureTint;
}

/** Twenty areas grouped into six colour families (filter chips and tick colours). */
export const FAMILIES: readonly Family[] = [
  { id: "agents", label: "Agents", tint: "teal" },
  { id: "chat", label: "Chat", tint: "purple" },
  { id: "phone", label: "Phone", tint: "rose" },
  { id: "code", label: "Code", tint: "amber" },
  { id: "look", label: "Look", tint: "blue" },
  { id: "system", label: "System", tint: "slate" },
];

const AREA_FAMILY: Record<string, FamilyId> = {
  "Providers & accounts": "agents",
  "Usage & quota": "agents",
  Orchestration: "agents",
  "App CLI": "agents",
  "MCP & skills": "agents",
  Automations: "agents",
  Sakhas: "agents",
  "Composer & chat": "chat",
  Notes: "chat",
  "Inbox & integrations": "chat",
  "Phone app": "phone",
  "Remote / SSH": "phone",
  "Editor & files": "code",
  "Git & worktrees": "code",
  Terminal: "code",
  "Appearance & layout": "look",
  "Settings & keybindings": "look",
};

export function familyOf(area: string): Family {
  const id = AREA_FAMILY[area] ?? "system";
  return FAMILIES.find((f) => f.id === id) ?? FAMILIES[5];
}

export interface Day {
  date: string;
  features: ChangelogFeature[];
}

export interface MonthRecap {
  /** "2026-11" */
  month: string;
  count: number;
  /** Top families by count, biggest first. */
  families: { family: Family; count: number }[];
  busiest: { date: string; count: number };
}

/** Days, newest first. */
export function groupByDay(features: readonly ChangelogFeature[]): Day[] {
  const days: Day[] = [];
  for (const f of features) {
    const last = days.at(-1);
    if (last?.date === f.date) last.features.push(f);
    else days.push({ date: f.date, features: [f] });
  }
  return days;
}

export interface FeatureGroup {
  /** Full name, e.g. "Share (phone ↔ computer)". */
  name: string;
  /** Short name for the index: "Share". */
  short: string;
  family: Family;
  features: ChangelogFeature[];
}

export interface FamilyGroups {
  family: Family;
  groups: FeatureGroup[];
  count: number;
}

/** "Share (phone ↔ computer)" → "Share". */
export function shortGroup(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*$/, "") || name;
}

/** Stable id for a group's block on the page. */
export function groupSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/** Each group's family, from all its changes, so a search never moves a group to another family. */
const GROUP_FAMILY: ReadonlyMap<string, Family> = (() => {
  const counts = new Map<string, Map<FamilyId, number>>();
  for (const f of FEATURES) {
    const c = counts.get(f.group) ?? new Map<FamilyId, number>();
    c.set(familyOf(f.area).id, (c.get(familyOf(f.area).id) ?? 0) + 1);
    counts.set(f.group, c);
  }
  return new Map([...counts].map(([name, c]) => [name, FAMILIES.find((x) => x.id === [...c].sort((a, b) => b[1] - a[1])[0][0]) ?? FAMILIES[5]]));
})();

/**
 * Features grouped by the feature they belong to, under the six families. A group's family is
 * the one most of its changes fall in. Families keep their order; groups go biggest first.
 */
export function groupByFeature(features: readonly ChangelogFeature[]): FamilyGroups[] {
  const byName = new Map<string, ChangelogFeature[]>();
  for (const f of features) byName.set(f.group, [...(byName.get(f.group) ?? []), f]);
  const groups: FeatureGroup[] = [...byName].map(([name, list]) => ({ name, short: shortGroup(name), family: GROUP_FAMILY.get(name) ?? FAMILIES[5], features: list }));
  return FAMILIES.map((family) => {
    const own = groups.filter((g) => g.family.id === family.id).sort((a, b) => b.features.length - a.features.length || a.name.localeCompare(b.name));
    return { family, groups: own, count: own.reduce((n, g) => n + g.features.length, 0) };
  }).filter((x) => x.groups.length > 0);
}

/** True when every word of the query appears in the title, summary, body, area or group. */
export function matchesQuery(f: ChangelogFeature, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = `${f.title} ${f.summary} ${f.body ?? ""} ${f.area} ${f.group}`.toLowerCase();
  return words.every((w) => text.includes(w));
}

export interface Month {
  /** "2026-11" */
  month: string;
  days: Day[];
  count: number;
}

/** Days grouped by month, newest first. */
export function groupByMonth(days: readonly Day[]): Month[] {
  const months: Month[] = [];
  for (const day of days) {
    const key = day.date.slice(0, 7);
    const last = months.at(-1);
    if (last?.month === key) {
      last.days.push(day);
      last.count += day.features.length;
    } else months.push({ month: key, days: [day], count: day.features.length });
  }
  return months;
}

export function recapOf(month: string, days: readonly Day[]): MonthRecap {
  const inMonth = days.filter((d) => d.date.startsWith(month));
  const counts = new Map<FamilyId, number>();
  for (const d of inMonth) for (const f of d.features) counts.set(familyOf(f.area).id, (counts.get(familyOf(f.area).id) ?? 0) + 1);
  const busiest = inMonth.reduce((a, d) => (d.features.length > a.features.length ? d : a), inMonth[0]);
  return {
    month,
    count: inMonth.reduce((n, d) => n + d.features.length, 0),
    families: FAMILIES.map((family) => ({ family, count: counts.get(family.id) ?? 0 }))
      .filter((x) => x.count > 0)
      .sort((a, b) => b.count - a.count),
    busiest: { date: busiest.date, count: busiest.features.length },
  };
}

/** Colour segments for one day: how many features per family, in family order. */
export function segmentsOf(features: readonly ChangelogFeature[]): { tint: FeatureTint; weight: number }[] {
  return FAMILIES.map((family) => ({ tint: family.tint, weight: features.filter((f) => familyOf(f.area).id === family.id).length })).filter((s) => s.weight > 0);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Dates are fixed strings, read in UTC, so server and browser print the same thing. */
function parts(date: string): { d: number; m: number; y: number; wd: number } {
  const t = new Date(`${date}T00:00:00Z`);
  return { d: t.getUTCDate(), m: t.getUTCMonth(), y: t.getUTCFullYear(), wd: t.getUTCDay() };
}

/** "5 Dec" */
export function shortDate(date: string): string {
  const p = parts(date);
  return `${p.d} ${MONTHS[p.m].slice(0, 3)}`;
}

/** "Friday" */
export function weekday(date: string): string {
  return WEEKDAYS[parts(date).wd];
}

/** "November 2026" (accepts "2026-11" or a full day). */
export function monthName(date: string): string {
  const p = parts(date.length === 7 ? `${date}-01` : date);
  return `${MONTHS[p.m]} ${p.y}`;
}

/** "Sep" from "2026-09-03". */
export function firstMonthShort(features: readonly ChangelogFeature[]): string {
  const last = features.at(-1);
  return last ? MONTHS[parts(last.date).m] : "";
}
