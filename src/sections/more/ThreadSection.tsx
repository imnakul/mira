"use client";

import type { ReactNode } from "react";
import { NEVER_LOSE_THREAD } from "@/data/landing";
import { HxImprove, HxOverview, HxQueue, HxTasksMode, HxVisualAnswer } from "@/ui/mock";
import type { GridFeature } from "../showcase/ShowcaseSection";
import { HarnessSection } from "./MoreParts";

type Id = (typeof NEVER_LOSE_THREAD.features)[number]["id"];

const HARNESS: Record<Id, GridFeature["harness"]> = {
  overview: { View: HxOverview, focus: { x: 896, y: 40, w: 544 }, anchor: "tl" },
  tasks: { View: HxTasksMode, focus: { x: 256, y: 40, w: 720 }, anchor: "tl" },
  improve: { View: HxImprove, focus: { x: 256, y: 40, w: 780 }, anchor: "tl" },
  queue: { View: HxQueue, focus: { x: 256, y: 40, w: 760 }, anchor: "tl" },
  visual: { View: HxVisualAnswer, focus: { x: 256, y: 40, w: 1140 }, anchor: "tl" },
};

/** Sheet section 2, "Never lose the thread". Temporary: Sections = With new. */
export function ThreadSection(): ReactNode {
  const { features, ...intro } = NEVER_LOSE_THREAD;
  return (
    <HarnessSection
      id="never-lose-the-thread"
      {...intro}
      features={features.map((f) => ({ ...f, harness: HARNESS[f.id] }))}
    />
  );
}
