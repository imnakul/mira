import { type ChangelogFeature, type Day, type MonthRecap, recapOf, segmentsOf, shortDate, weekday } from "@/data/changelog";
import type { TickRailItem } from "@/ui";

/** One full screen (or film frame, or story) in the changelog. */
export type Reel =
  | { kind: "recap"; key: string; dayIndex: number; recap: MonthRecap }
  | { kind: "day"; key: string; dayIndex: number; day: Day; part: number; parts: number; features: ChangelogFeature[] }
  | { kind: "feature"; key: string; dayIndex: number; day: Day; feature: ChangelogFeature; number: number };

/** Cards per day reel or film frame. */
export const PER_REEL = 4;

/**
 * Turns days into reels, newest first. `by: "day"` packs up to four cards per reel,
 * `by: "feature"` gives each feature its own. With recaps on, each month opens with one.
 */
export function buildReels(days: readonly Day[], by: "day" | "feature", recaps: boolean, total: number): Reel[] {
  const reels: Reel[] = [];
  let number = total;
  days.forEach((day, dayIndex) => {
    const month = day.date.slice(0, 7);
    if (recaps && days[dayIndex - 1]?.date.slice(0, 7) !== month) {
      reels.push({ kind: "recap", key: `recap-${month}`, dayIndex, recap: recapOf(month, days) });
    }
    if (by === "feature") {
      for (const feature of day.features) reels.push({ kind: "feature", key: `f-${feature.id}`, dayIndex, day, feature, number: number-- });
      return;
    }
    const parts = Math.ceil(day.features.length / PER_REEL);
    for (let part = 0; part < parts; part++) {
      reels.push({
        kind: "day",
        key: `d-${day.date}-${part}`,
        dayIndex,
        day,
        part: part + 1,
        parts,
        features: day.features.slice(part * PER_REEL, part * PER_REEL + PER_REEL),
      });
    }
  });
  return reels;
}

const plural = (n: number, word: string): string => `${n} ${word}${n === 1 ? "" : "s"}`;

/** One tick per day; the month is printed where it changes. */
export function railItems(days: readonly Day[]): TickRailItem[] {
  return days.map((day) => ({
    id: day.date,
    label: `${weekday(day.date)}, ${shortDate(day.date)}`,
    sub: plural(day.features.length, "feature"),
    segments: segmentsOf(day.features),
    group: shortDate(day.date).split(" ")[1],
  }));
}

export { plural };
