"use client";

import type { ReactNode } from "react";
import { SEE_THE_COST } from "@/data/landing";
import { HxAccounts, HxContext, HxDebug, HxProcess, HxUsage } from "@/ui/mock";
import type { GridFeature } from "../showcase/ShowcaseSection";
import { HarnessSection } from "./MoreParts";

type Id = (typeof SEE_THE_COST.features)[number]["id"];

const HARNESS: Record<Id, GridFeature["harness"]> = {
  usage: { View: HxUsage, focus: { x: 256, y: 40, w: 860 }, anchor: "tl" },
  accounts: { View: HxAccounts, focus: { x: 256, y: 40, w: 720 }, anchor: "tl" },
  context: { View: HxContext, focus: { x: 256, y: 40, w: 760 }, anchor: "tl" },
  process: { View: HxProcess, focus: { x: 256, y: 40, w: 920 }, anchor: "tl" },
  debug: { View: HxDebug, focus: { x: 256, y: 40, w: 1184 }, anchor: "tl" },
};

/** Sheet section 5, "See the cost". Temporary: Sections = With new. */
export function CostSection(): ReactNode {
  const { features, ...intro } = SEE_THE_COST;
  return (
    <HarnessSection
      id="see-the-cost"
      {...intro}
      features={features.map((f) => ({ ...f, harness: HARNESS[f.id] }))}
    />
  );
}
