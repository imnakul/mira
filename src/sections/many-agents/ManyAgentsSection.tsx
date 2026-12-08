"use client";

import type { ReactNode } from "react";
import { MANY_AGENTS } from "@/data/landing";
import { Bot, Layers, LayoutGrid, SquareTerminal, Workflow } from "@/ui";
import {
  BoardDemo,
  BoardVisual,
  FocusDemo,
  FocusVisual,
  HxBoard,
  HxFocus,
  HxInteractive,
  HxMonos,
  HxOrchestrator,
  InteractiveDemo,
  InteractiveVisual,
  MonoDemo,
  MonosVisual,
  OrchestratorDemo,
  OrchestratorVisual,
} from "@/ui/mock";
import { type ShowcaseFeature, ShowcaseSection } from "../showcase/ShowcaseSection";

type FeatureId = (typeof MANY_AGENTS.features)[number]["id"];

const PARTS: Record<FeatureId, Pick<ShowcaseFeature, "Demo" | "icon" | "label" | "harness" | "Visual">> = {
  focus: { Demo: FocusDemo, icon: <LayoutGrid />, label: "Focus mode", harness: { View: HxFocus, focus: { x: 0, y: 0, w: 860 }, anchor: "tl" }, Visual: FocusVisual },
  board: { Demo: BoardDemo, icon: <Layers />, label: "the session board", harness: { View: HxBoard, focus: { x: 0, y: 0, w: 760 }, anchor: "tl" }, Visual: BoardVisual },
  orchestrator: { Demo: OrchestratorDemo, icon: <Workflow />, label: "the orchestrator", harness: { View: HxOrchestrator, focus: { x: 820, y: 0, w: 620 }, anchor: "tr" }, Visual: OrchestratorVisual },
  monos: { Demo: MonoDemo, icon: <Bot />, label: "the Sakha's morning scan", harness: { View: HxMonos, focus: { x: 0, y: 0, w: 1000 }, anchor: "tl" }, Visual: MonosVisual },
  interactive: { Demo: InteractiveDemo, icon: <SquareTerminal />, label: "the terminal reveal", harness: { View: HxInteractive, focus: { x: 140, y: 0, w: 1300 }, anchor: "tr" }, Visual: InteractiveVisual },
};

/** Sheet section 1, "Run many agents at once". */
export function ManyAgentsSection(): ReactNode {
  return <ShowcaseSection id="many-agents" {...MANY_AGENTS} features={MANY_AGENTS.features.map((f) => ({ ...f, ...PARTS[f.id] }))} />;
}
