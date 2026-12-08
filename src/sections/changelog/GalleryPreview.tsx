"use client";

import type { ReactNode } from "react";
import { FEATURES, groupByDay } from "@/data/changelog";
import { FeatureSheetProvider } from "./FeatureSheet";
import { FilmStrip } from "./FilmStrip";
import { buildReels } from "./model";
import { DayReel, FeatureReel } from "./Reels";
import { Stories } from "./Stories";
import { ByFeature } from "./ByFeature";
import { Timeline } from "./Timeline";

const DAYS = groupByDay(FEATURES).slice(0, 4);
const COUNT = DAYS.reduce((n, d) => n + d.features.length, 0);

/** A small, self-contained sample of one changelog format for /gallery. */
export function ChangelogPreview({ format }: { format: "timeline" | "features" | "day" | "feature" | "film" | "stories" }): ReactNode {
  let body: ReactNode;
  if (format === "timeline") body = <Timeline days={DAYS} />;
  else if (format === "features") body = <ByFeature features={DAYS.flatMap((d) => d.features)} />;
  else if (format === "film") body = <FilmStrip days={DAYS} recaps total={COUNT} />;
  else if (format === "stories") body = <Stories days={DAYS} recaps />;
  else {
    const reel = buildReels(DAYS, format, false, COUNT).find((r) => r.kind === format);
    body = reel?.kind === "day" ? <DayReel reel={reel} /> : reel?.kind === "feature" ? <FeatureReel reel={reel} total={COUNT} /> : null;
  }
  return <FeatureSheetProvider>{body}</FeatureSheetProvider>;
}
